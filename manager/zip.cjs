/*
 * SuperCord Safe ZIP Validator & Extractor (GPL-3.0)
 * Pure Node.js (zero external deps): validates EOCD, Central Directory,
 * local headers, uncompressed sizes, CRC-32 integrity, and blocks Zip Slip / symlinks.
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");

const SIG_LOCAL = 0x04034b50;
const SIG_CENTRAL = 0x02014b50;
const SIG_EOCD = 0x06054b50;
const MAX_ENTRIES = 5000;
const MAX_TOTAL_BYTES = 500 * 1024 * 1024; // 500 MB safety ceiling

const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
        let c = i;
        for (let k = 0; k < 8; k++) {
            c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
        }
        t[i] = c >>> 0;
    }
    return t;
})();

function crc32(buf) {
    let crc = 0xffffffff;
    for (let i = 0; i < buf.length; i++) {
        crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
}

function findEocdOffset(buf) {
    const minOffset = Math.max(0, buf.length - 65557);
    for (let i = buf.length - 22; i >= minOffset; i--) {
        if (buf.readUInt32LE(i) === SIG_EOCD) {
            const commentLen = buf.readUInt16LE(i + 20);
            if (i + 22 + commentLen === buf.length) return i;
        }
    }
    return -1;
}

/**
 * Validates a ZIP entry path against Zip Slip attacks.
 * Returns normalized POSIX relative path, or throws on unsafe input.
 */
function sanitizeZipEntryPath(rawName) {
    if (typeof rawName !== "string" || !rawName.length) {
        throw new Error("ZIP contains an empty entry name.");
    }
    if (rawName.includes("\0")) {
        throw new Error(`ZIP entry contains null byte: ${JSON.stringify(rawName)}`);
    }
    const normalized = rawName.replace(/\\/g, "/");
    if (normalized.startsWith("/") || /^[a-zA-Z]:/.test(normalized)) {
        throw new Error(`Zip Slip blocked (absolute path): ${rawName}`);
    }
    const parts = normalized.split("/");
    for (const part of parts) {
        if (part === "..") {
            throw new Error(`Zip Slip blocked (path traversal): ${rawName}`);
        }
    }
    const cleaned = parts.filter(p => p && p !== ".").join("/");
    return {
        isDir: normalized.endsWith("/"),
        relPath: cleaned
    };
}

function parseCentralDirectory(buf) {
    if (!Buffer.isBuffer(buf) || buf.length < 22) {
        throw new Error("Invalid ZIP file: too small.");
    }
    const eocdOffset = findEocdOffset(buf);
    if (eocdOffset < 0) {
        throw new Error("Invalid ZIP file: End of Central Directory not found.");
    }
    const entryCount = buf.readUInt16LE(eocdOffset + 10);
    const cdSize = buf.readUInt32LE(eocdOffset + 12);
    const cdOffset = buf.readUInt32LE(eocdOffset + 16);

    if (entryCount > MAX_ENTRIES) {
        throw new Error(`ZIP contains too many entries (${entryCount} > ${MAX_ENTRIES}).`);
    }
    if (cdOffset + cdSize > eocdOffset) {
        throw new Error("Invalid ZIP file: Central Directory exceeds archive bounds.");
    }

    const entries = [];
    const seenPaths = new Set();
    let pos = cdOffset;
    let totalDeclaredBytes = 0;

    for (let i = 0; i < entryCount; i++) {
        if (pos + 46 > cdOffset + cdSize || buf.readUInt32LE(pos) !== SIG_CENTRAL) {
            throw new Error(`Invalid ZIP file: corrupt Central Directory entry at index ${i}.`);
        }
        const flags = buf.readUInt16LE(pos + 8);
        const method = buf.readUInt16LE(pos + 10);
        const expectedCrc = buf.readUInt32LE(pos + 16);
        const compSize = buf.readUInt32LE(pos + 20);
        const uncompSize = buf.readUInt32LE(pos + 24);
        const nameLen = buf.readUInt16LE(pos + 28);
        const extraLen = buf.readUInt16LE(pos + 30);
        const commentLen = buf.readUInt16LE(pos + 32);
        const extAttrs = buf.readUInt32LE(pos + 38);
        const localOffset = buf.readUInt32LE(pos + 42);

        const nameStart = pos + 46;
        const nameEnd = nameStart + nameLen;
        if (nameEnd > cdOffset + cdSize) {
            throw new Error("Invalid ZIP file: truncated entry name.");
        }
        if (flags & 0x0001) {
            throw new Error("Invalid ZIP file: encrypted entries are not supported.");
        }
        const isUtf8 = Boolean(flags & 0x0800);
        const rawName = buf.toString(isUtf8 ? "utf8" : "latin1", nameStart, nameEnd);
        const { isDir, relPath } = sanitizeZipEntryPath(rawName);
        if (relPath && !isDir) {
            const normKey = relPath.toLowerCase();
            if (seenPaths.has(normKey)) {
                throw new Error(`Invalid ZIP file: duplicate entry ${rawName}`);
            }
            seenPaths.add(normKey);
        }

        // Reject Unix symlinks (S_IFLNK = 0o120000)
        const unixMode = (extAttrs >>> 16) & 0xffff;
        if ((unixMode & 0o170000) === 0o120000) {
            throw new Error(`Zip Slip blocked (symlink entry): ${rawName}`);
        }

        if (method !== 0 && method !== 8) {
            throw new Error(`Unsupported ZIP compression method (${method}) for ${rawName}`);
        }

        totalDeclaredBytes += uncompSize;
        if (totalDeclaredBytes > MAX_TOTAL_BYTES) {
            throw new Error("ZIP exceeds maximum allowed extracted size.");
        }

        entries.push({
            rawName,
            relPath,
            isDir,
            method,
            expectedCrc,
            compSize,
            uncompSize,
            unixMode,
            localOffset
        });

        pos = nameEnd + extraLen + commentLen;
    }

    return { entries, cdOffset };
}

/**
 * Validates and extracts a .zip file cleanly into destDir.
 * Verifies local headers, CRC-32, uncompressed lengths, and anti-Zip-Slip on every entry.
 */
function extractZipSafe(zipPath, destDir) {
    const buf = fs.readFileSync(zipPath);
    const { entries, cdOffset } = parseCentralDirectory(buf);
    const resolvedDest = path.resolve(destDir);
    fs.mkdirSync(resolvedDest, { recursive: true });

    let extractedFiles = 0;
    let totalBytes = 0;

    for (const entry of entries) {
        if (!entry.relPath) continue;
        const targetPath = path.resolve(resolvedDest, entry.relPath);
        if (targetPath !== resolvedDest && !targetPath.startsWith(resolvedDest + path.sep)) {
            throw new Error(`Zip Slip blocked (escaped destination): ${entry.rawName}`);
        }

        if (entry.isDir) {
            fs.mkdirSync(targetPath, { recursive: true });
            continue;
        }

        const lo = entry.localOffset;
        if (lo + 30 > cdOffset || buf.readUInt32LE(lo) !== SIG_LOCAL) {
            throw new Error(`Invalid ZIP file: corrupt local header for ${entry.rawName}`);
        }
        const localNameLen = buf.readUInt16LE(lo + 26);
        const localExtraLen = buf.readUInt16LE(lo + 28);
        const dataStart = lo + 30 + localNameLen + localExtraLen;
        const dataEnd = dataStart + entry.compSize;
        if (dataEnd > cdOffset) {
            throw new Error(`Invalid ZIP file: truncated data for ${entry.rawName}`);
        }

        const compData = buf.subarray(dataStart, dataEnd);
        let plainData;
        if (entry.method === 0) {
            plainData = compData;
        } else {
            const remaining = Math.max(0, MAX_TOTAL_BYTES - totalBytes);
            const maxOut = Math.min(entry.uncompSize + 1, remaining);
            plainData = zlib.inflateRawSync(compData, { maxOutputLength: maxOut });
        }

        if (plainData.length !== entry.uncompSize) {
            throw new Error(`ZIP integrity check failed (size mismatch) for ${entry.rawName}`);
        }
        if (crc32(plainData) !== entry.expectedCrc) {
            throw new Error(`ZIP integrity check failed (CRC-32 mismatch) for ${entry.rawName}`);
        }

        totalBytes += plainData.length;
        if (totalBytes > MAX_TOTAL_BYTES) {
            throw new Error("ZIP exceeds maximum allowed extracted size.");
        }

        fs.mkdirSync(path.dirname(targetPath), { recursive: true });
        fs.writeFileSync(targetPath, plainData);

        if (process.platform !== "win32") {
            const isExec = (entry.unixMode & 0o111) !== 0 || /(^|\/)bin\//i.test(entry.relPath);
            if (isExec) {
                try { fs.chmodSync(targetPath, 0o755); } catch {}
            }
        }
        extractedFiles++;
    }

    return {
        entries: entries.length,
        extractedFiles,
        totalBytes
    };
}

module.exports = {
    crc32,
    sanitizeZipEntryPath,
    parseCentralDirectory,
    extractZipSafe
};
