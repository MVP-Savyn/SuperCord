/*
 * SuperCord Manager — Main Process IPC, GitHub Discovery & Atomic Updater (GPL-3.0)
 * Discovers plugins via GitHub topic `supercord-plugin` (zero JSON editing),
 * checks versions via unlimited `releases/latest` redirects, downloads over HTTPS,
 * and validates anti-Zip-Slip + ZIP integrity (no SHA256SUMS.txt / SHA-256 required).
 */
"use strict";

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const https = require("node:https");
const path = require("node:path");
const { extractZipSafe } = require("./zip.cjs");

const GITHUB_OWNER = "MVP-Savyn";
const GITHUB_TOPIC = "supercord-plugin";
const SUPERCORD_REPO = "MVP-Savyn/SuperCord";
const SUPERCORD_REPO_URL = `https://github.com/${SUPERCORD_REPO}`;
const SUPERCORD_PAGES_URL = "https://mvp-savyn.github.io/SuperCord/";
const DISCOVERY_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const USER_AGENT = "SuperCord-Manager/0.1.1";
const MIN_ZIP_BYTES = 1024;
const MAX_DOWNLOAD_BYTES = 250 * 1024 * 1024; // 250 MB safety ceiling

let cachedSuperCordHomeUrl = null;
let cachedSuperCordHomeCheckedAt = 0;

async function resolveSuperCordHomeUrl(force = false) {
    const now = Date.now();
    if (!force && cachedSuperCordHomeUrl && (now - cachedSuperCordHomeCheckedAt) < DISCOVERY_TTL_MS) {
        return cachedSuperCordHomeUrl;
    }
    const res = await httpsHeadStatus(SUPERCORD_PAGES_URL, 3500);
    cachedSuperCordHomeUrl = (res.status >= 200 && res.status < 400)
        ? SUPERCORD_PAGES_URL
        : SUPERCORD_REPO_URL;
    cachedSuperCordHomeCheckedAt = now;
    return cachedSuperCordHomeUrl;
}

async function checkSuperCordSelfUpdate(currentVersion) {
    const base = {
        currentVersion,
        latestVersion: null,
        hasUpdate: false,
        repoUrl: SUPERCORD_REPO_URL,
        pagesUrl: cachedSuperCordHomeUrl || SUPERCORD_REPO_URL
    };
    try {
        const tag = await getLatestTagFromRedirect(SUPERCORD_REPO);
        if (!tag) return base;
        const latestVersion = normalizeVersion(tag);
        return {
            ...base,
            latestVersion,
            hasUpdate: Boolean(latestVersion && compareSemver(latestVersion, currentVersion) > 0)
        };
    } catch {
        return base;
    }
}

function copyDirRecursiveSync(srcDir, dstDir) {
    fs.mkdirSync(dstDir, { recursive: true });
    for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
        const srcPath = path.join(srcDir, entry.name);
        const dstPath = path.join(dstDir, entry.name);
        if (entry.isDirectory()) copyDirRecursiveSync(srcPath, dstPath);
        else if (entry.isFile()) fs.copyFileSync(srcPath, dstPath);
    }
}

async function selfUpdateSuperCord({ dataDir, currentVersion, log = () => {} }) {
    const info = await checkSuperCordSelfUpdate(currentVersion);
    if (!info.hasUpdate || !info.latestVersion) {
        return { ok: true, updated: false, version: currentVersion };
    }
    const assetUrl = `https://github.com/${SUPERCORD_REPO}/releases/latest/download/SuperCord-Addon.zip`;
    const tmpBase = path.join(dataDir, ".tmp");
    const zipPath = path.join(tmpBase, `SuperCord-${info.latestVersion}.zip`);
    const extractDir = path.join(tmpBase, `extract-SuperCord-${Date.now()}`);
    fs.mkdirSync(tmpBase, { recursive: true });
    try {
        log(`Downloading SuperCord v${info.latestVersion} from ${assetUrl}`);
        await downloadFileHttps(assetUrl, zipPath);
        extractZipSafe(zipPath, extractDir);

        let rootDir = extractDir;
        if (!fs.existsSync(path.join(rootDir, "supercord-loader.js"))) {
            const sub = fs.readdirSync(extractDir, { withFileTypes: true })
                .find(d => d.isDirectory() && fs.existsSync(path.join(extractDir, d.name, "supercord-loader.js")));
            if (sub) rootDir = path.join(extractDir, sub.name);
        }
        if (!fs.existsSync(path.join(rootDir, "supercord-loader.js")) || !fs.existsSync(path.join(rootDir, "manager", "main.cjs"))) {
            throw new Error("SuperCord-Addon.zip is missing required core files.");
        }

        fs.copyFileSync(path.join(rootDir, "supercord-loader.js"), path.join(dataDir, "supercord-loader.js"));
        if (fs.existsSync(path.join(rootDir, "package.json"))) {
            fs.copyFileSync(path.join(rootDir, "package.json"), path.join(dataDir, "package.json"));
        }
        copyDirRecursiveSync(path.join(rootDir, "manager"), path.join(dataDir, "manager"));
        log(`Self-updated SuperCord core to v${info.latestVersion}`);
        return { ok: true, updated: true, version: info.latestVersion };
    } finally {
        try { if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath); } catch {}
        try { if (fs.existsSync(extractDir)) fs.rmSync(extractDir, { recursive: true, force: true }); } catch {}
    }
}

function normalizePluginKey(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function resolvePagesUrl(repo, owner = GITHUB_OWNER) {
    const hp = typeof repo?.homepage === "string" ? repo.homepage.trim() : "";
    if (/^https:\/\//i.test(hp)) return hp;
    if (repo?.has_pages && repo?.name) {
        return `https://${String(owner || GITHUB_OWNER).toLowerCase()}.github.io/${repo.name}/`;
    }
    return repo?.html_url || (repo?.full_name ? `https://github.com/${repo.full_name}` : null);
}

/**
 * Probes ONLY remote `demo.webm` in the repository root (zero local storage, zero API quota).
 */
async function resolvePreviewMedia(fullName, defaultBranch = "main") {
    if (!fullName) return { url: null, type: null };
    const branch = defaultBranch || "main";
    const url = `https://raw.githubusercontent.com/${fullName}/${branch}/demo.webm`;
    const res = await httpsHeadStatus(url, 4000);
    if (res.status === 200) {
        return { url, type: "video" };
    }
    return { url: null, type: null };
}

function readWindowsUninstallVersion(displayNameMatch) {
    if (process.platform !== "win32") return null;
    try {
        const out = execFileSync(
            "powershell.exe",
            [
                "-NoProfile",
                "-Command",
                `(Get-ItemProperty 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*' -ErrorAction SilentlyContinue | Where-Object { $_.DisplayName -like '*${displayNameMatch}*' } | Select-Object -First 1 -ExpandProperty DisplayVersion)`
            ],
            { encoding: "utf8", timeout: 4000, stdio: ["ignore", "pipe", "ignore"] }
        ).trim();
        const cleaned = normalizeVersion(out);
        return /^\d+\.\d+/.test(cleaned) ? cleaned : null;
    } catch {
        return null;
    }
}

/**
 * Detects plugins already installed outside SuperCord/plugins/ (e.g. DiscordP2P,
 * ScreenShareEnhanced, legacy CinemaCord) so they always appear as installed.
 */
function detectExternalPlugins(dataDir) {
    const baseDir = dataDir ? path.dirname(dataDir) : null;
    if (!baseDir) return [];
    const found = [];

    // 1. DiscordP2P
    const p2pDist = path.join(baseDir, "DiscordP2P", "bundles", "addon-dist");
    if (fs.existsSync(path.join(p2pDist, "addon-native.cjs")) || fs.existsSync(path.join(p2pDist, "chain-loader.js"))) {
        const man = readJsonSafe(path.join(p2pDist, "manifest.json"), null);
        let ver = man?.version ? normalizeVersion(man.version) : null;
        if (!ver) {
            const pkg = readJsonSafe(path.join(baseDir, "DiscordP2P", "package.json"), null);
            if (pkg?.version) ver = normalizeVersion(pkg.version);
        }
        if (!ver) {
            ver = readWindowsUninstallVersion("DiscordP2P");
        }
        found.push({
            id: "DiscordP2P",
            name: "DiscordP2P",
            description: man?.description || "",
            version: ver,
            sourcePath: p2pDist,
            external: true
        });
    }

    // 2. ScreenShareEnhanced
    const ssDist = path.join(baseDir, "ScreenShareEnhanced", "addon-dist");
    if (fs.existsSync(path.join(ssDist, "addon-native.cjs")) || fs.existsSync(path.join(ssDist, "chain-loader.js"))) {
        const man = readJsonSafe(path.join(ssDist, "manifest.json"), null);
        found.push({
            id: "ScreenShareEnhanced",
            name: man?.name || "ScreenShare Enhanced",
            description: man?.description || "",
            version: man?.version ? normalizeVersion(man.version) : null,
            sourcePath: ssDist,
            external: true
        });
    }

    // 3. Legacy CinemaCord
    const ccDist = path.join(baseDir, "CinemaCord", "addon-dist");
    if (fs.existsSync(path.join(ccDist, "addon-native.cjs")) && fs.existsSync(path.join(ccDist, "addon-renderer.js"))) {
        const man = readJsonSafe(path.join(ccDist, "manifest.json"), null);
        found.push({
            id: "CinemaCord",
            name: "CinemaCord",
            description: man?.description || "",
            version: man?.version ? normalizeVersion(man.version) : "0.4.0",
            sourcePath: ccDist,
            external: true
        });
    }

    return found;
}

function readJsonSafe(filePath, fallback = null) {
    try {
        if (!fs.existsSync(filePath)) return fallback;
        return JSON.parse(fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, ""));
    } catch {
        return fallback;
    }
}

function writeJsonAtomic(filePath, data) {
    try {
        fs.mkdirSync(path.dirname(filePath), { recursive: true });
        const tmp = `${filePath}.${process.pid}.tmp`;
        fs.writeFileSync(tmp, JSON.stringify(data, null, 2), "utf8");
        fs.renameSync(tmp, filePath);
        return true;
    } catch {
        return false;
    }
}

function normalizeVersion(v) {
    return String(v || "").trim().replace(/^v/i, "");
}

function compareSemver(a, b) {
    const pa = normalizeVersion(a).split("-")[0].split(".").map(n => parseInt(n, 10) || 0);
    const pb = normalizeVersion(b).split("-")[0].split(".").map(n => parseInt(n, 10) || 0);
    const len = Math.max(pa.length, pb.length, 3);
    for (let i = 0; i < len; i++) {
        const va = pa[i] || 0;
        const vb = pb[i] || 0;
        if (va > vb) return 1;
        if (va < vb) return -1;
    }
    return 0;
}

function parseTagFromLocation(locationHeader) {
    if (!locationHeader || typeof locationHeader !== "string") return null;
    const m = locationHeader.match(/\/releases\/tag\/([^/?#]+)/i);
    if (!m) return null;
    return decodeURIComponent(m[1]);
}

function sanitizePluginId(id) {
    if (typeof id !== "string") return null;
    const trimmed = id.trim();
    if (!trimmed || !/^[A-Za-z0-9._-]+$/.test(trimmed) || trimmed.includes("..")) return null;
    return trimmed;
}

function assertHttpsUrl(rawUrl) {
    const parsed = new URL(String(rawUrl || ""));
    if (parsed.protocol !== "https:") {
        throw new Error(`Refusing non-HTTPS URL: ${parsed.protocol}`);
    }
    return parsed.toString();
}

function httpsGetJson(url, headers = {}, timeoutMs = 10_000) {
    return new Promise((resolve, reject) => {
        let safeUrl;
        try { safeUrl = assertHttpsUrl(url); } catch (err) { return reject(err); }

        const req = https.get(safeUrl, {
            headers: {
                "User-Agent": USER_AGENT,
                "Accept": "application/vnd.github+json",
                ...headers
            },
            timeout: timeoutMs
        }, res => {
            if (res.statusCode === 304) {
                res.resume();
                return resolve({ status: 304, data: null, etag: res.headers.etag || null });
            }
            const chunks = [];
            res.on("data", c => chunks.push(c));
            res.on("end", () => {
                const body = Buffer.concat(chunks).toString("utf8");
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    try {
                        resolve({
                            status: res.statusCode,
                            data: JSON.parse(body),
                            etag: res.headers.etag || null
                        });
                    } catch (err) {
                        reject(new Error(`Invalid JSON from ${safeUrl}: ${err.message}`));
                    }
                } else {
                    reject(new Error(`HTTP ${res.statusCode} from ${safeUrl}`));
                }
            });
        });
        req.on("timeout", () => { req.destroy(new Error(`Timeout requesting ${safeUrl}`)); });
        req.on("error", reject);
    });
}

function httpsHeadStatus(url, timeoutMs = 8_000) {
    return new Promise(resolve => {
        let safeUrl;
        try { safeUrl = assertHttpsUrl(url); } catch { return resolve({ status: 0, location: null }); }

        const req = https.request(safeUrl, {
            method: "HEAD",
            headers: { "User-Agent": USER_AGENT },
            timeout: timeoutMs
        }, res => {
            res.resume();
            resolve({
                status: res.statusCode || 0,
                location: res.headers.location || null
            });
        });
        req.on("timeout", () => { req.destroy(); resolve({ status: 0, location: null }); });
        req.on("error", () => resolve({ status: 0, location: null }));
        req.end();
    });
}

function downloadFileHttps(url, destPath, { maxRedirects = 8, timeoutMs = 120_000, onProgress } = {}) {
    return new Promise((resolve, reject) => {
        const cleanup = () => {
            try { if (fs.existsSync(destPath)) fs.unlinkSync(destPath); } catch {}
        };

        const doRequest = (currentUrl, redirectsLeft) => {
            let safeUrl;
            try {
                safeUrl = assertHttpsUrl(currentUrl);
            } catch (err) {
                cleanup();
                return reject(err);
            }

            const req = https.get(safeUrl, {
                headers: { "User-Agent": USER_AGENT, "Accept": "application/octet-stream,application/zip,*/*" },
                timeout: timeoutMs
            }, res => {
                if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                    res.resume();
                    if (redirectsLeft <= 0) {
                        cleanup();
                        return reject(new Error("Too many HTTPS redirects while downloading plugin."));
                    }
                    const nextUrl = new URL(res.headers.location, safeUrl).toString();
                    return doRequest(nextUrl, redirectsLeft - 1);
                }

                if (res.statusCode !== 200) {
                    res.resume();
                    cleanup();
                    return reject(new Error(`Download failed: HTTP ${res.statusCode} from ${safeUrl}`));
                }

                const contentType = String(res.headers["content-type"] || "").toLowerCase();
                if (contentType.includes("text/html")) {
                    res.resume();
                    cleanup();
                    return reject(new Error("Download returned HTML instead of a ZIP archive."));
                }

                const totalExpected = parseInt(res.headers["content-length"] || "0", 10) || 0;
                if (totalExpected > MAX_DOWNLOAD_BYTES) {
                    res.resume();
                    cleanup();
                    return reject(new Error(`Download exceeds size limit (${totalExpected} bytes).`));
                }

                fs.mkdirSync(path.dirname(destPath), { recursive: true });
                const out = fs.createWriteStream(destPath);
                let received = 0;

                res.on("data", chunk => {
                    received += chunk.length;
                    if (received > MAX_DOWNLOAD_BYTES) {
                        req.destroy(new Error("Download exceeded maximum allowed size."));
                        return;
                    }
                    if (onProgress && totalExpected > 0) {
                        onProgress(received, totalExpected);
                    }
                });

                res.pipe(out);

                out.on("finish", () => {
                    out.close(() => {
                        if (received < MIN_ZIP_BYTES) {
                            cleanup();
                            return reject(new Error(`Downloaded file is too small to be a valid ZIP (${received} bytes).`));
                        }
                        if (totalExpected > 0 && received !== totalExpected) {
                            cleanup();
                            return reject(new Error(`Incomplete download (${received}/${totalExpected} bytes).`));
                        }
                        resolve({ path: destPath, bytes: received });
                    });
                });

                out.on("error", err => {
                    cleanup();
                    reject(err);
                });
            });

            req.on("timeout", () => {
                req.destroy(new Error(`Download timed out after ${timeoutMs}ms.`));
            });
            req.on("error", err => {
                cleanup();
                reject(err);
            });
        };

        doRequest(url, maxRedirects);
    });
}

async function getLatestTagFromRedirect(fullName) {
    const res = await httpsHeadStatus(`https://github.com/${fullName}/releases/latest`);
    if (res.status >= 300 && res.status < 400 && res.location) {
        const tag = parseTagFromLocation(res.location);
        return { tag, version: tag ? normalizeVersion(tag) : null };
    }
    return { tag: null, version: null };
}

function getPlatformSuffixes() {
    if (process.platform === "win32") return ["win-x64", "win32-x64", "windows-x64"];
    if (process.platform === "darwin") return ["macos-universal", "darwin-universal", "macos-arm64", "macos-x64"];
    return ["linux-x64", "linux-amd64"];
}

function buildPlatformAssetCandidates(repoName, tag, fullName) {
    const ownerRepo = fullName || `${GITHUB_OWNER}/${repoName}`;
    const compact = repoName.replace(/-/g, "");
    const names = [];
    const pushUnique = n => { if (!names.includes(n)) names.push(n); };

    // 1. Universal Addon bundles first
    pushUnique(`${repoName}-Addon.zip`);
    pushUnique(`${compact}-Addon.zip`);

    // 2. Platform-specific zips (handles ScreenShare-Enhanced -> ScreenShareEnhanced-win-x64.zip)
    for (const suffix of getPlatformSuffixes()) {
        pushUnique(`${repoName}-${suffix}.zip`);
        pushUnique(`${compact}-${suffix}.zip`);
    }

    return names.map(name => ({
        name,
        url: `https://github.com/${ownerRepo}/releases/download/${tag}/${name}`
    }));
}

function selectBestAssetFromApi(assets) {
    if (!Array.isArray(assets)) return null;
    const zips = assets.filter(a => a && typeof a.name === "string" && /\.zip$/i.test(a.name) && a.browser_download_url);
    if (!zips.length) return null;

    // 1. Prefer *-Addon.zip
    const addonZip = zips.find(a => /-addon\.zip$/i.test(a.name));
    if (addonZip) return { name: addonZip.name, url: addonZip.browser_download_url };

    // 2. Platform-specific zip
    const suffixes = getPlatformSuffixes();
    for (const s of suffixes) {
        const match = zips.find(a => a.name.toLowerCase().includes(s));
        if (match) return { name: match.name, url: match.browser_download_url };
    }

    // 3. Any zip that is not a full client Bundle
    const nonBundle = zips.find(a => !/-bundle\.zip$/i.test(a.name));
    if (nonBundle) return { name: nonBundle.name, url: nonBundle.browser_download_url };

    return { name: zips[0].name, url: zips[0].browser_download_url };
}

async function resolveDownloadAsset(pluginItem) {
    const candidates = (Array.isArray(pluginItem.assetCandidates) && pluginItem.assetCandidates.length > 0)
        ? pluginItem.assetCandidates
        : (pluginItem.latestTag
            ? buildPlatformAssetCandidates(pluginItem.name || pluginItem.id, pluginItem.latestTag, pluginItem.fullName)
            : []);

    // Probe convention URLs without spending REST API quota
    for (const c of candidates) {
        const head = await httpsHeadStatus(c.url);
        if (head.status === 200 || (head.status >= 300 && head.status < 400)) {
            return c;
        }
    }

    // Fallback: query release API once
    if (pluginItem.fullName) {
        const rel = await httpsGetJson(`https://api.github.com/repos/${pluginItem.fullName}/releases/latest`);
        const picked = selectBestAssetFromApi(rel.data?.assets);
        if (picked) return picked;
    }

    throw new Error(`No compatible .zip asset found in release ${pluginItem.latestTag || "latest"} for ${pluginItem.id}.`);
}

function findPluginRootDir(extractedDir) {
    const isPluginDir = dir => {
        try {
            const entries = fs.readdirSync(dir);
            return entries.includes("manifest.json") ||
                entries.includes("addon-native.cjs") ||
                entries.includes("addon-renderer.js") ||
                entries.includes("chain-loader.js") ||
                entries.includes("native.cjs") ||
                entries.includes("renderer.js");
        } catch {
            return false;
        }
    };

    if (isPluginDir(extractedDir)) return extractedDir;

    // Inspect up to 2 levels down (e.g. CinemaCord-Addon/addon-dist/...)
    const level1 = fs.readdirSync(extractedDir, { withFileTypes: true }).filter(d => d.isDirectory());
    for (const d1 of level1) {
        const p1 = path.join(extractedDir, d1.name);
        if (isPluginDir(p1)) return p1;
    }
    for (const d1 of level1) {
        const p1 = path.join(extractedDir, d1.name);
        const level2 = fs.readdirSync(p1, { withFileTypes: true }).filter(d => d.isDirectory());
        for (const d2 of level2) {
            const p2 = path.join(p1, d2.name);
            if (isPluginDir(p2)) return p2;
        }
    }
    return extractedDir;
}

function pickFirstExisting(dir, candidates) {
    for (const c of candidates) {
        if (fs.existsSync(path.join(dir, c))) return c;
    }
    return null;
}

function synthesizeManifestIfNeeded(pluginDir, pluginItem, version) {
    const manifestPath = path.join(pluginDir, "manifest.json");
    const existing = readJsonSafe(manifestPath, null);
    const detectedEntrypoints = {
        native: pickFirstExisting(pluginDir, ["addon-native.cjs", "native.cjs", "main.cjs"]),
        renderer: pickFirstExisting(pluginDir, ["addon-renderer.js", "renderer.js"]),
        css: pickFirstExisting(pluginDir, ["addon-renderer.css", "renderer.css"]),
        preload: pickFirstExisting(pluginDir, ["addon-preload.js", "preload.js"])
    };
    const hasBin = fs.existsSync(path.join(pluginDir, "bin"));

    if (existing && typeof existing === "object") {
        // Always ensure version, entrypoints, and clean ipcPrefix are populated
        existing.version = version || existing.version;
        if (!existing.id) existing.id = pluginItem.id;
        if (!existing.repo && pluginItem.fullName) existing.repo = pluginItem.fullName;
        const curEp = (existing.entrypoints && typeof existing.entrypoints === "object") ? existing.entrypoints : {};
        existing.entrypoints = {
            native: curEp.native || detectedEntrypoints.native,
            renderer: curEp.renderer || detectedEntrypoints.renderer,
            css: curEp.css || detectedEntrypoints.css,
            preload: curEp.preload || detectedEntrypoints.preload
        };
        if (existing.ipcPrefix) {
            existing.ipcPrefix = String(existing.ipcPrefix).replace(/^VencordPluginNative_/i, "").replace(/_+$/, "");
        } else {
            existing.ipcPrefix = existing.id || pluginItem.id;
        }
        if (!existing.bin && hasBin) existing.bin = "bin";
        writeJsonAtomic(manifestPath, existing);
        return existing;
    }

    const manifest = {
        id: pluginItem.id,
        name: pluginItem.name || pluginItem.id,
        description: pluginItem.description || "",
        repo: pluginItem.fullName || null,
        version,
        ipcPrefix: pluginItem.id,
        folderName: `src/userplugins/${pluginItem.id.toLowerCase()}`,
        entrypoints: detectedEntrypoints,
        csp: {},
        allowFrameEmbedding: pluginItem.id === "CinemaCord" ? ["web.stremio.com", "app.strem.io"] : [],
        bin: hasBin ? "bin" : null
    };
    writeJsonAtomic(manifestPath, manifest);
    return manifest;
}

function copyDirRecursive(srcDir, dstDir) {
    fs.mkdirSync(dstDir, { recursive: true });
    for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
        const srcPath = path.join(srcDir, entry.name);
        const dstPath = path.join(dstDir, entry.name);
        if (entry.isDirectory()) copyDirRecursive(srcPath, dstPath);
        else if (entry.isFile()) fs.copyFileSync(srcPath, dstPath);
    }
}

function stopSidecarProcesses(pluginDir) {
    const binDir = path.join(pluginDir, "bin");
    if (!fs.existsSync(binDir)) return;
    try {
        for (const file of fs.readdirSync(binDir)) {
            if (process.platform === "win32" && /\.exe$/i.test(file)) {
                try {
                    execFileSync("taskkill", ["/F", "/IM", file], { stdio: "ignore", timeout: 5000 });
                } catch {}
            } else if (process.platform !== "win32") {
                try {
                    execFileSync("pkill", ["-f", file], { stdio: "ignore", timeout: 5000 });
                } catch {}
            }
        }
    } catch {}
}

async function discoverPlugins({
    catalogCachePath,
    owner = GITHUB_OWNER,
    topic = GITHUB_TOPIC,
    force = false,
    log = () => {}
}) {
    const cached = readJsonSafe(catalogCachePath, null);
    const now = Date.now();
    if (!force && cached && Array.isArray(cached.items) && (now - (cached.updatedAt || 0)) < DISCOVERY_TTL_MS) {
        return { ...cached, fromCache: true };
    }

    const searchUrl = `https://api.github.com/search/repositories?q=user:${encodeURIComponent(owner)}+topic:${encodeURIComponent(topic)}&per_page=50`;
    try {
        const res = await httpsGetJson(searchUrl, cached?.etag ? { "If-None-Match": cached.etag } : {});
        let repos = [];
        if (res.status === 304 && cached?.items) {
            repos = cached.items;
        } else {
            const rawItems = Array.isArray(res.data?.items) ? res.data.items : [];
            repos = await Promise.all(rawItems.map(async repo => {
                const fullName = repo.full_name;
                const pagesUrl = resolvePagesUrl(repo, owner);
                const [latest, preview] = await Promise.all([
                    getLatestTagFromRedirect(fullName),
                    resolvePreviewMedia(fullName, repo.default_branch || "main")
                ]);
                const topics = Array.isArray(repo.topics)
                    ? repo.topics.filter(t => t.toLowerCase() !== topic.toLowerCase())
                    : [];
                return {
                    id: repo.name,
                    name: repo.name,
                    fullName,
                    description: repo.description || "",
                    url: repo.html_url || `https://github.com/${fullName}`,
                    pagesUrl,
                    hasPages: Boolean(repo.has_pages || (repo.homepage && /^https:\/\//i.test(repo.homepage))),
                    previewUrl: preview.url,
                    previewType: preview.type,
                    defaultBranch: repo.default_branch || "main",
                    topics,
                    stars: repo.stargazers_count || 0,
                    latestTag: latest.tag,
                    latestVersion: latest.version,
                    assetCandidates: latest.tag ? buildPlatformAssetCandidates(repo.name, latest.tag, fullName) : []
                };
            }));
        }

        const nextCache = {
            owner,
            topic,
            updatedAt: now,
            etag: res.etag || cached?.etag || null,
            items: repos
        };
        writeJsonAtomic(catalogCachePath, nextCache);
        log(`Discovered ${repos.length} plugin(s) via topic:${topic}`);
        return { ...nextCache, fromCache: false };
    } catch (err) {
        log(`WARN GitHub discovery failed (${err?.message || err}); using cache fallback.`);
        return {
            owner,
            topic,
            updatedAt: cached?.updatedAt || 0,
            etag: cached?.etag || null,
            items: Array.isArray(cached?.items) ? cached.items : [],
            fromCache: true,
            error: err?.message || String(err)
        };
    }
}

async function installOrUpdatePlugin({
    pluginId,
    dataDir,
    pluginsDir,
    statePath,
    catalogCachePath,
    log = () => {}
}) {
    const safeId = sanitizePluginId(pluginId);
    if (!safeId) throw new Error("Invalid plugin ID.");

    // Find plugin metadata in catalog cache (refresh once if missing)
    let catalog = readJsonSafe(catalogCachePath, null);
    let item = (catalog?.items || []).find(p => p.id === safeId);
    if (!item) {
        catalog = await discoverPlugins({ catalogCachePath, force: true, log });
        item = (catalog?.items || []).find(p => p.id === safeId);
    }
    if (!item) throw new Error(`Plugin "${safeId}" not found in GitHub topic catalog.`);

    // Ensure we know the latest tag (cheap redirect check)
    if (!item.latestTag || !item.latestVersion) {
        const latest = await getLatestTagFromRedirect(item.fullName);
        item = {
            ...item,
            latestTag: latest.tag,
            latestVersion: latest.version,
            assetCandidates: latest.tag ? buildPlatformAssetCandidates(item.name || safeId, latest.tag, item.fullName) : []
        };
    }
    if (!item.latestVersion) {
        throw new Error(`Plugin "${safeId}" has no published GitHub release.`);
    }

    const asset = await resolveDownloadAsset(item);
    const tmpRoot = path.join(dataDir || path.dirname(pluginsDir), ".tmp", `${safeId}-${Date.now()}-${process.pid}`);
    const zipPath = path.join(tmpRoot, asset.name);
    const extractDir = path.join(tmpRoot, "extracted");

    log(`Downloading ${safeId}@${item.latestVersion} from ${asset.url}`);
    try {
        await downloadFileHttps(asset.url, zipPath);
        const zipInfo = extractZipSafe(zipPath, extractDir);
        log(`Verified & extracted ${asset.name} (${zipInfo.extractedFiles} files, ${(zipInfo.totalBytes / 1024).toFixed(1)} KB)`);

        const srcRoot = findPluginRootDir(extractDir);
        const destVersionDir = path.resolve(pluginsDir, safeId, item.latestVersion);
        const resolvedPluginsDir = path.resolve(pluginsDir);
        if (!destVersionDir.startsWith(resolvedPluginsDir + path.sep)) {
            throw new Error("Unsafe target installation directory.");
        }

        const state = readJsonSafe(statePath, { plugins: {}, safeModeCount: 0 });
        if (!state.plugins || typeof state.plugins !== "object") state.plugins = {};
        const prevEntry = state.plugins[safeId] || null;
        const previousVersion = prevEntry?.activeVersion && prevEntry.activeVersion !== item.latestVersion
            ? prevEntry.activeVersion
            : (prevEntry?.previousVersion || null);

        // Atomic swap into plugins/<id>/<version>
        const stageDir = `${destVersionDir}.staging-${process.pid}`;
        if (fs.existsSync(stageDir)) fs.rmSync(stageDir, { recursive: true, force: true });
        copyDirRecursive(srcRoot, stageDir);
        synthesizeManifestIfNeeded(stageDir, item, item.latestVersion);

        fs.mkdirSync(path.dirname(destVersionDir), { recursive: true });
        if (fs.existsSync(destVersionDir)) {
            const oldBackup = `${destVersionDir}.old-${process.pid}`;
            try { fs.rmSync(oldBackup, { recursive: true, force: true }); } catch {}
            fs.renameSync(destVersionDir, oldBackup);
            try {
                fs.renameSync(stageDir, destVersionDir);
                try { fs.rmSync(oldBackup, { recursive: true, force: true }); } catch {}
            } catch (err) {
                if (fs.existsSync(oldBackup)) fs.renameSync(oldBackup, destVersionDir);
                throw err;
            }
        } else {
            fs.renameSync(stageDir, destVersionDir);
        }

        state.plugins[safeId] = {
            id: safeId,
            repo: item.fullName,
            activeVersion: item.latestVersion,
            previousVersion,
            enabled: prevEntry ? prevEntry.enabled !== false : true,
            installedAt: new Date().toISOString(),
            lastError: null
        };
        writeJsonAtomic(statePath, state);
        log(`Installed ${safeId}@${item.latestVersion} (previous=${previousVersion || "none"})`);

        return {
            ok: true,
            id: safeId,
            version: item.latestVersion,
            previousVersion,
            assetName: asset.name,
            extractedFiles: zipInfo.extractedFiles,
            pendingRestart: true
        };
    } finally {
        try {
            if (fs.existsSync(tmpRoot)) fs.rmSync(tmpRoot, { recursive: true, force: true });
        } catch {}
    }
}

function uninstallPlugin({ pluginId, dataDir, pluginsDir, statePath, log = () => {} }) {
    const safeId = sanitizePluginId(pluginId);
    if (!safeId) throw new Error("Invalid plugin ID.");

    const normTarget = normalizePluginKey(safeId);
    const state = readJsonSafe(statePath, { plugins: {}, safeModeCount: 0 });
    const existing = state.plugins?.[safeId];
    const resolvedPluginsDir = path.resolve(pluginsDir);
    const pluginRoot = path.resolve(pluginsDir, safeId);

    if (!pluginRoot.startsWith(resolvedPluginsDir + path.sep)) {
        throw new Error("Unsafe uninstall path.");
    }

    if (existing?.activeVersion) {
        stopSidecarProcesses(path.join(pluginRoot, String(existing.activeVersion)));
    }

    if (fs.existsSync(pluginRoot)) {
        fs.rmSync(pluginRoot, { recursive: true, force: true });
    }

    // Also remove matching state entry ignoring hyphen/case differences
    if (state.plugins) {
        let modified = false;
        for (const k of Object.keys(state.plugins)) {
            if (normalizePluginKey(k) === normTarget) {
                delete state.plugins[k];
                modified = true;
            }
        }
        if (modified) writeJsonAtomic(statePath, state);
    }

    // Handle external legacy installations cleanly too
    const baseDir = dataDir ? path.dirname(dataDir) : path.dirname(path.dirname(pluginsDir));
    const targetJsonPath = path.join(dataDir || path.dirname(pluginsDir), "target.json");
    if (normTarget === "discordp2p") {
        const p2pDir = path.join(baseDir, "DiscordP2P");
        // Re-point SuperCord's target.json to DiscordP2P's underlying patcher before deleting DiscordP2P
        const p2pTarget = readJsonSafe(path.join(p2pDir, "addon-target.json"), null);
        const scTarget = readJsonSafe(targetJsonPath, null);
        if (scTarget && /DiscordP2P/i.test(String(scTarget.targetPatcher || ""))) {
            if (p2pTarget?.targetPatcher && fs.existsSync(p2pTarget.targetPatcher)) {
                scTarget.targetPatcher = p2pTarget.targetPatcher;
                writeJsonAtomic(targetJsonPath, scTarget);
            } else {
                try { fs.unlinkSync(targetJsonPath); } catch {}
            }
        }
        stopSidecarProcesses(path.join(p2pDir, "bundles", "addon-dist"));
        if (process.platform === "win32") {
            try { execFileSync("taskkill", ["/F", "/IM", "DiscordP2P-Standalone.exe"], { stdio: "ignore", timeout: 4000 }); } catch {}
        }
        if (fs.existsSync(p2pDir)) {
            fs.rmSync(p2pDir, { recursive: true, force: true });
        }
    } else if (normTarget === "screenshareenhanced") {
        const ssDir = path.join(baseDir, "ScreenShareEnhanced");
        stopSidecarProcesses(path.join(ssDir, "addon-dist"));
        if (fs.existsSync(ssDir)) {
            fs.rmSync(ssDir, { recursive: true, force: true });
        }
    } else if (normTarget === "cinemacord") {
        const ccDir = path.join(baseDir, "CinemaCord");
        stopSidecarProcesses(path.join(ccDir, "addon-dist"));
        if (fs.existsSync(ccDir)) {
            fs.rmSync(ccDir, { recursive: true, force: true });
        }
    }

    log(`Uninstalled plugin ${safeId}`);
    return { ok: true, id: safeId, pendingRestart: true };
}

function mergeStateWithCatalog(state, catalog, safeModeActive, version, loadedPluginIds = [], pendingRestart = false, externalPlugins = []) {
    const installedMap = state?.plugins || {};
    const catalogItems = Array.isArray(catalog?.items) ? catalog.items : [];
    const seenKeys = new Set();
    const plugins = [];

    // Build normalized lookup maps for state.json plugins & external installs
    const installedByKey = new Map();
    for (const [id, inst] of Object.entries(installedMap)) {
        if (!inst) continue;
        installedByKey.set(normalizePluginKey(id), { id, inst });
    }
    const externalByKey = new Map();
    for (const ext of (externalPlugins || [])) {
        if (!ext || !ext.id) continue;
        externalByKey.set(normalizePluginKey(ext.id), ext);
    }
    const loadedKeys = new Set((loadedPluginIds || []).map(normalizePluginKey));

    for (const item of catalogItems) {
        const key = normalizePluginKey(item.id);
        seenKeys.add(key);
        const managed = installedByKey.get(key) || null;
        const ext = externalByKey.get(key) || null;
        const inst = managed?.inst || null;

        const isExternalOnly = !inst?.activeVersion && Boolean(ext);
        const installedVersion = inst?.activeVersion || ext?.version || null;
        const isInstalled = Boolean(inst?.activeVersion || ext);
        const hasUpdate = Boolean(
            installedVersion &&
            item.latestVersion &&
            compareSemver(item.latestVersion, installedVersion) > 0
        );
        const pagesUrl = item.pagesUrl || (item.fullName
            ? `https://${item.fullName.split("/")[0].toLowerCase()}.github.io/${item.name || item.id}/`
            : item.url);

        plugins.push({
            id: item.id,
            name: item.name || item.id,
            aliases: Array.from(new Set([
                item.id,
                item.name,
                managed?.id,
                ext?.id,
                ext?.name
            ].filter(Boolean))),
            description: item.description || ext?.description || "",
            fullName: item.fullName,
            url: item.url,
            pagesUrl,
            previewUrl: item.previewUrl || null,
            previewType: item.previewType || null,
            topics: item.topics || [],
            installed: isInstalled,
            external: isExternalOnly,
            installedVersion,
            latestVersion: item.latestVersion || null,
            latestTag: item.latestTag || null,
            hasUpdate,
            enabled: inst ? inst.enabled !== false : Boolean(ext),
            loaded: loadedKeys.has(key) || Boolean(ext),
            lastError: inst?.lastError || null
        });
    }

    for (const [id, inst] of Object.entries(installedMap)) {
        const key = normalizePluginKey(id);
        if (seenKeys.has(key) || !inst) continue;
        seenKeys.add(key);
        plugins.push({
            id,
            name: id,
            aliases: [id],
            description: "Local SuperCord plugin",
            fullName: inst.repo || null,
            url: inst.repo ? `https://github.com/${inst.repo}` : null,
            pagesUrl: inst.repo ? `https://${inst.repo.split("/")[0].toLowerCase()}.github.io/${id}/` : null,
            topics: [],
            installed: Boolean(inst.activeVersion),
            external: false,
            installedVersion: inst.activeVersion || null,
            latestVersion: null,
            latestTag: null,
            hasUpdate: false,
            enabled: inst.enabled !== false,
            loaded: loadedKeys.has(key),
            lastError: inst.lastError || null
        });
    }

    for (const ext of (externalPlugins || [])) {
        const key = normalizePluginKey(ext.id);
        if (seenKeys.has(key)) continue;
        seenKeys.add(key);
        plugins.push({
            id: ext.id,
            name: ext.name || ext.id,
            aliases: [ext.id, ext.name].filter(Boolean),
            description: ext.description || "Plugin externo detectado",
            fullName: null,
            url: null,
            pagesUrl: null,
            topics: [],
            installed: true,
            external: true,
            installedVersion: ext.version || null,
            latestVersion: null,
            latestTag: null,
            hasUpdate: false,
            enabled: true,
            loaded: true,
            lastError: null
        });
    }

    const installedCount = plugins.filter(p => p.installed).length;
    const updatesCount = plugins.filter(p => p.hasUpdate).length;

    return {
        version,
        safeModeActive: Boolean(safeModeActive),
        safeModeCount: state?.safeModeCount || 0,
        pendingRestart: Boolean(pendingRestart),
        autoUpdate: Boolean(state?.autoUpdate),
        installedCount,
        updatesCount,
        lastCheck: catalog?.updatedAt || 0,
        fromCache: Boolean(catalog?.fromCache),
        error: catalog?.error || null,
        plugins
    };
}

function registerSuperCordIpc({
    ipcMain,
    app,
    dataDir,
    pluginsDir,
    statePath,
    catalogCachePath,
    version = "0.1.1",
    safeModeActive = false,
    loadedPluginIds = [],
    log = () => {}
}) {
    let pendingRestart = false;
    let lastSelfUpdate = {
        currentVersion: version,
        latestVersion: null,
        hasUpdate: false,
        repoUrl: SUPERCORD_REPO_URL,
        pagesUrl: cachedSuperCordHomeUrl || SUPERCORD_REPO_URL
    };
    let lastHomeUrl = cachedSuperCordHomeUrl || SUPERCORD_REPO_URL;
    let autoUpdatedThisRun = false;
    let updateAllInFlight = null;

    const getSnapshot = (catalogOverride = null) => {
        const state = readJsonSafe(statePath, { plugins: {}, safeModeCount: 0, autoUpdate: false });
        const catalog = catalogOverride || readJsonSafe(catalogCachePath, { items: [], updatedAt: 0 });
        const externals = detectExternalPlugins(dataDir);
        const snap = mergeStateWithCatalog(state, catalog, safeModeActive, version, loadedPluginIds, pendingRestart, externals);
        return {
            ...snap,
            homeUrl: lastHomeUrl || SUPERCORD_REPO_URL,
            selfUpdate: {
                ...lastSelfUpdate,
                pagesUrl: lastHomeUrl || SUPERCORD_REPO_URL
            },
            autoUpdatedThisRun
        };
    };

    const runUpdateAll = async () => {
        if (updateAllInFlight) return updateAllInFlight;
        updateAllInFlight = (async () => {
            const snapBefore = getSnapshot();
            const updatedPlugins = [];
            const errors = [];
            let updatedSelf = false;

            const outdated = (snapBefore.plugins || []).filter(p => p.hasUpdate && p.latestVersion);
            for (const plugin of outdated) {
                try {
                    const res = await installOrUpdatePlugin({
                        pluginId: plugin.id,
                        dataDir,
                        pluginsDir,
                        statePath,
                        catalogCachePath,
                        log
                    });
                    if (res?.ok) {
                        updatedPlugins.push(plugin.id);
                        pendingRestart = true;
                    }
                } catch (err) {
                    const msg = err?.message || String(err);
                    log(`ERROR auto/batch update ${plugin.id}: ${msg}`);
                    errors.push(`${plugin.name || plugin.id}: ${msg}`);
                }
            }

            if (lastSelfUpdate?.hasUpdate) {
                try {
                    const selfRes = await selfUpdateSuperCord({ dataDir, currentVersion: version, log });
                    if (selfRes?.updated) {
                        updatedSelf = true;
                        pendingRestart = true;
                        lastSelfUpdate = {
                            ...lastSelfUpdate,
                            currentVersion: selfRes.version,
                            hasUpdate: false
                        };
                    }
                } catch (err) {
                    const msg = err?.message || String(err);
                    log(`ERROR self-update SuperCord: ${msg}`);
                    errors.push(`SuperCord: ${msg}`);
                }
            }

            if (updatedPlugins.length > 0 || updatedSelf) {
                autoUpdatedThisRun = true;
            }
            return {
                ok: errors.length === 0,
                updatedPlugins,
                updatedSelf,
                errors,
                pendingRestart,
                state: getSnapshot()
            };
        })();
        try {
            return await updateAllInFlight;
        } finally {
            updateAllInFlight = null;
        }
    };

    const safeHandle = (channel, fn) => {
        try { ipcMain.removeHandler(channel); } catch {}
        ipcMain.handle(channel, fn);
    };

    safeHandle("SuperCord_GetState", async () => getSnapshot());

    safeHandle("SuperCord_CheckUpdates", async (_event, opts) => {
        const force = Boolean(opts?.force);
        const [catalog, homeUrl, selfUpd] = await Promise.all([
            discoverPlugins({ catalogCachePath, force, log }),
            resolveSuperCordHomeUrl(force).catch(() => SUPERCORD_REPO_URL),
            checkSuperCordSelfUpdate(version)
        ]);
        lastHomeUrl = homeUrl || SUPERCORD_REPO_URL;
        lastSelfUpdate = { ...selfUpd, pagesUrl: lastHomeUrl };

        const state = readJsonSafe(statePath, { plugins: {}, safeModeCount: 0, autoUpdate: false });
        const snap = getSnapshot(catalog);
        const hasAnyUpdate = snap.updatesCount > 0 || Boolean(lastSelfUpdate.hasUpdate);
        if (state?.autoUpdate && hasAnyUpdate && !opts?.skipAutoApply) {
            log("autoUpdate is enabled — applying available updates in background.");
            const autoRes = await runUpdateAll();
            return autoRes.state;
        }
        return snap;
    });

    safeHandle("SuperCord_UpdateAll", async () => {
        try {
            return await runUpdateAll();
        } catch (err) {
            log(`ERROR UpdateAll: ${err?.stack || err}`);
            return { ok: false, updatedPlugins: [], updatedSelf: false, errors: [err?.message || String(err)], pendingRestart, state: getSnapshot() };
        }
    });

    safeHandle("SuperCord_SetAutoUpdate", async (_event, enabled) => {
        const state = readJsonSafe(statePath, { plugins: {}, safeModeCount: 0, autoUpdate: false });
        state.autoUpdate = Boolean(enabled);
        writeJsonAtomic(statePath, state);
        log(`autoUpdate set to ${state.autoUpdate}`);
        return { ok: true, autoUpdate: state.autoUpdate, state: getSnapshot() };
    });

    const handleInstallOrUpdate = async (_event, pluginId) => {
        try {
            const result = await installOrUpdatePlugin({
                pluginId,
                dataDir,
                pluginsDir,
                statePath,
                catalogCachePath,
                log
            });
            pendingRestart = true;
            return { ...result, state: getSnapshot() };
        } catch (err) {
            log(`ERROR install/update ${pluginId}: ${err?.stack || err}`);
            return { ok: false, id: pluginId, error: err?.message || String(err), state: getSnapshot() };
        }
    };

    safeHandle("SuperCord_InstallPlugin", handleInstallOrUpdate);
    safeHandle("SuperCord_UpdatePlugin", handleInstallOrUpdate);

    safeHandle("SuperCord_UninstallPlugin", async (_event, pluginId) => {
        try {
            const result = uninstallPlugin({ pluginId, dataDir, pluginsDir, statePath, log });
            pendingRestart = true;
            return { ...result, state: getSnapshot() };
        } catch (err) {
            log(`ERROR uninstall ${pluginId}: ${err?.stack || err}`);
            return { ok: false, id: pluginId, error: err?.message || String(err), state: getSnapshot() };
        }
    });

    safeHandle("SuperCord_TogglePlugin", async (_event, pluginId, enabled) => {
        const safeId = sanitizePluginId(pluginId);
        if (!safeId) return { ok: false, error: "Invalid pluginId" };
        const state = readJsonSafe(statePath, { plugins: {}, safeModeCount: 0 });
        if (!state.plugins || typeof state.plugins !== "object") state.plugins = {};
        const targetNorm = normalizePluginKey(safeId);
        const resolvedKey = state.plugins[safeId]
            ? safeId
            : Object.keys(state.plugins).find(k => normalizePluginKey(k) === targetNorm);
        if (!resolvedKey) return { ok: false, error: "Plugin not installed" };
        state.plugins[resolvedKey].enabled = Boolean(enabled);
        writeJsonAtomic(statePath, state);
        return { ok: true, id: resolvedKey, enabled: Boolean(enabled) };
    });

    safeHandle("SuperCord_ClearSafeMode", async () => {
        const state = readJsonSafe(statePath, { plugins: {}, safeModeCount: 0 });
        state.safeModeCount = 0;
        writeJsonAtomic(statePath, state);
        return { ok: true };
    });

    safeHandle("SuperCord_RestartDiscord", async () => {
        if (app && typeof app.relaunch === "function") {
            app.relaunch();
            app.exit(0);
            return { ok: true };
        }
        return { ok: false };
    });

    safeHandle("SuperCord_OpenExternal", async (_event, url) => {
        try {
            const safeUrl = assertHttpsUrl(url);
            const { shell } = require("electron");
            await shell.openExternal(safeUrl);
            return { ok: true };
        } catch (err) {
            return { ok: false, error: err?.message || String(err) };
        }
    });
}

module.exports = {
    GITHUB_OWNER,
    GITHUB_TOPIC,
    DISCOVERY_TTL_MS,
    normalizeVersion,
    normalizePluginKey,
    resolvePagesUrl,
    resolvePreviewMedia,
    detectExternalPlugins,
    compareSemver,
    parseTagFromLocation,
    sanitizePluginId,
    assertHttpsUrl,
    buildPlatformAssetCandidates,
    selectBestAssetFromApi,
    findPluginRootDir,
    synthesizeManifestIfNeeded,
    downloadFileHttps,
    getLatestTagFromRedirect,
    discoverPlugins,
    installOrUpdatePlugin,
    uninstallPlugin,
    mergeStateWithCatalog,
    registerSuperCordIpc
};
