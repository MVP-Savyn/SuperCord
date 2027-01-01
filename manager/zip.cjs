/*
 * SuperCord Safe ZIP Validator & Extractor (GPL-3.0)
 * Pure Node.js (zero external deps): validates EOCD, Central Directory,
 * local headers, uncompressed sizes, CRC-32 integrity, and blocks Zip Slip / symlinks.
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { Transform } = require("node:stream");
const { pipeline } = require("node:stream/promises");
const zlib = require("node:zlib");

const SIG_LOCAL = 0x04034b50;
const SIG_CENTRAL = 0x02014b50;
const SIG_EOCD = 0x06054b50;
const MAX_ENTRIES = 5000;
const MAX_TOTAL_BYTES = 500 * 1024 * 1024; // 500 MB safety ceiling
const MAX_CD_BYTES = 32 * 1024 * 1024; // 32 MB Central Directory ceiling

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

function crc32Update(crc, buf) {
    let c = crc >>> 0;
    for (let i = 0; i < buf.length; i++) {
        c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
    }
    return c >>> 0;
}

function crc32(buf) {
    return (crc32Update(0xffffffff, buf) ^ 0xffffffff) >>> 0;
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

function parseCentralDirectorySlice(cdBuf, entryCount, cdSize, cdOffset) {
    if (entryCount > MAX_ENTRIES) {
        throw new Error(`ZIP contains too many entries (${entryCount} > ${MAX_ENTRIES}).`);
    }

    const entries = [];
    const seenPaths = new Set();
    let pos = 0;
    let totalDeclaredBytes = 0;

    for (let i = 0; i < entryCount; i++) {
        if (pos + 46 > cdSize || cdBuf.readUInt32LE(pos) !== SIG_CENTRAL) {
            throw new Error(`Invalid ZIP file: corrupt Central Directory entry at index ${i}.`);
        }
        const flags = cdBuf.readUInt16LE(pos + 8);
        const method = cdBuf.readUInt16LE(pos + 10);
        const expectedCrc = cdBuf.readUInt32LE(pos + 16);
        const compSize = cdBuf.readUInt32LE(pos + 20);
        const uncompSize = cdBuf.readUInt32LE(pos + 24);
        const nameLen = cdBuf.readUInt16LE(pos + 28);
        const extraLen = cdBuf.readUInt16LE(pos + 30);
        const commentLen = cdBuf.readUInt16LE(pos + 32);
        const extAttrs = cdBuf.readUInt32LE(pos + 38);
        const localOffset = cdBuf.readUInt32LE(pos + 42);

        const nameStart = pos + 46;
        const nameEnd = nameStart + nameLen;
        if (nameEnd > cdSize) {
            throw new Error("Invalid ZIP file: truncated entry name.");
        }
        if (flags & 0x0001) {
            throw new Error("Invalid ZIP file: encrypted entries are not supported.");
        }
        const isUtf8 = Boolean(flags & 0x0800);
        const rawName = cdBuf.toString(isUtf8 ? "utf8" : "latin1", nameStart, nameEnd);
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

function readExactSync(fd, size, position) {
    const out = Buffer.allocUnsafe(size);
    let offset = 0;
    while (offset < size) {
        const read = fs.readSync(fd, out, offset, size - offset, position + offset);
        if (read <= 0) throw new Error("Invalid ZIP file: unexpected end of file.");
        offset += read;
    }
    return out;
}

function parseCentralDirectoryFromFd(fd, fileSize) {
    if (fileSize < 22) {
        throw new Error("Invalid ZIP file: too small.");
    }
    const tailSize = Math.min(fileSize, 65557);
    const tailOffset = fileSize - tailSize;
    const tailBuf = readExactSync(fd, tailSize, tailOffset);
    const eocdOffset = findEocdOffset(tailBuf);
    if (eocdOffset < 0) {
        throw new Error("Invalid ZIP file: End of Central Directory not found.");
    }
    const entryCount = tailBuf.readUInt16LE(eocdOffset + 10);
    const cdSize = tailBuf.readUInt32LE(eocdOffset + 12);
    const cdOffset = tailBuf.readUInt32LE(eocdOffset + 16);
    const absEocdOffset = tailOffset + eocdOffset;

    if (cdSize > MAX_CD_BYTES) {
        throw new Error("Invalid ZIP file: Central Directory exceeds size limit.");
    }
    if (cdOffset + cdSize > absEocdOffset) {
        throw new Error("Invalid ZIP file: Central Directory exceeds archive bounds.");
    }
    const cdBuf = cdSize > 0 ? readExactSync(fd, cdSize, cdOffset) : Buffer.alloc(0);
    return parseCentralDirectorySlice(cdBuf, entryCount, cdSize, cdOffset);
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

    if (cdSize > MAX_CD_BYTES) {
        throw new Error("Invalid ZIP file: Central Directory exceeds size limit.");
    }
    if (cdOffset + cdSize > eocdOffset) {
        throw new Error("Invalid ZIP file: Central Directory exceeds archive bounds.");
    }
    return parseCentralDirectorySlice(buf.subarray(cdOffset, cdOffset + cdSize), entryCount, cdSize, cdOffset);
}

function applyUnixExecPerm(targetPath, entry) {
    if (process.platform === "win32") return;
    const isExec = (entry.unixMode & 0o111) !== 0 || /(^|\/)bin\//i.test(entry.relPath);
    if (isExec) {
        try { fs.chmodSync(targetPath, 0o755); } catch {}
    }
}

/**
 * Validates and extracts a .zip file synchronously using fd-based reads
 * (avoids loading the entire archive into RAM at once).
 */
function extractZipSafe(zipPath, destDir) {
    const fd = fs.openSync(zipPath, "r");
    try {
        const fileSize = fs.fstatSync(fd).size;
        const { entries, cdOffset } = parseCentralDirectoryFromFd(fd, fileSize);
        const resolvedDest = path.resolve(destDir);
        fs.mkdirSync(resolvedDest, { recursive: true });

        let extractedFiles = 0;
        let totalBytes = 0;
        const localHdr = Buffer.allocUnsafe(30);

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
            if (lo + 30 > cdOffset) {
                throw new Error(`Invalid ZIP file: corrupt local header for ${entry.rawName}`);
            }
            const hdrRead = fs.readSync(fd, localHdr, 0, 30, lo);
            if (hdrRead !== 30 || localHdr.readUInt32LE(0) !== SIG_LOCAL) {
                throw new Error(`Invalid ZIP file: corrupt local header for ${entry.rawName}`);
            }
            const localNameLen = localHdr.readUInt16LE(26);
            const localExtraLen = localHdr.readUInt16LE(28);
            const dataStart = lo + 30 + localNameLen + localExtraLen;
            const dataEnd = dataStart + entry.compSize;
            if (dataEnd > cdOffset) {
                throw new Error(`Invalid ZIP file: truncated data for ${entry.rawName}`);
            }

            const compData = entry.compSize > 0 ? readExactSync(fd, entry.compSize, dataStart) : Buffer.alloc(0);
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
            applyUnixExecPerm(targetPath, entry);
            extractedFiles++;
        }

        return {
            entries: entries.length,
            extractedFiles,
            totalBytes
        };
    } finally {
        try { fs.closeSync(fd); } catch {}
    }
}

/**
 * Validates and extracts a .zip file asynchronously using streaming decompression
 * and incremental CRC-32 verification so large archives keep low RAM usage.
 */
async function extractZipSafeAsync(zipPath, destDir) {
    const fd = fs.openSync(zipPath, "r");
    let entries;
    let cdOffset;
    const entryMeta = [];
    try {
        const fileSize = fs.fstatSync(fd).size;
        ({ entries, cdOffset } = parseCentralDirectoryFromFd(fd, fileSize));
        const localHdr = Buffer.allocUnsafe(30);
        for (const entry of entries) {
            if (!entry.relPath || entry.isDir) {
                entryMeta.push({ entry, dataStart: 0, dataEnd: 0 });
                continue;
            }
            const lo = entry.localOffset;
            if (lo + 30 > cdOffset) {
                throw new Error(`Invalid ZIP file: corrupt local header for ${entry.rawName}`);
            }
            const hdrRead = fs.readSync(fd, localHdr, 0, 30, lo);
            if (hdrRead !== 30 || localHdr.readUInt32LE(0) !== SIG_LOCAL) {
                throw new Error(`Invalid ZIP file: corrupt local header for ${entry.rawName}`);
            }
            const localNameLen = localHdr.readUInt16LE(26);
            const localExtraLen = localHdr.readUInt16LE(28);
            const dataStart = lo + 30 + localNameLen + localExtraLen;
            const dataEnd = dataStart + entry.compSize;
            if (dataEnd > cdOffset) {
                throw new Error(`Invalid ZIP file: truncated data for ${entry.rawName}`);
            }
            entryMeta.push({ entry, dataStart, dataEnd });
        }
    } finally {
        try { fs.closeSync(fd); } catch {}
    }

    const resolvedDest = path.resolve(destDir);
    fs.mkdirSync(resolvedDest, { recursive: true });
    let extractedFiles = 0;
    let totalBytes = 0;

    for (const { entry, dataStart, dataEnd } of entryMeta) {
        if (!entry.relPath) continue;
        const targetPath = path.resolve(resolvedDest, entry.relPath);
        if (targetPath !== resolvedDest && !targetPath.startsWith(resolvedDest + path.sep)) {
            throw new Error(`Zip Slip blocked (escaped destination): ${entry.rawName}`);
        }
        if (entry.isDir) {
            fs.mkdirSync(targetPath, { recursive: true });
            continue;
        }

        fs.mkdirSync(path.dirname(targetPath), { recursive: true });
        if (entry.compSize === 0) {
            if (entry.method !== 0) {
                throw new Error(`Invalid ZIP file: empty compressed stream for ${entry.rawName}`);
            }
            if (entry.uncompSize !== 0) {
                throw new Error(`ZIP integrity check failed (size mismatch) for ${entry.rawName}`);
            }
            if ((0xffffffff ^ 0xffffffff) >>> 0 !== entry.expectedCrc) {
                throw new Error(`ZIP integrity check failed (CRC-32 mismatch) for ${entry.rawName}`);
            }
            fs.writeFileSync(targetPath, Buffer.alloc(0));
            applyUnixExecPerm(targetPath, entry);
            extractedFiles++;
            continue;
        }

        let crcState = 0xffffffff;
        let written = 0;
        const verifier = new Transform({
            transform(chunk, _enc, cb) {
                written += chunk.length;
                if (written > entry.uncompSize || (totalBytes + written) > MAX_TOTAL_BYTES) {
                    return cb(new Error(`ZIP integrity check failed (size exceeded) for ${entry.rawName}`));
                }
                crcState = crc32Update(crcState, chunk);
                cb(null, chunk);
            },
            flush(cb) {
                if (written !== entry.uncompSize) {
                    return cb(new Error(`ZIP integrity check failed (size mismatch) for ${entry.rawName}`));
                }
                const actualCrc = (crcState ^ 0xffffffff) >>> 0;
                if (actualCrc !== entry.expectedCrc) {
                    return cb(new Error(`ZIP integrity check failed (CRC-32 mismatch) for ${entry.rawName}`));
                }
                cb();
            }
        });

        try {
            const readStream = fs.createReadStream(zipPath, { start: dataStart, end: dataEnd - 1 });
            const writeStream = fs.createWriteStream(targetPath);
            if (entry.method === 0) {
                await pipeline(readStream, verifier, writeStream);
            } else {
                await pipeline(readStream, zlib.createInflateRaw(), verifier, writeStream);
            }
        } catch (err) {
            try { if (fs.existsSync(targetPath)) fs.unlinkSync(targetPath); } catch {}
            throw err;
        }

        totalBytes += written;
        applyUnixExecPerm(targetPath, entry);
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
    extractZipSafe,
    extractZipSafeAsync
};
