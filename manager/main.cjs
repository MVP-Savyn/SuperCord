/*
 * SuperCord Manager — Main Process IPC, GitHub Discovery & Atomic Updater (GPL-3.0)
 * Discovers plugins via GitHub topic `supercord-plugin` (zero JSON editing),
 * checks versions via unlimited `releases/latest` redirects, downloads over HTTPS,
 * and validates anti-Zip-Slip + ZIP integrity (no external checksum files required).
 */
"use strict";

const { execFile, execFileSync } = require("node:child_process");
const fs = require("node:fs");
const https = require("node:https");
const os = require("node:os");
const path = require("node:path");
const { extractZipSafe, extractZipSafeAsync } = require("./zip.cjs");

const GITHUB_OWNER = "MVP-Savyn";
const GITHUB_TOPIC = "supercord-plugin";
const SUPERCORD_REPO = "MVP-Savyn/SuperCord";
const SUPERCORD_REPO_URL = `https://github.com/${SUPERCORD_REPO}`;
const SUPERCORD_PAGES_URL = "https://mvp-savyn.github.io/SuperCord/";
const CATALOG_SCHEMA_VERSION = 2;
const DISCOVERY_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const AVATAR_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const MAX_AVATAR_BYTES = 512 * 1024;
// Must match WELCOME_REVISION in supercord-loader.js; bump only when the welcome intro changes.
const WELCOME_REVISION = 1;
const USER_AGENT = "SuperCord-Manager/0.2.2";

function hasSeenCurrentWelcome(state) {
    if (!state || !state.welcomeShown) return false;
    const seenRev = Number(state.welcomeVersion);
    if (Number.isFinite(seenRev) && seenRev > 0) return seenRev >= WELCOME_REVISION;
    return true;
}
const MIN_ZIP_BYTES = 1024;
const MAX_DOWNLOAD_BYTES = 250 * 1024 * 1024; // 250 MB safety ceiling
const MAX_JSON_BYTES = 4 * 1024 * 1024; // 4 MB safety ceiling

let cachedSuperCordHomeUrl = null;
let cachedSuperCordHomeCheckedAt = 0;

const VALID_WINDOW_MODES = new Set(["off", "acrylic", "mica", "tabbed", "opacity"]);
const VALID_WIN_MATERIALS = new Set(["acrylic", "mica", "tabbed"]);
const VALID_HOME_ICON_STYLES = new Set(["water", "gold", "darkmagic", "crystal", "ocean"]);
const MAX_PLUGIN_ICON_BYTES = 64 * 1024;
const PLUGIN_ICON_MIME = {
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".webp": "image/webp",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg"
};

function toFiniteNumberOrNull(val) {
    if (val === null || val === undefined || val === "" || typeof val === "boolean") return null;
    const num = Number(val);
    return Number.isFinite(num) ? num : null;
}

function clampOpacity(val) {
    const num = toFiniteNumberOrNull(val);
    if (num === null) return 0.92;
    return Math.min(1, Math.max(0.35, Math.round(num * 100) / 100));
}

function clampBgOpacity(val) {
    const num = toFiniteNumberOrNull(val);
    if (num === null) return 0.38;
    return Math.min(1, Math.max(0, Math.round(num * 100) / 100));
}

function clampBlurPx(val) {
    const num = toFiniteNumberOrNull(val);
    if (num === null) return 14;
    return Math.min(40, Math.max(0, Math.round(num)));
}

function normalizeWindowConfig(raw) {
    const src = (raw && typeof raw === "object") ? raw : {};
    const legacyMode = typeof src.mode === "string" && VALID_WINDOW_MODES.has(src.mode.toLowerCase())
        ? src.mode.toLowerCase()
        : "off";
    const realTransparency = typeof src.realTransparency === "boolean"
        ? src.realTransparency
        : legacyMode !== "off";
    const blurEnabled = typeof src.blurEnabled === "boolean"
        ? src.blurEnabled
        : VALID_WIN_MATERIALS.has(legacyMode);
    return {
        realTransparency,
        bgOpacity: clampBgOpacity(src.bgOpacity !== undefined ? src.bgOpacity : 0.38),
        perPanelOpacity: Boolean(src.perPanelOpacity),
        blurEnabled,
        blurPx: clampBlurPx(src.blurPx !== undefined ? src.blurPx : 14),
        clearVisionStyle: Boolean(src.clearVisionStyle),
        preventStartMinimized: src.preventStartMinimized !== false,
        homeIconEnabled: Boolean(src.homeIconEnabled),
        homeIconStyle: VALID_HOME_ICON_STYLES.has(String(src.homeIconStyle || "").toLowerCase())
            ? String(src.homeIconStyle).toLowerCase()
            : "water",
        homeIconAnimate: Boolean(src.homeIconAnimate)
    };
}

function findVencordSettingsPaths(configBaseDir) {
    const bases = [];
    if (configBaseDir) bases.push(configBaseDir);
    if (process.platform === "linux") {
        bases.push(
            path.join(os.homedir(), ".var", "app", "com.discordapp.Discord", "config"),
            path.join(os.homedir(), ".var", "app", "com.discordapp.DiscordPTB", "config"),
            path.join(os.homedir(), ".var", "app", "com.discordapp.DiscordCanary", "config")
        );
    }
    const found = [];
    for (const base of bases) {
        for (const name of ["Vencord", "Equicord"]) {
            const p = path.join(base, name, "settings", "settings.json");
            if (fs.existsSync(p) && !found.includes(p)) found.push(p);
        }
    }
    return found;
}

function readVencordTransparencyFlag(configBaseDir) {
    for (const p of findVencordSettingsPaths(configBaseDir)) {
        const obj = readJsonSafe(p, null);
        if (obj && obj.transparent === true) return true;
    }
    return false;
}

function disableVencordNativeTransparency(configBaseDir, log = () => {}) {
    let changed = false;
    for (const p of findVencordSettingsPaths(configBaseDir)) {
        const obj = readJsonSafe(p, null);
        if (!obj || typeof obj !== "object") continue;
        let dirty = false;
        if (obj.transparent === true) {
            obj.transparent = false;
            dirty = true;
        }
        if (obj.windowsMaterial && obj.windowsMaterial !== "none") {
            obj.windowsMaterial = "none";
            dirty = true;
        }
        if (dirty) {
            writeJsonAtomic(p, obj);
            changed = true;
            log(`Disabled native Vencord/Equicord transparency in ${p}`);
        }
    }
    return changed;
}

function sanitizeDiscordSettingsFiles(configBaseDir, log = () => {}) {
    const candidates = [];
    if (configBaseDir) {
        for (const d of ["discord", "discordptb", "discordcanary", "discorddevelopment"]) {
            candidates.push(path.join(configBaseDir, d, "settings.json"));
        }
    }
    if (process.platform === "linux") {
        candidates.push(
            path.join(os.homedir(), ".var", "app", "com.discordapp.Discord", "config", "discord", "settings.json"),
            path.join(os.homedir(), ".var", "app", "com.discordapp.DiscordPTB", "config", "discordptb", "settings.json"),
            path.join(os.homedir(), ".var", "app", "com.discordapp.DiscordCanary", "config", "discordcanary", "settings.json")
        );
    }
    let changedAny = false;
    for (const p of candidates) {
        if (!fs.existsSync(p)) continue;
        const obj = readJsonSafe(p, null);
        if (!obj || typeof obj !== "object") continue;
        let dirty = false;
        if (obj.IS_MINIMIZED === true) { obj.IS_MINIMIZED = false; dirty = true; }
        if (obj.START_MINIMIZED === true) { obj.START_MINIMIZED = false; dirty = true; }
        if (obj.WINDOW_BOUNDS && typeof obj.WINDOW_BOUNDS === "object") {
            if (typeof obj.WINDOW_BOUNDS.x === "number" && (obj.WINDOW_BOUNDS.x <= -30000 || (obj.WINDOW_BOUNDS.x < -12 && obj.WINDOW_BOUNDS.x > -200))) {
                obj.WINDOW_BOUNDS.x = 0; dirty = true;
            }
            if (typeof obj.WINDOW_BOUNDS.y === "number" && (obj.WINDOW_BOUNDS.y <= -30000 || (obj.WINDOW_BOUNDS.y < -12 && obj.WINDOW_BOUNDS.y > -200))) {
                obj.WINDOW_BOUNDS.y = 0; dirty = true;
            }
        }
        if (dirty) {
            writeJsonAtomic(p, obj);
            changedAny = true;
            log(`Sanitized Discord startup settings in ${p}`);
        }
    }
    return changedAny;
}

function getMotionWmConfigPath(configBaseDir) {
    if (process.platform !== "win32") return null;
    const base = configBaseDir || process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming");
    return path.join(base, "MotionWM", "config.toml");
}

function getMotionWmExeCandidates() {
    if (process.platform !== "win32") return [];
    const localBase = process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local");
    const candidates = [
        path.join(localBase, "Programs", "MotionWM", "motionwm.exe"),
        path.join(process.env.ProgramFiles || "C:\\Program Files", "MotionWM", "motionwm.exe")
    ];
    return candidates;
}

function parseMotionWmRenderer(rawText) {
    if (typeof rawText !== "string") return null;
    const lines = rawText.split(/\r?\n/);
    let inMotion = false;
    let seenAnySection = false;
    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const sec = trimmed.match(/^\[([^\]]+)\]/);
        if (sec) {
            seenAnySection = true;
            inMotion = sec[1].trim().toLowerCase() === "motion";
            continue;
        }
        if (!seenAnySection) {
            const dotted = trimmed.match(/^motion\.renderer\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s#]+))/i);
            if (dotted) {
                return String(dotted[1] ?? dotted[2] ?? dotted[3]).trim().toLowerCase();
            }
            const inline = trimmed.match(/^motion\s*=\s*\{[^}]*\brenderer\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s,}#]+))/i);
            if (inline) {
                return String(inline[1] ?? inline[2] ?? inline[3]).trim().toLowerCase();
            }
            continue;
        }
        if (!inMotion) continue;
        const m = trimmed.match(/^renderer\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s#]+))/);
        if (m) {
            return String(m[1] ?? m[2] ?? m[3]).trim().toLowerCase();
        }
    }
    return null;
}

function patchMotionWmConfigToml(rawText) {
    const src = typeof rawText === "string" ? rawText : "";
    const eol = src.includes("\r\n") ? "\r\n" : "\n";
    const lines = src.split(/\r?\n/);
    let sectionStart = -1;
    let activeIdx = -1;
    let commentedIdx = -1;
    let dottedIdx = -1;
    let inlineIdx = -1;
    let seenAnySection = false;
    let previousRenderer = null;

    for (let i = 0; i < lines.length; i++) {
        const trimmed = lines[i].trim();
        if (/^\[[^\]]+\]/.test(trimmed) && !trimmed.startsWith("#")) {
            seenAnySection = true;
            const secName = trimmed.match(/^\[([^\]]+)\]/)[1].trim().toLowerCase();
            if (sectionStart !== -1) break;
            if (secName === "motion") sectionStart = i;
            continue;
        }
        if (!seenAnySection) {
            const dMatch = trimmed.match(/^motion\.renderer\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s#]+))/i);
            if (dMatch) {
                previousRenderer = String(dMatch[1] ?? dMatch[2] ?? dMatch[3]).trim().toLowerCase();
                dottedIdx = i;
                break;
            }
            const inMatch = trimmed.match(/^motion\s*=\s*\{[^}]*\brenderer\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s,}#]+))/i);
            if (inMatch) {
                previousRenderer = String(inMatch[1] ?? inMatch[2] ?? inMatch[3]).trim().toLowerCase();
                inlineIdx = i;
                break;
            }
            continue;
        }
        if (sectionStart === -1) continue;
        if (/^renderer\s*=/.test(trimmed)) {
            const m = trimmed.match(/^renderer\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s#]+))/);
            previousRenderer = m ? String(m[1] ?? m[2] ?? m[3]).trim().toLowerCase() : null;
            activeIdx = i;
            break;
        }
        if (commentedIdx === -1 && /^#\s*renderer\s*=/.test(trimmed)) {
            commentedIdx = i;
        }
    }

    if (previousRenderer === "native") {
        return { changed: false, content: src, previousRenderer };
    }

    if (dottedIdx !== -1) {
        lines[dottedIdx] = lines[dottedIdx].replace(
            /^(\s*motion\.renderer\s*=\s*)(?:"[^"]*"|'[^']*'|[^\s#]+)/i,
            '$1"native"'
        );
    } else if (inlineIdx !== -1) {
        lines[inlineIdx] = lines[inlineIdx].replace(
            /(\brenderer\s*=\s*)(?:"[^"]*"|'[^']*'|[^\s,}#]+)/i,
            '$1"native"'
        );
    } else if (activeIdx !== -1) {
        const line = lines[activeIdx];
        const replaced = line.replace(
            /^(\s*renderer\s*=\s*)(?:"[^"]*"|'[^']*'|[^\s#]+)/,
            '$1"native"'
        );
        lines[activeIdx] = replaced;
    } else if (sectionStart !== -1) {
        const insertAt = commentedIdx !== -1 ? commentedIdx + 1 : sectionStart + 1;
        lines.splice(insertAt, 0, 'renderer = "native"');
    } else {
        while (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
        if (lines.length > 0) lines.push("");
        lines.push("[motion]");
        lines.push('renderer = "native"');
        lines.push("");
    }

    const nextContent = lines.join(eol);
    return {
        changed: nextContent !== src,
        content: nextContent,
        previousRenderer
    };
}

function readMotionWmStatus(configBaseDir) {
    const configPath = getMotionWmConfigPath(configBaseDir);
    if (!configPath) {
        return { detected: false, renderer: null, isFixed: false };
    }
    try {
        if (!fs.existsSync(configPath)) {
            return { detected: false, renderer: null, isFixed: false };
        }
        const raw = fs.readFileSync(configPath, "utf8").replace(/^\uFEFF/, "");
        const renderer = parseMotionWmRenderer(raw);
        return {
            detected: true,
            renderer,
            isFixed: renderer === "native"
        };
    } catch {
        return { detected: false, renderer: null, isFixed: false };
    }
}

function reloadMotionWmLive(log = () => {}) {
    return new Promise((resolve) => {
        const candidates = getMotionWmExeCandidates();
        const exe = candidates.find(p => fs.existsSync(p));
        if (!exe) return resolve(false);
        try {
            execFile(exe, ["reload"], { windowsHide: true, timeout: 4000 }, (err) => {
                if (err) {
                    log(`MotionWM reload skipped: ${err.message}`);
                    resolve(false);
                } else {
                    log(`MotionWM reloaded cleanly via ${exe}`);
                    resolve(true);
                }
            });
        } catch {
            resolve(false);
        }
    });
}

async function applyMotionWmNativeRenderer(configBaseDir, log = () => {}, opts = {}) {
    const configPath = getMotionWmConfigPath(configBaseDir);
    if (!configPath || !fs.existsSync(configPath)) {
        return {
            ok: false,
            error: "MotionWM config.toml not found",
            changed: false,
            reloaded: false,
            status: { detected: false, renderer: null, isFixed: false }
        };
    }
    const raw = fs.readFileSync(configPath, "utf8").replace(/^\uFEFF/, "");
    const patched = patchMotionWmConfigToml(raw);
    if (patched.changed) {
        const backupPath = `${configPath}.supercord.bak`;
        try {
            if (!fs.existsSync(backupPath)) {
                fs.copyFileSync(configPath, backupPath);
            }
        } catch (err) {
            log(`WARN MotionWM backup failed: ${err?.message || err}`);
        }
        fs.mkdirSync(path.dirname(configPath), { recursive: true });
        const tmpPath = `${configPath}.${process.pid}.tmp`;
        try {
            fs.writeFileSync(tmpPath, patched.content, "utf8");
            fs.renameSync(tmpPath, configPath);
        } catch (err) {
            try { fs.unlinkSync(tmpPath); } catch {}
            throw err;
        }
        log(`Updated MotionWM renderer ${patched.previousRenderer || "unset"} -> native in ${configPath}`);
    }
    const reloaded = opts?.skipReload ? false : await reloadMotionWmLive(log);
    return {
        ok: true,
        changed: patched.changed,
        reloaded,
        status: readMotionWmStatus(configBaseDir)
    };
}

const CLEARVISION_CSS_URL = "https://clearvision.github.io/ClearVision-v7/main.css";

function httpsGetText(url, timeoutMs = 12_000, maxRedirects = 8, deadlineMs = null) {
    const deadline = deadlineMs || (Date.now() + timeoutMs);
    return new Promise((resolve, reject) => {
        let safeUrl;
        try { safeUrl = assertHttpsUrl(url); } catch (err) { return reject(err); }
        const remaining = Math.max(500, deadline - Date.now());
        if (Date.now() >= deadline) {
            return reject(new Error(`Timeout requesting ${safeUrl}`));
        }
        const req = https.get(safeUrl, {
            headers: {
                "User-Agent": USER_AGENT,
                "Accept": "text/css,*/*;q=0.8"
            },
            timeout: remaining
        }, res => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                res.resume();
                if (maxRedirects <= 0) {
                    return reject(new Error(`Too many redirects requesting ${safeUrl}`));
                }
                let nextUrl;
                try { nextUrl = new URL(res.headers.location, safeUrl).toString(); } catch (err) { return reject(err); }
                return httpsGetText(nextUrl, timeoutMs, maxRedirects - 1, deadline).then(resolve, reject);
            }
            const contentType = String(res.headers["content-type"] || "").toLowerCase();
            if (contentType && !contentType.includes("css") && !contentType.includes("text/plain") && contentType.includes("html")) {
                res.resume();
                return reject(new Error(`Unexpected content-type "${contentType}" from ${safeUrl}`));
            }
            const chunks = [];
            let total = 0;
            res.on("data", c => {
                total += c.length;
                if (total > 2 * 1024 * 1024) {
                    req.destroy(new Error("CSS response too large"));
                    return;
                }
                chunks.push(c);
            });
            res.on("error", reject);
            res.on("aborted", () => reject(new Error(`Connection aborted for ${safeUrl}`)));
            res.on("end", () => {
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    resolve(Buffer.concat(chunks).toString("utf8"));
                } else {
                    reject(new Error(`HTTP ${res.statusCode} from ${safeUrl}`));
                }
            });
        });
        req.on("timeout", () => req.destroy(new Error(`Timeout requesting ${safeUrl}`)));
        req.on("error", reject);
    });
}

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
        await extractZipSafeAsync(zipPath, extractDir);

        let rootDir = extractDir;
        if (!fs.existsSync(path.join(rootDir, "supercord-loader.js"))) {
            const sub = fs.readdirSync(extractDir, { withFileTypes: true })
                .find(d => d.isDirectory() && fs.existsSync(path.join(extractDir, d.name, "supercord-loader.js")));
            if (sub) rootDir = path.join(extractDir, sub.name);
        }
        if (!fs.existsSync(path.join(rootDir, "supercord-loader.js")) || !fs.existsSync(path.join(rootDir, "manager", "main.cjs"))) {
            throw new Error("SuperCord-Addon.zip is missing required core files.");
        }

        const nextLoader = path.join(dataDir, "supercord-loader.js");
        const nextPkg = path.join(dataDir, "package.json");
        const nextMgr = path.join(dataDir, "manager");
        const stageMgr = `${nextMgr}.staging-${process.pid}`;
        const bakMgr = `${nextMgr}.bak-${process.pid}`;
        const loaderTmp = `${nextLoader}.staging-${process.pid}`;
        const pkgTmp = `${nextPkg}.staging-${process.pid}`;

        try {
            if (fs.existsSync(stageMgr)) fs.rmSync(stageMgr, { recursive: true, force: true });
            copyDirRecursiveSync(path.join(rootDir, "manager"), stageMgr);
            fs.copyFileSync(path.join(rootDir, "supercord-loader.js"), loaderTmp);
            if (fs.existsSync(path.join(rootDir, "package.json"))) {
                fs.copyFileSync(path.join(rootDir, "package.json"), pkgTmp);
            }

            if (fs.existsSync(bakMgr)) fs.rmSync(bakMgr, { recursive: true, force: true });
            if (fs.existsSync(nextMgr)) fs.renameSync(nextMgr, bakMgr);
            try {
                fs.renameSync(stageMgr, nextMgr);
                fs.renameSync(loaderTmp, nextLoader);
                if (fs.existsSync(pkgTmp)) fs.renameSync(pkgTmp, nextPkg);
                if (fs.existsSync(bakMgr)) fs.rmSync(bakMgr, { recursive: true, force: true });
            } catch (swapErr) {
                if (fs.existsSync(bakMgr) && !fs.existsSync(nextMgr)) {
                    try { fs.renameSync(bakMgr, nextMgr); } catch {}
                }
                throw swapErr;
            }
        } finally {
            for (const p of [stageMgr, loaderTmp, pkgTmp]) {
                try { if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true }); } catch {}
            }
        }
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

function sanitizePluginI18n(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const out = {};
    let count = 0;
    for (const [langKey, val] of Object.entries(raw)) {
        if (count >= 12) break;
        const lk = String(langKey || "").trim().toLowerCase();
        if (!/^[a-z]{2}(?:-[a-z0-9]{2,4})?$/.test(lk)) continue;
        if (!val || typeof val !== "object" || Array.isArray(val)) continue;
        const entry = {};
        if (typeof val.short === "string" && val.short.trim()) {
            entry.short = val.short.trim().slice(0, 400);
        }
        if (typeof val.summary === "string" && val.summary.trim()) {
            entry.summary = val.summary.trim().slice(0, 1200);
        }
        if (Array.isArray(val.advantages)) {
            const adv = val.advantages
                .filter(item => typeof item === "string" && item.trim())
                .map(item => item.trim().slice(0, 300))
                .slice(0, 16);
            if (adv.length > 0) entry.advantages = adv;
        }
        if (typeof val.disclaimer === "string" && val.disclaimer.trim()) {
            entry.disclaimer = val.disclaimer.trim().slice(0, 600);
        }
        if (Object.keys(entry).length > 0) {
            out[lk] = entry;
            count++;
        }
    }
    return count > 0 ? out : null;
}

function sortPluginList(list) {
    if (!Array.isArray(list)) return [];
    return [...list].sort((a, b) => {
        const instA = a?.installed ? 1 : 0;
        const instB = b?.installed ? 1 : 0;
        if (instA !== instB) return instB - instA;
        const nameA = String(a?.name || a?.id || "");
        const nameB = String(b?.name || b?.id || "");
        const byName = nameA.localeCompare(nameB, undefined, { sensitivity: "base" });
        if (byName !== 0) return byName;
        return String(a?.id || "").localeCompare(String(b?.id || ""), undefined, { sensitivity: "base" });
    });
}

function httpsGetBuffer(url, maxBytes = MAX_AVATAR_BYTES, timeoutMs = 8_000, maxRedirects = 6, deadlineMs = null) {
    const deadline = deadlineMs || (Date.now() + timeoutMs);
    return new Promise((resolve, reject) => {
        let safeUrl;
        try { safeUrl = assertHttpsUrl(url); } catch (err) { return reject(err); }
        const remaining = Math.max(500, deadline - Date.now());
        if (Date.now() >= deadline) return reject(new Error(`Timeout requesting ${safeUrl}`));
        const req = https.get(safeUrl, {
            headers: { "User-Agent": USER_AGENT, "Accept": "image/*,*/*;q=0.5" },
            timeout: remaining
        }, res => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                res.resume();
                if (maxRedirects <= 0) return reject(new Error(`Too many redirects requesting ${safeUrl}`));
                let nextUrl;
                try { nextUrl = new URL(res.headers.location, safeUrl).toString(); } catch (err) { return reject(err); }
                return httpsGetBuffer(nextUrl, maxBytes, timeoutMs, maxRedirects - 1, deadline).then(resolve, reject);
            }
            if (res.statusCode < 200 || res.statusCode >= 300) {
                res.resume();
                return reject(new Error(`HTTP ${res.statusCode} from ${safeUrl}`));
            }
            const ct = String(res.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
            if (!ct.startsWith("image/")) {
                res.resume();
                return reject(new Error(`Unexpected content-type "${ct || "unknown"}" from ${safeUrl}`));
            }
            const chunks = [];
            let total = 0;
            res.on("data", c => {
                total += c.length;
                if (total > maxBytes) {
                    req.destroy(new Error(`Image response exceeded size limit (${maxBytes} bytes)`));
                    return;
                }
                chunks.push(c);
            });
            res.on("error", reject);
            res.on("aborted", () => reject(new Error(`Connection aborted for ${safeUrl}`)));
            res.on("end", () => resolve({ buffer: Buffer.concat(chunks), contentType: ct }));
        });
        req.on("timeout", () => req.destroy(new Error(`Timeout requesting ${safeUrl}`)));
        req.on("error", reject);
    });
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
    const branch = encodeURIComponent(defaultBranch || "main");
    const url = `https://raw.githubusercontent.com/${fullName}/${branch}/demo.webm`;
    const res = await httpsHeadStatus(url, 4000);
    if (res.status === 200) {
        return { url, type: "video" };
    }
    return { url: null, type: null };
}

const winUninstallVersionCache = new Map();
function readWindowsUninstallVersion(displayNameMatch) {
    if (process.platform !== "win32") return null;
    if (winUninstallVersionCache.has(displayNameMatch)) {
        return winUninstallVersionCache.get(displayNameMatch);
    }
    const escaped = String(displayNameMatch || "").replace(/'/g, "''");
    try {
        const out = execFileSync(
            "powershell.exe",
            [
                "-NoProfile",
                "-Command",
                `(Get-ItemProperty 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*' -ErrorAction SilentlyContinue | Where-Object { $_.DisplayName -like '*${escaped}*' } | Select-Object -First 1 -ExpandProperty DisplayVersion)`
            ],
            { encoding: "utf8", timeout: 4000, stdio: ["ignore", "pipe", "ignore"] }
        ).trim();
        const cleaned = normalizeVersion(out);
        const res = /^\d+\.\d+/.test(cleaned) ? cleaned : null;
        winUninstallVersionCache.set(displayNameMatch, res);
        return res;
    } catch {
        winUninstallVersionCache.set(displayNameMatch, null);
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
            i18n: sanitizePluginI18n(man?.i18n),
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
            i18n: sanitizePluginI18n(man?.i18n),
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
            i18n: sanitizePluginI18n(man?.i18n),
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
    const tmp = `${filePath}.${process.pid}.tmp`;
    try {
        fs.mkdirSync(path.dirname(filePath), { recursive: true });
        fs.writeFileSync(tmp, JSON.stringify(data, null, 2), "utf8");
        fs.renameSync(tmp, filePath);
        return true;
    } catch {
        try { fs.unlinkSync(tmp); } catch {}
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
    try {
        const decoded = decodeURIComponent(m[1]);
        return sanitizePluginId(decoded);
    } catch {
        return null;
    }
}

function sanitizeZipFileName(name) {
    if (typeof name !== "string") return null;
    const base = path.basename(name.trim());
    if (!base || base.includes("..") || !/^[A-Za-z0-9._-]+\.zip$/i.test(base)) return null;
    return base;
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

function httpsGetJson(url, headers = {}, timeoutMs = 10_000, maxRedirects = 6, deadlineMs = null) {
    const deadline = deadlineMs || (Date.now() + timeoutMs);
    return new Promise((resolve, reject) => {
        let safeUrl;
        try { safeUrl = assertHttpsUrl(url); } catch (err) { return reject(err); }
        const remaining = Math.max(500, deadline - Date.now());
        if (Date.now() >= deadline) return reject(new Error(`Timeout requesting ${safeUrl}`));

        const req = https.get(safeUrl, {
            headers: {
                "User-Agent": USER_AGENT,
                "Accept": "application/vnd.github+json",
                ...headers
            },
            timeout: remaining
        }, res => {
            if (res.statusCode === 304) {
                res.resume();
                return resolve({ status: 304, data: null, etag: res.headers.etag || null });
            }
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                res.resume();
                if (maxRedirects <= 0) return reject(new Error(`Too many redirects requesting ${safeUrl}`));
                let nextUrl;
                try { nextUrl = new URL(res.headers.location, safeUrl).toString(); } catch (err) { return reject(err); }
                return httpsGetJson(nextUrl, headers, timeoutMs, maxRedirects - 1, deadline).then(resolve, reject);
            }
            const chunks = [];
            let total = 0;
            res.on("data", c => {
                total += c.length;
                if (total > MAX_JSON_BYTES) {
                    req.destroy(new Error(`JSON response exceeded size limit from ${safeUrl}`));
                    return;
                }
                chunks.push(c);
            });
            res.on("error", reject);
            res.on("aborted", () => reject(new Error(`Connection aborted for ${safeUrl}`)));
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
    const deadline = Date.now() + timeoutMs;
    return new Promise((resolve, reject) => {
        let settled = false;
        let activeOut = null;
        const cleanup = (done) => {
            const unlinkNow = () => {
                try { if (fs.existsSync(destPath)) fs.unlinkSync(destPath); } catch {}
                if (done) done();
            };
            if (activeOut && !activeOut.closed) {
                const stream = activeOut;
                activeOut = null;
                stream.once("close", unlinkNow);
                stream.destroy();
            } else {
                unlinkNow();
            }
        };
        const fail = (err) => {
            if (settled) return;
            settled = true;
            cleanup(() => reject(err));
        };

        const doRequest = (currentUrl, redirectsLeft) => {
            let safeUrl;
            try {
                safeUrl = assertHttpsUrl(currentUrl);
            } catch (err) {
                return fail(err);
            }
            const remaining = Math.max(500, deadline - Date.now());
            if (Date.now() >= deadline) {
                return fail(new Error(`Download timed out after ${timeoutMs}ms.`));
            }

            const req = https.get(safeUrl, {
                headers: { "User-Agent": USER_AGENT, "Accept": "application/octet-stream,application/zip,*/*" },
                timeout: remaining
            }, res => {
                if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                    res.resume();
                    if (redirectsLeft <= 0) {
                        return fail(new Error("Too many HTTPS redirects while downloading plugin."));
                    }
                    let nextUrl;
                    try { nextUrl = new URL(res.headers.location, safeUrl).toString(); } catch (err) { return fail(err); }
                    return doRequest(nextUrl, redirectsLeft - 1);
                }

                if (res.statusCode !== 200) {
                    res.resume();
                    return fail(new Error(`Download failed: HTTP ${res.statusCode} from ${safeUrl}`));
                }

                const contentType = String(res.headers["content-type"] || "").toLowerCase();
                if (contentType.includes("text/html")) {
                    res.resume();
                    return fail(new Error("Download returned HTML instead of a ZIP archive."));
                }

                const totalExpected = parseInt(res.headers["content-length"] || "0", 10) || 0;
                if (totalExpected > MAX_DOWNLOAD_BYTES) {
                    res.resume();
                    return fail(new Error(`Download exceeds size limit (${totalExpected} bytes).`));
                }

                fs.mkdirSync(path.dirname(destPath), { recursive: true });
                const out = fs.createWriteStream(destPath);
                activeOut = out;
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
                res.on("error", err => fail(err));
                res.on("aborted", () => fail(new Error(`Download aborted from ${safeUrl}`)));

                res.pipe(out);

                out.on("finish", () => {
                    out.close(() => {
                        activeOut = null;
                        if (settled) return;
                        if (received < MIN_ZIP_BYTES) {
                            return fail(new Error(`Downloaded file is too small to be a valid ZIP (${received} bytes).`));
                        }
                        if (totalExpected > 0 && received !== totalExpected) {
                            return fail(new Error(`Incomplete download (${received}/${totalExpected} bytes).`));
                        }
                        settled = true;
                        resolve({ path: destPath, bytes: received });
                    });
                });

                out.on("error", err => fail(err));
            });

            req.on("timeout", () => {
                req.destroy(new Error(`Download timed out after ${timeoutMs}ms.`));
            });
            req.on("error", err => fail(err));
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

function resolveSafeSubpath(baseDir, relPath) {
    if (typeof relPath !== "string") return null;
    const trimmed = relPath.trim();
    if (!trimmed || trimmed.includes("\0")) return null;
    if (path.isAbsolute(trimmed) || /^[a-zA-Z]:/.test(trimmed)) return null;
    const resolvedBase = path.resolve(baseDir);
    const resolved = path.resolve(resolvedBase, trimmed);
    if (resolved !== resolvedBase && !resolved.startsWith(resolvedBase + path.sep)) {
        return null;
    }
    return resolved;
}

function escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeOsToken(raw) {
    const t = String(raw || "").trim().toLowerCase();
    if (t === "win32" || t === "win" || t === "windows") return "win";
    if (t === "darwin" || t === "macos" || t === "osx" || t === "mac") return "macos";
    if (t === "linux") return "linux";
    if (t === "universal" || t === "all" || t === "any") return "universal";
    return t;
}

function normalizeArchToken(raw) {
    const t = String(raw || "").trim().toLowerCase();
    if (t === "x64" || t === "amd64" || t === "x86_64") return "x64";
    if (t === "arm64" || t === "aarch64") return "arm64";
    if (t === "ia32" || t === "x86") return "x86";
    if (t === "universal" || t === "all" || t === "any") return "universal";
    return t;
}

function getPlatformSuffixes(platform = process.platform, arch = process.arch) {
    const normOs = normalizeOsToken(platform);
    const normArch = normalizeArchToken(arch);
    if (normOs === "win") {
        if (normArch === "arm64") return ["win-arm64"];
        return ["win-x64"];
    }
    if (normOs === "macos") {
        if (normArch === "arm64") return ["macos-universal", "macos-arm64", "macos-x64"];
        return ["macos-universal", "macos-x64"];
    }
    if (normOs === "linux") {
        if (normArch === "arm64") return ["linux-arm64"];
        return ["linux-x64"];
    }
    return [`${normOs}-${normArch}`];
}

function getApiPlatformAliases(platform = process.platform, arch = process.arch) {
    const normOs = normalizeOsToken(platform);
    const normArch = normalizeArchToken(arch);
    const out = [];
    const push = (s) => { if (!out.includes(s)) out.push(s); };
    for (const s of getPlatformSuffixes(platform, arch)) push(s);
    if (normOs === "win") {
        if (normArch === "arm64") {
            push("win32-arm64");
            push("windows-arm64");
        } else {
            push("win32-x64");
            push("windows-x64");
            push("win-amd64");
        }
    } else if (normOs === "macos") {
        push("darwin-universal");
        if (normArch === "arm64") {
            push("darwin-arm64");
            push("darwin-x64");
        } else {
            push("darwin-x64");
        }
    } else if (normOs === "linux") {
        if (normArch === "arm64") {
            push("linux-aarch64");
        } else {
            push("linux-amd64");
            push("linux-x86_64");
        }
    }
    return out;
}

const ASSET_BLACKLIST_RE = /(?:^|[-_.])(?:installer|bundle|standalone)(?:[-_.]|\.zip$)/i;

function isBlacklistedAssetName(name) {
    if (typeof name !== "string" || !/\.zip$/i.test(name.trim())) return true;
    return ASSET_BLACKLIST_RE.test(name.trim());
}

function buildPlatformAssetCandidates(repoName, tag, fullName, platform = process.platform, arch = process.arch) {
    const ownerRepo = fullName || `${GITHUB_OWNER}/${repoName}`;
    const compact = repoName.replace(/-/g, "");
    const names = [];
    const pushUnique = n => { if (!names.includes(n)) names.push(n); };

    // 1. Canonical platform/architecture zips first (include native binaries in bin/)
    for (const suffix of getPlatformSuffixes(platform, arch)) {
        pushUnique(`${repoName}-${suffix}.zip`);
        pushUnique(`${compact}-${suffix}.zip`);
    }

    // 2. Universal pure-JS package fallback
    pushUnique(`${repoName}-universal.zip`);
    pushUnique(`${compact}-universal.zip`);

    // 3. Legacy Addon pure-JS package fallback
    pushUnique(`${repoName}-Addon.zip`);
    pushUnique(`${compact}-Addon.zip`);

    return names.map(name => ({
        name,
        url: `https://github.com/${ownerRepo}/releases/download/${tag}/${name}`
    }));
}

function selectBestAssetFromApi(assets, platform = process.platform, arch = process.arch) {
    if (!Array.isArray(assets)) return null;
    const zips = assets.filter(a =>
        a &&
        typeof a.name === "string" &&
        a.browser_download_url &&
        !isBlacklistedAssetName(a.name)
    );
    if (!zips.length) return null;

    // 1. Exact suffix match for current platform/architecture (canonical + aliases)
    const suffixes = getApiPlatformAliases(platform, arch);
    for (const s of suffixes) {
        const re = new RegExp(`-${escapeRegExp(s)}\\.zip$`, "i");
        const match = zips.find(a => re.test(a.name.trim()));
        if (match) return { name: match.name, url: match.browser_download_url };
    }

    // 2. Pure-JS universal zip fallback (exclude OS-prefixed *-macos-universal.zip / *-linux-universal.zip)
    const osPrefixedUniversalRe = /-(?:macos|darwin|osx|mac|win|win32|windows|linux)-universal\.zip$/i;
    const universalZip = zips.find(a => {
        const n = a.name.trim();
        return /-universal\.zip$/i.test(n) && !osPrefixedUniversalRe.test(n);
    });
    if (universalZip) return { name: universalZip.name, url: universalZip.browser_download_url };

    // 3. Addon pure-JS zip fallback
    const addonZip = zips.find(a => /-addon\.zip$/i.test(a.name.trim()));
    if (addonZip) return { name: addonZip.name, url: addonZip.browser_download_url };

    // Never fall back to arbitrary zips (prevents installing wrong OS/arch builds)
    return null;
}

async function resolveDownloadAsset(pluginItem) {
    // Always recompute canonical order from latestTag so stale catalog caches cannot invert priority
    const candidates = pluginItem.latestTag
        ? buildPlatformAssetCandidates(pluginItem.name || pluginItem.id, pluginItem.latestTag, pluginItem.fullName)
        : (Array.isArray(pluginItem.assetCandidates) ? pluginItem.assetCandidates : []);

    // Probe canonical convention URLs without spending REST API quota
    for (const c of candidates) {
        if (!c?.url || isBlacklistedAssetName(c.name || path.basename(c.url))) continue;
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

function isPlatformSpecCompatible(spec, curOs, curArch) {
    const s = String(spec || "").trim().toLowerCase();
    if (!s) return false;
    const normSingle = normalizeOsToken(s);
    if (normSingle === "universal") return true;
    const parts = s.split("-");
    const specOs = normalizeOsToken(parts[0]);
    const specArch = parts.length > 1 ? normalizeArchToken(parts.slice(1).join("-")) : null;
    if (specOs === "universal") return true;
    if (specOs !== curOs) return false;
    if (!specArch || specArch === "universal") return true;
    if (specArch === curArch) return true;
    // Allow x64 binaries on Apple Silicon macOS via Rosetta
    if (curOs === "macos" && curArch === "arm64" && specArch === "x64") return true;
    return false;
}

function validateManifestForInstall(pluginDir, manifest, platform = process.platform, arch = process.arch) {
    if (manifest === null || manifest === undefined) return { ok: true };
    if (typeof manifest !== "object" || Array.isArray(manifest)) {
        return { ok: false, error: "Invalid manifest.json format (expected JSON object)." };
    }

    const curOs = normalizeOsToken(platform);
    const curArch = normalizeArchToken(arch);

    if (Array.isArray(manifest.platforms) && manifest.platforms.length > 0) {
        const ok = manifest.platforms.some(p => isPlatformSpecCompatible(p, curOs, curArch));
        if (!ok) {
            return {
                ok: false,
                error: `Plugin package targets [${manifest.platforms.join(", ")}] which is incompatible with ${curOs}-${curArch}.`
            };
        }
    }
    if (typeof manifest.platform === "string" && manifest.platform.trim()) {
        if (!isPlatformSpecCompatible(manifest.platform, curOs, curArch)) {
            return {
                ok: false,
                error: `Plugin package targets platform "${manifest.platform}" which is incompatible with ${curOs}-${curArch}.`
            };
        }
    }
    if (typeof manifest.arch === "string" && manifest.arch.trim()) {
        const specArch = normalizeArchToken(manifest.arch);
        const archOk = specArch === "universal" ||
            specArch === curArch ||
            (curOs === "macos" && curArch === "arm64" && specArch === "x64");
        if (!archOk) {
            return {
                ok: false,
                error: `Plugin package targets architecture "${manifest.arch}" which is incompatible with ${curArch}.`
            };
        }
    }

    if (typeof manifest.bin === "string" && manifest.bin.trim()) {
        if (!resolveSafeSubpath(pluginDir, manifest.bin)) {
            return { ok: false, error: `Unsafe manifest.bin path: "${manifest.bin}".` };
        }
    }
    if (typeof manifest.sidecarBinary === "string" && manifest.sidecarBinary.trim()) {
        if (!resolveSafeSubpath(pluginDir, manifest.sidecarBinary)) {
            return { ok: false, error: `Unsafe manifest.sidecarBinary path: "${manifest.sidecarBinary}".` };
        }
    }
    if (typeof manifest.icon === "string" && manifest.icon.trim() && !/^https:\/\//i.test(manifest.icon.trim())) {
        if (!resolveSafeSubpath(pluginDir, manifest.icon)) {
            return { ok: false, error: `Unsafe manifest.icon path: "${manifest.icon}".` };
        }
    }

    if (manifest.entrypoints && typeof manifest.entrypoints === "object") {
        for (const [k, v] of Object.entries(manifest.entrypoints)) {
            if (typeof v !== "string" || !v.trim()) continue;
            const resolved = resolveSafeSubpath(pluginDir, v);
            if (!resolved) {
                return { ok: false, error: `Unsafe manifest.entrypoints.${k} path: "${v}".` };
            }
            if (!fs.existsSync(resolved)) {
                return { ok: false, error: `Missing declared entrypoint "${v}" (entrypoints.${k}).` };
            }
        }
    }

    return { ok: true };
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

    if (existing && typeof existing === "object" && !Array.isArray(existing)) {
        // Ensure version, id, repo, entrypoints, bin, and clean ipcPrefix are populated
        existing.version = version || existing.version;
        if (!existing.id) existing.id = pluginItem.id;
        if (!existing.name) existing.name = pluginItem.name || existing.id;
        if (!existing.repo && pluginItem.fullName) existing.repo = pluginItem.fullName;
        if (!existing.folderName) existing.folderName = `src/userplugins/${String(existing.id || pluginItem.id).toLowerCase()}`;
        const curEp = (existing.entrypoints && typeof existing.entrypoints === "object") ? existing.entrypoints : {};
        const safeEp = (val, fallback) => {
            if (typeof val === "string" && val.trim() && resolveSafeSubpath(pluginDir, val)) return val.trim();
            return fallback;
        };
        existing.entrypoints = {
            native: safeEp(curEp.native, detectedEntrypoints.native),
            renderer: safeEp(curEp.renderer, detectedEntrypoints.renderer),
            css: safeEp(curEp.css, detectedEntrypoints.css),
            preload: safeEp(curEp.preload, detectedEntrypoints.preload)
        };
        if (existing.ipcPrefix) {
            existing.ipcPrefix = String(existing.ipcPrefix).replace(/^VencordPluginNative_/i, "").replace(/_+$/, "");
        } else {
            existing.ipcPrefix = existing.id || pluginItem.id;
        }
        if (typeof existing.bin === "string" && existing.bin.trim() && !resolveSafeSubpath(pluginDir, existing.bin)) {
            delete existing.bin;
        }
        if (!existing.bin && hasBin) existing.bin = "bin";
        if (Array.isArray(existing.allowFrameEmbedding)) {
            existing.allowFrameEmbedding = existing.allowFrameEmbedding
                .filter(h => typeof h === "string" && h.trim())
                .map(h => h.trim().toLowerCase());
        } else {
            existing.allowFrameEmbedding = [];
        }
        const cleanedI18n = sanitizePluginI18n(existing.i18n);
        if (cleanedI18n) existing.i18n = cleanedI18n;
        else delete existing.i18n;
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
        allowFrameEmbedding: [],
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

function sleepSync(ms) {
    try {
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
    } catch {
        const end = Date.now() + ms;
        while (Date.now() < end) {}
    }
}

function renameWithRetrySync(src, dst, retries = 5, delayMs = 150) {
    let lastErr;
    for (let i = 0; i <= retries; i++) {
        try {
            fs.renameSync(src, dst);
            return;
        } catch (err) {
            lastErr = err;
            const code = err?.code;
            if ((code === "EPERM" || code === "EBUSY" || code === "EACCES") && i < retries) {
                sleepSync(delayMs);
                continue;
            }
            throw err;
        }
    }
    throw lastErr;
}

function rmWithRetrySync(target) {
    if (!target || !fs.existsSync(target)) return;
    fs.rmSync(target, { recursive: true, force: true, maxRetries: 4, retryDelay: 150 });
}

function stopSidecarProcesses(pluginDir, log = () => {}, opts = {}) {
    if (!pluginDir || !fs.existsSync(pluginDir)) return { stopped: 0, skipped: true };
    const resolvedPluginDir = path.resolve(pluginDir);
    const manifest = readJsonSafe(path.join(resolvedPluginDir, "manifest.json"), null);

    const targets = [];
    const seen = new Set();
    const pushTarget = (t, isDir) => {
        if (!t) return;
        const key = `${isDir ? "D" : "F"}:${t.toLowerCase()}`;
        if (!seen.has(key)) {
            seen.add(key);
            targets.push({ path: t, isDir });
        }
    };

    const rawBin = (manifest && typeof manifest.bin === "string" && manifest.bin.trim())
        ? manifest.bin.trim()
        : "bin";
    const resolvedBin = resolveSafeSubpath(resolvedPluginDir, rawBin);
    if (!resolvedBin) {
        log(`WARN skipping unsafe manifest.bin path "${rawBin}" in ${resolvedPluginDir}`);
    } else if (fs.existsSync(resolvedBin)) {
        pushTarget(resolvedBin, fs.statSync(resolvedBin).isDirectory());
    }

    if (manifest && typeof manifest.sidecarBinary === "string" && manifest.sidecarBinary.trim()) {
        const resolvedSidecar = resolveSafeSubpath(resolvedPluginDir, manifest.sidecarBinary.trim());
        if (!resolvedSidecar) {
            log(`WARN skipping unsafe manifest.sidecarBinary path "${manifest.sidecarBinary}" in ${resolvedPluginDir}`);
        } else if (fs.existsSync(resolvedSidecar)) {
            pushTarget(resolvedSidecar, false);
        }
    }

    if (opts.includeRootTree) {
        pushTarget(resolvedPluginDir, true);
    }

    if (!targets.length) return { stopped: 0, skipped: true };

    let stopped = 0;
    if (process.platform === "win32") {
        // Match strictly by ExecutablePath inside the target directory/file so generic names
        // (e.g. ffmpeg.exe, node.exe) belonging to the user are never terminated.
        const dirPrefixes = targets
            .filter(t => t.isDir)
            .map(t => (t.path.endsWith(path.sep) ? t.path : t.path + path.sep));
        const exactFiles = targets.filter(t => !t.isDir).map(t => t.path);
        const psScript = [
            "$dirs = @(); if ($env:SC_STOP_DIRS) { $dirs = $env:SC_STOP_DIRS -split [char]0 | Where-Object { $_ } }",
            "$files = @(); if ($env:SC_STOP_FILES) { $files = $env:SC_STOP_FILES -split [char]0 | Where-Object { $_ } }",
            "$killed = 0",
            "Get-CimInstance Win32_Process -ErrorAction SilentlyContinue | ForEach-Object {",
            "  $ep = $_.ExecutablePath",
            "  if (-not $ep) { return }",
            "  $hit = $false",
            "  foreach ($d in $dirs) { if ($ep.StartsWith($d, [System.StringComparison]::OrdinalIgnoreCase)) { $hit = $true; break } }",
            "  if (-not $hit) { foreach ($f in $files) { if ($ep.Equals($f, [System.StringComparison]::OrdinalIgnoreCase)) { $hit = $true; break } } }",
            "  if ($hit) { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue; $killed++ }",
            "}",
            "Write-Output $killed"
        ].join("\n");
        try {
            const out = execFileSync(
                "powershell.exe",
                ["-NoProfile", "-NonInteractive", "-Command", psScript],
                {
                    env: {
                        ...process.env,
                        SC_STOP_DIRS: dirPrefixes.join("\0"),
                        SC_STOP_FILES: exactFiles.join("\0")
                    },
                    encoding: "utf8",
                    timeout: 8000,
                    stdio: ["ignore", "pipe", "ignore"]
                }
            ).trim();
            stopped = parseInt(out, 10) || 0;
            if (stopped > 0) sleepSync(200);
        } catch (err) {
            log(`WARN Windows sidecar stop failed for ${resolvedPluginDir}: ${err?.message || err}`);
        }
    } else {
        const filesToKill = [];
        const addFile = (f) => { if (!filesToKill.includes(f)) filesToKill.push(f); };
        for (const t of targets) {
            if (!t.isDir) {
                addFile(t.path);
                continue;
            }
            try {
                for (const entry of fs.readdirSync(t.path, { withFileTypes: true })) {
                    if (entry.isFile()) addFile(path.resolve(t.path, entry.name));
                }
            } catch {}
        }
        for (const f of filesToKill) {
            try {
                execFileSync("pkill", ["-f", escapeRegExp(f)], { stdio: "ignore", timeout: 5000 });
                stopped++;
            } catch {}
        }
    }

    if (stopped > 0) log(`Stopped ${stopped} sidecar process(es) under ${resolvedPluginDir}`);
    return { stopped, skipped: false };
}

function pruneOldPluginVersions(pluginRoot, keepVersions = [], log = () => {}) {
    if (!pluginRoot || !fs.existsSync(pluginRoot)) return 0;
    const resolvedRoot = path.resolve(pluginRoot);
    const keepSet = new Set(keepVersions.filter(Boolean).map(v => String(v).trim()));
    let removed = 0;
    try {
        for (const entry of fs.readdirSync(resolvedRoot, { withFileTypes: true })) {
            if (!entry.isDirectory()) continue;
            const name = entry.name;
            if (keepSet.has(name)) continue;
            // Skip in-flight staging/backup directories belonging to another PID
            if (/\.(?:staging|old)-\d+$/i.test(name)) continue;
            const target = path.resolve(resolvedRoot, name);
            if (!target.startsWith(resolvedRoot + path.sep)) continue;
            try {
                stopSidecarProcesses(target, log);
                rmWithRetrySync(target);
                removed++;
                log(`Pruned old plugin version directory: ${target}`);
            } catch (err) {
                log(`WARN failed pruning ${target}: ${err?.message || err}`);
            }
        }
    } catch {}
    return removed;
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
    if (!force && cached && cached.schemaVersion === CATALOG_SCHEMA_VERSION && Array.isArray(cached.items) && (now - (cached.updatedAt || 0)) < DISCOVERY_TTL_MS) {
        return { ...cached, fromCache: true };
    }

    const searchUrl = `https://api.github.com/search/repositories?q=user:${encodeURIComponent(owner)}+topic:${encodeURIComponent(topic)}&per_page=50`;
    try {
        const res = await httpsGetJson(searchUrl, (!force && cached?.etag) ? { "If-None-Match": cached.etag } : {});
        let repos = [];
        if (res.status === 304 && cached?.items) {
            repos = sortPluginList(cached.items);
        } else {
            const rawItems = Array.isArray(res.data?.items) ? res.data.items : [];
            repos = await Promise.all(rawItems.map(async repo => {
                const fullName = repo.full_name;
                const pagesUrl = resolvePagesUrl(repo, owner);
                // Preview media (demo.webm) is probed lazily when a user opens the plugin modal
                const latest = await getLatestTagFromRedirect(fullName);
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
                    previewUrl: null,
                    previewType: null,
                    defaultBranch: repo.default_branch || "main",
                    topics,
                    stars: repo.stargazers_count || 0,
                    latestTag: latest.tag,
                    latestVersion: latest.version,
                    assetCandidates: latest.tag ? buildPlatformAssetCandidates(repo.name, latest.tag, fullName) : []
                };
            }));
            repos = sortPluginList(repos);
        }

        const nextCache = {
            schemaVersion: CATALOG_SCHEMA_VERSION,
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

const activePluginInstalls = new Map();

async function installOrUpdatePlugin(args) {
    const safeId = sanitizePluginId(args?.pluginId);
    if (!safeId) throw new Error("Invalid plugin ID.");
    if (activePluginInstalls.has(safeId)) {
        return activePluginInstalls.get(safeId);
    }
    const promise = _installOrUpdatePluginImpl({ ...args, safeId });
    activePluginInstalls.set(safeId, promise);
    try {
        return await promise;
    } finally {
        activePluginInstalls.delete(safeId);
    }
}

async function _installOrUpdatePluginImpl({
    safeId,
    dataDir,
    pluginsDir,
    statePath,
    catalogCachePath,
    log = () => {}
}) {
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
    const safeVersion = sanitizePluginId(item.latestVersion);
    if (!safeVersion) {
        throw new Error(`Plugin "${safeId}" has no valid published GitHub release version.`);
    }

    const asset = await resolveDownloadAsset(item);
    const safeAssetName = sanitizeZipFileName(asset?.name);
    if (!safeAssetName) {
        throw new Error(`Unsafe release asset filename for "${safeId}".`);
    }
    const tmpRoot = path.resolve(dataDir || path.dirname(pluginsDir), ".tmp", `${safeId}-${Date.now()}-${process.pid}`);
    const zipPath = path.resolve(tmpRoot, safeAssetName);
    if (!zipPath.startsWith(tmpRoot + path.sep)) {
        throw new Error("Unsafe download destination path.");
    }
    const extractDir = path.join(tmpRoot, "extracted");
    let stageDir = null;

    log(`Downloading ${safeId}@${safeVersion} from ${asset.url}`);
    try {
        await downloadFileHttps(asset.url, zipPath);
        const zipInfo = await extractZipSafeAsync(zipPath, extractDir);
        log(`Verified & extracted ${safeAssetName} (${zipInfo.extractedFiles} files, ${(zipInfo.totalBytes / 1024).toFixed(1)} KB)`);

        const srcRoot = findPluginRootDir(extractDir);
        const rawManifestPath = path.join(srcRoot, "manifest.json");
        if (fs.existsSync(rawManifestPath)) {
            const rawManifest = readJsonSafe(rawManifestPath, null);
            if (!rawManifest) {
                throw new Error(`Invalid manifest.json in package "${safeAssetName}".`);
            }
            const validation = validateManifestForInstall(srcRoot, rawManifest);
            if (!validation.ok) {
                throw new Error(validation.error);
            }
        }

        const pluginRoot = path.resolve(pluginsDir, safeId);
        const destVersionDir = path.resolve(pluginRoot, safeVersion);
        if (!destVersionDir.startsWith(pluginRoot + path.sep)) {
            throw new Error("Unsafe target installation directory.");
        }

        const state = readJsonSafe(statePath, { plugins: {}, safeModeCount: 0 });
        if (!state.plugins || typeof state.plugins !== "object") state.plugins = {};
        const normTarget = normalizePluginKey(safeId);
        const existingKey = Object.keys(state.plugins).find(k => normalizePluginKey(k) === normTarget) || safeId;
        const prevEntry = state.plugins[existingKey] || null;
        const previousVersion = prevEntry?.activeVersion && prevEntry.activeVersion !== safeVersion
            ? prevEntry.activeVersion
            : (prevEntry?.previousVersion || null);

        // Stage and normalize inside plugins/<id>/<version>.staging-<pid> before stopping live sidecars
        stageDir = `${destVersionDir}.staging-${process.pid}`;
        if (fs.existsSync(stageDir)) rmWithRetrySync(stageDir);
        copyDirRecursive(srcRoot, stageDir);
        synthesizeManifestIfNeeded(stageDir, item, safeVersion);

        // Stop running sidecars only right before the atomic swap (avoids EPERM/EBUSY on Windows)
        if (prevEntry?.activeVersion) {
            const activeDir = path.resolve(pluginRoot, String(prevEntry.activeVersion));
            if (activeDir.startsWith(pluginRoot + path.sep)) {
                stopSidecarProcesses(activeDir, log);
            }
        }
        if (fs.existsSync(destVersionDir)) {
            stopSidecarProcesses(destVersionDir, log);
        }

        fs.mkdirSync(path.dirname(destVersionDir), { recursive: true });
        if (fs.existsSync(destVersionDir)) {
            const oldBackup = `${destVersionDir}.old-${process.pid}`;
            try { rmWithRetrySync(oldBackup); } catch {}
            renameWithRetrySync(destVersionDir, oldBackup);
            try {
                renameWithRetrySync(stageDir, destVersionDir);
                stageDir = null;
                try { rmWithRetrySync(oldBackup); } catch {}
            } catch (err) {
                if (fs.existsSync(oldBackup)) {
                    try { renameWithRetrySync(oldBackup, destVersionDir); } catch {}
                }
                throw err;
            }
        } else {
            renameWithRetrySync(stageDir, destVersionDir);
            stageDir = null;
        }

        if (existingKey !== safeId) delete state.plugins[existingKey];
        state.plugins[safeId] = {
            id: safeId,
            repo: item.fullName,
            activeVersion: safeVersion,
            previousVersion,
            enabled: prevEntry ? prevEntry.enabled !== false : true,
            installedAt: new Date().toISOString(),
            lastError: null
        };
        writeJsonAtomic(statePath, state);
        pruneOldPluginVersions(pluginRoot, [safeVersion, previousVersion], log);
        log(`Installed ${safeId}@${safeVersion} (previous=${previousVersion || "none"})`);

        return {
            ok: true,
            id: safeId,
            version: safeVersion,
            previousVersion,
            assetName: safeAssetName,
            extractedFiles: zipInfo.extractedFiles,
            pendingRestart: true
        };
    } finally {
        if (stageDir) {
            try { if (fs.existsSync(stageDir)) fs.rmSync(stageDir, { recursive: true, force: true }); } catch {}
        }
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
        stopSidecarProcesses(path.join(pluginRoot, String(existing.activeVersion)), log);
    }
    if (fs.existsSync(pluginRoot)) {
        try {
            for (const entry of fs.readdirSync(pluginRoot, { withFileTypes: true })) {
                if (entry.isDirectory()) {
                    stopSidecarProcesses(path.join(pluginRoot, entry.name), log);
                }
            }
        } catch {}
        rmWithRetrySync(pluginRoot);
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

    // Legacy compatibility: clean up pre-SuperCord standalone installations if present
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
        stopSidecarProcesses(path.join(p2pDir, "bundles", "addon-dist"), log);
        stopSidecarProcesses(p2pDir, log, { includeRootTree: true });
        rmWithRetrySync(p2pDir);
    } else if (normTarget === "screenshareenhanced") {
        const ssDir = path.join(baseDir, "ScreenShareEnhanced");
        stopSidecarProcesses(path.join(ssDir, "addon-dist"), log);
        stopSidecarProcesses(ssDir, log, { includeRootTree: true });
        rmWithRetrySync(ssDir);
    } else if (normTarget === "cinemacord") {
        const ccDir = path.join(baseDir, "CinemaCord");
        stopSidecarProcesses(path.join(ccDir, "addon-dist"), log);
        stopSidecarProcesses(ccDir, log, { includeRootTree: true });
        rmWithRetrySync(ccDir);
    }

    log(`Uninstalled plugin ${safeId}`);
    return { ok: true, id: safeId, pendingRestart: true };
}

function resolveLocalPluginIconDataUrl(pluginDir, manifest, pluginId) {
    try {
        if (manifest && typeof manifest.icon === "string") {
            const raw = manifest.icon.trim();
            if (/^https:\/\//i.test(raw)) return raw;
            if (raw && pluginDir) {
                const safe = resolveSafeSubpath(pluginDir, raw);
                if (safe && fs.existsSync(safe)) {
                    const mime = PLUGIN_ICON_MIME[path.extname(safe).toLowerCase()];
                    const st = fs.statSync(safe);
                    if (mime && st.isFile() && st.size > 0 && st.size <= MAX_PLUGIN_ICON_BYTES) {
                        return `data:${mime};base64,${fs.readFileSync(safe).toString("base64")}`;
                    }
                }
            }
        }
        if (!pluginDir) return null;
        const idLower = String(pluginId || manifest?.id || "").trim().toLowerCase();
        const idCompact = idLower.replace(/[^a-z0-9]/g, "");
        const candidates = [
            "icon.svg", "icon.png", "icon.webp",
            "assets/icon.svg", "assets/icon.png", "assets/icon.webp"
        ];
        for (const base of new Set([idLower, idCompact].filter(Boolean))) {
            candidates.push(`${base}.svg`, `${base}.png`, `${base}.webp`);
        }
        for (const rel of candidates) {
            const full = resolveSafeSubpath(pluginDir, rel);
            if (!full || !fs.existsSync(full)) continue;
            const st = fs.statSync(full);
            const mime = PLUGIN_ICON_MIME[path.extname(full).toLowerCase()];
            if (mime && st.isFile() && st.size > 0 && st.size <= MAX_PLUGIN_ICON_BYTES) {
                return `data:${mime};base64,${fs.readFileSync(full).toString("base64")}`;
            }
        }
    } catch {}
    return null;
}

function mergeStateWithCatalog(state, catalog, safeModeActive, version, loadedPluginIds = [], pendingRestart = false, externalPlugins = [], pluginsDir = null) {
    const installedMap = state?.plugins || {};
    const catalogItems = Array.isArray(catalog?.items) ? catalog.items : [];
    const seenKeys = new Set();
    const plugins = [];

    const readInstalledManifest = (id, ver) => {
        if (!pluginsDir || !id || !ver) return null;
        return readJsonSafe(path.join(pluginsDir, String(id), String(ver), "manifest.json"), null);
    };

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
        const localMan = (managed?.id && inst?.activeVersion) ? readInstalledManifest(managed.id, inst.activeVersion) : null;
        const localDir = (pluginsDir && managed?.id && inst?.activeVersion)
            ? path.join(pluginsDir, String(managed.id), String(inst.activeVersion))
            : null;
        const icon = resolveLocalPluginIconDataUrl(localDir, localMan, managed?.id || item.id) ||
            (typeof item.icon === "string" && /^https:\/\//i.test(item.icon) ? item.icon : null);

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
            description: localMan?.description || item.description || ext?.description || "",
            i18n: sanitizePluginI18n(localMan?.i18n) || sanitizePluginI18n(ext?.i18n) || sanitizePluginI18n(item.i18n) || null,
            icon,
            fullName: item.fullName,
            url: item.url,
            pagesUrl,
            previewUrl: item.previewUrl || null,
            previewType: item.previewType || null,
            defaultBranch: item.defaultBranch || "main",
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
        const localMan = inst?.activeVersion ? readInstalledManifest(id, inst.activeVersion) : null;
        const localDir = (pluginsDir && inst?.activeVersion) ? path.join(pluginsDir, String(id), String(inst.activeVersion)) : null;
        plugins.push({
            id,
            name: localMan?.name || id,
            aliases: [id, localMan?.name].filter(Boolean),
            description: localMan?.description || "Local SuperCord plugin",
            i18n: sanitizePluginI18n(localMan?.i18n) || null,
            icon: resolveLocalPluginIconDataUrl(localDir, localMan, id),
            fullName: inst.repo || null,
            url: inst.repo ? `https://github.com/${inst.repo}` : null,
            pagesUrl: inst.repo ? `https://${inst.repo.split("/")[0].toLowerCase()}.github.io/${id}/` : null,
            previewUrl: null,
            previewType: null,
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
            i18n: sanitizePluginI18n(ext.i18n) || null,
            fullName: null,
            url: null,
            pagesUrl: null,
            previewUrl: null,
            previewType: null,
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

    const sortedPlugins = sortPluginList(plugins);
    const installedCount = sortedPlugins.filter(p => p.installed).length;
    const updatesCount = sortedPlugins.filter(p => p.hasUpdate).length;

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
        plugins: sortedPlugins
    };
}

function registerSuperCordIpc({
    ipcMain,
    app,
    dataDir,
    configBaseDir,
    pluginsDir,
    statePath,
    catalogCachePath,
    version = "0.2.2",
    safeModeActive = false,
    loadedPluginIds = [],
    log = () => {}
}) {
    let activeVersion = version;
    let pendingRestart = false;
    let lastSelfUpdate = {
        currentVersion: activeVersion,
        latestVersion: null,
        hasUpdate: false,
        repoUrl: SUPERCORD_REPO_URL,
        pagesUrl: cachedSuperCordHomeUrl || SUPERCORD_REPO_URL
    };
    let lastHomeUrl = cachedSuperCordHomeUrl || SUPERCORD_REPO_URL;
    let autoUpdatedThisRun = false;
    let lastUpdateErrors = [];
    let updateAllInFlight = null;
    const previewCache = new Map();
    let avatarFetchPromise = null;

    const getSnapshot = (catalogOverride = null) => {
        const state = readJsonSafe(statePath, { plugins: {}, safeModeCount: 0, autoUpdate: false });
        const catalog = catalogOverride || readJsonSafe(catalogCachePath, { items: [], updatedAt: 0 });
        const externals = detectExternalPlugins(dataDir);
        const snap = mergeStateWithCatalog(state, catalog, safeModeActive, activeVersion, loadedPluginIds, pendingRestart, externals, pluginsDir);
        return {
            ...snap,
            homeUrl: lastHomeUrl || SUPERCORD_REPO_URL,
            platform: process.platform,
            window: normalizeWindowConfig(state.window),
            vencordTransparent: readVencordTransparencyFlag(configBaseDir),
            motionWm: readMotionWmStatus(configBaseDir),
            selfUpdate: {
                ...lastSelfUpdate,
                pagesUrl: lastHomeUrl || SUPERCORD_REPO_URL
            },
            autoUpdatedThisRun,
            welcomeShown: hasSeenCurrentWelcome(state),
            lastUpdateErrors: [...lastUpdateErrors]
        };
    };

    const runUpdateAll = async () => {
        if (updateAllInFlight) return updateAllInFlight;
        updateAllInFlight = (async () => {
            lastUpdateErrors = [];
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
                    const selfRes = await selfUpdateSuperCord({ dataDir, currentVersion: activeVersion, log });
                    if (selfRes?.updated) {
                        updatedSelf = true;
                        pendingRestart = true;
                        activeVersion = selfRes.version;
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
            lastUpdateErrors = [...errors];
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
            checkSuperCordSelfUpdate(activeVersion)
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

    safeHandle("SuperCord_GetWindowConfig", async () => {
        const state = readJsonSafe(statePath, { plugins: {}, safeModeCount: 0, window: {} });
        return {
            ok: true,
            platform: process.platform,
            window: normalizeWindowConfig(state.window),
            vencordTransparent: readVencordTransparencyFlag(configBaseDir),
            motionWm: readMotionWmStatus(configBaseDir)
        };
    });

    safeHandle("SuperCord_FixMotionWm", async () => {
        try {
            const res = await applyMotionWmNativeRenderer(configBaseDir, log);
            return { ...res, state: getSnapshot() };
        } catch (err) {
            log(`ERROR SuperCord_FixMotionWm: ${err?.message || err}`);
            return {
                ok: false,
                error: err?.message || String(err),
                changed: false,
                reloaded: false,
                status: readMotionWmStatus(configBaseDir),
                state: getSnapshot()
            };
        }
    });

    let clearVisionFetchPromise = null;
    async function loadOrFetchClearVisionCss() {
        if (!dataDir) {
            return { ok: false, error: "SuperCord dataDir unavailable", css: "" };
        }
        const cacheDir = path.join(dataDir, "cache");
        const cachePath = path.join(cacheDir, "clearvision-v7.css");
        const readValidCache = () => {
            if (!fs.existsSync(cachePath)) return null;
            const st = fs.statSync(cachePath);
            if (st.size <= 10_000 || st.size > 2 * 1024 * 1024) return null;
            const text = fs.readFileSync(cachePath, "utf8").replace(/^\uFEFF/, "");
            if (/^\s*<!doctype\s+html/i.test(text) || /^\s*<html/i.test(text)) return null;
            return text;
        };
        try {
            const cached = readValidCache();
            if (cached) {
                return { ok: true, cached: true, css: cached };
            }
            if (!clearVisionFetchPromise) {
                clearVisionFetchPromise = (async () => {
                    try {
                        const css = await httpsGetText(CLEARVISION_CSS_URL, 12_000);
                        if (!css || css.length <= 10_000 || css.length > 2 * 1024 * 1024) {
                            throw new Error("Invalid ClearVision-v7 CSS size");
                        }
                        if (/^\s*<!doctype\s+html/i.test(css) || /^\s*<html/i.test(css)) {
                            throw new Error("ClearVision-v7 URL returned HTML instead of CSS");
                        }
                        fs.mkdirSync(cacheDir, { recursive: true });
                        const tmpPath = `${cachePath}.${process.pid}.tmp`;
                        try {
                            fs.writeFileSync(tmpPath, css, "utf8");
                            fs.renameSync(tmpPath, cachePath);
                        } catch (writeErr) {
                            try { fs.unlinkSync(tmpPath); } catch {}
                            throw writeErr;
                        }
                        log(`Cached ClearVision-v7 CSS permanently (${css.length} bytes)`);
                        return { ok: true, cached: false, css };
                    } finally {
                        clearVisionFetchPromise = null;
                    }
                })();
            }
            return await clearVisionFetchPromise;
        } catch (err) {
            try {
                const stale = readValidCache();
                if (stale) {
                    return { ok: true, cached: true, stale: true, css: stale };
                }
            } catch {}
            log(`WARN ClearVision CSS fetch failed: ${err?.message || err}`);
            return { ok: false, error: err?.message || String(err), css: "" };
        }
    }

    safeHandle("SuperCord_GetClearVisionCss", async () => {
        return loadOrFetchClearVisionCss();
    });

    safeHandle("SuperCord_GetPluginPreview", async (_event, pluginId) => {
        const safeKey = normalizePluginKey(pluginId);
        if (!safeKey) return { ok: false, previewUrl: null, previewType: null };
        const catalog = readJsonSafe(catalogCachePath, { items: [] });
        const item = (catalog?.items || []).find(p => normalizePluginKey(p.id) === safeKey);
        if (!item?.fullName) return { ok: true, id: pluginId, previewUrl: null, previewType: null };
        const branch = item.defaultBranch || "main";
        const cacheKey = `${item.fullName}@${branch}`;
        const cached = previewCache.get(cacheKey);
        if (cached && (Date.now() - cached.checkedAt) < DISCOVERY_TTL_MS) {
            return { ok: true, id: item.id, previewUrl: cached.url, previewType: cached.type };
        }
        const media = await resolvePreviewMedia(item.fullName, branch);
        previewCache.set(cacheKey, { url: media.url, type: media.type, checkedAt: Date.now() });
        return { ok: true, id: item.id, previewUrl: media.url, previewType: media.type };
    });

    safeHandle("SuperCord_GetAvatar", async () => {
        if (!dataDir) return { ok: false, dataUrl: null };
        const cacheDir = path.join(dataDir, "cache");
        const binPath = path.join(cacheDir, "github-avatar.bin");
        const metaPath = path.join(cacheDir, "github-avatar.meta.json");
        const readCached = () => {
            if (!fs.existsSync(binPath)) return null;
            const st = fs.statSync(binPath);
            if (st.size <= 0 || st.size > MAX_AVATAR_BYTES) return null;
            const meta = readJsonSafe(metaPath, null);
            const ct = (typeof meta?.contentType === "string" && meta.contentType.startsWith("image/"))
                ? meta.contentType
                : "image/png";
            const fetchedAt = Number(meta?.fetchedAt) || 0;
            const sizeOk = Number(meta?.size) >= 400;
            const dataUrl = `data:${ct};base64,${fs.readFileSync(binPath).toString("base64")}`;
            return { dataUrl, fresh: sizeOk && (Date.now() - fetchedAt) < AVATAR_CACHE_TTL_MS };
        };
        try {
            const cached = readCached();
            if (cached?.fresh) return { ok: true, cached: true, dataUrl: cached.dataUrl };
            if (!avatarFetchPromise) {
                avatarFetchPromise = (async () => {
                    try {
                        const avatarUrl = `https://github.com/${GITHUB_OWNER}.png?size=400`;
                        const { buffer, contentType } = await httpsGetBuffer(avatarUrl, MAX_AVATAR_BYTES, 8_000);
                        fs.mkdirSync(cacheDir, { recursive: true });
                        const tmpBin = `${binPath}.${process.pid}.tmp`;
                        fs.writeFileSync(tmpBin, buffer);
                        fs.renameSync(tmpBin, binPath);
                        writeJsonAtomic(metaPath, { contentType, size: 400, fetchedAt: Date.now() });
                        return { ok: true, cached: false, dataUrl: `data:${contentType};base64,${buffer.toString("base64")}` };
                    } finally {
                        avatarFetchPromise = null;
                    }
                })();
            }
            return await avatarFetchPromise;
        } catch {
            try {
                const stale = readCached();
                if (stale) return { ok: true, cached: true, stale: true, dataUrl: stale.dataUrl };
            } catch {}
            return { ok: false, dataUrl: null };
        }
    });

    safeHandle("SuperCord_SetWindowConfig", async (_event, patch) => {
        const state = readJsonSafe(statePath, { plugins: {}, safeModeCount: 0, window: {} });
        const prev = normalizeWindowConfig(state.window);
        const next = normalizeWindowConfig({
            realTransparency: patch?.realTransparency !== undefined ? patch.realTransparency : prev.realTransparency,
            bgOpacity: patch?.bgOpacity !== undefined ? patch.bgOpacity : prev.bgOpacity,
            perPanelOpacity: patch?.perPanelOpacity !== undefined ? patch.perPanelOpacity : prev.perPanelOpacity,
            blurEnabled: patch?.blurEnabled !== undefined ? patch.blurEnabled : prev.blurEnabled,
            blurPx: patch?.blurPx !== undefined ? patch.blurPx : prev.blurPx,
            clearVisionStyle: patch?.clearVisionStyle !== undefined ? patch.clearVisionStyle : prev.clearVisionStyle,
            preventStartMinimized: patch?.preventStartMinimized !== undefined
                ? patch.preventStartMinimized
                : prev.preventStartMinimized,
            homeIconEnabled: patch?.homeIconEnabled !== undefined
                ? patch.homeIconEnabled
                : prev.homeIconEnabled,
            homeIconStyle: patch?.homeIconStyle !== undefined
                ? patch.homeIconStyle
                : prev.homeIconStyle,
            homeIconAnimate: patch?.homeIconAnimate !== undefined
                ? patch.homeIconAnimate
                : prev.homeIconAnimate
        });
        state.window = next;
        writeJsonAtomic(statePath, state);

        if (next.realTransparency && !prev.realTransparency) {
            // Warm permanent ClearVision cache once on first enable (no-op if already cached).
            void loadOrFetchClearVisionCss().catch(() => {});
        }

        let disabledVencord = false;
        if (patch?.fixVencordTransparency || next.realTransparency) {
            disabledVencord = disableVencordNativeTransparency(configBaseDir, log);
        }
        if (next.preventStartMinimized && !prev.preventStartMinimized) {
            sanitizeDiscordSettingsFiles(configBaseDir, log);
        }

        // Never hot-swap Windows 11 DWM backgroundMaterial on a live Chromium window
        // (avoids black swapchain blocks until refocus). Apply cleanly on restart instead.
        const materialChanged = prev.realTransparency !== next.realTransparency;
        let appliedLive = true;
        if (materialChanged) {
            pendingRestart = true;
            appliedLive = false;
        }
        if (disabledVencord) {
            pendingRestart = true;
        }
        log(`window config updated: realTransparency=${next.realTransparency}, bgOpacity=${next.bgOpacity}, preventStartMinimized=${next.preventStartMinimized}, materialChanged=${materialChanged}, pendingRestart=${pendingRestart}, disabledVencord=${disabledVencord}`);
        return {
            ok: true,
            appliedLive,
            disabledVencord,
            window: next,
            vencordTransparent: readVencordTransparencyFlag(configBaseDir),
            pendingRestart,
            state: getSnapshot()
        };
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
        if (!resolvedKey) {
            const isExternal = detectExternalPlugins(dataDir).some(p => normalizePluginKey(p.id) === targetNorm);
            if (isExternal) {
                return {
                    ok: false,
                    external: true,
                    error: "External plugin: toggle state is managed by Vencord/Equicord."
                };
            }
            return { ok: false, error: "Plugin not installed" };
        }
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

    safeHandle("SuperCord_MarkWelcomeShown", async () => {
        const state = readJsonSafe(statePath, { plugins: {}, safeModeCount: 0 });
        state.welcomeShown = true;
        state.welcomeVersion = WELCOME_REVISION;
        writeJsonAtomic(statePath, state);
        return { ok: true, welcomeShown: true, welcomeVersion: WELCOME_REVISION };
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
    sanitizePluginI18n,
    sortPluginList,
    resolvePagesUrl,
    resolvePreviewMedia,
    detectExternalPlugins,
    compareSemver,
    parseTagFromLocation,
    sanitizePluginId,
    assertHttpsUrl,
    buildPlatformAssetCandidates,
    selectBestAssetFromApi,
    getPlatformSuffixes,
    getApiPlatformAliases,
    isBlacklistedAssetName,
    resolveSafeSubpath,
    validateManifestForInstall,
    stopSidecarProcesses,
    pruneOldPluginVersions,
    findPluginRootDir,
    synthesizeManifestIfNeeded,
    downloadFileHttps,
    getLatestTagFromRedirect,
    discoverPlugins,
    installOrUpdatePlugin,
    uninstallPlugin,
    mergeStateWithCatalog,
    registerSuperCordIpc,
    normalizeWindowConfig,
    disableVencordNativeTransparency,
    sanitizeDiscordSettingsFiles,
    getMotionWmConfigPath,
    parseMotionWmRenderer,
    patchMotionWmConfigToml,
    readMotionWmStatus,
    applyMotionWmNativeRenderer
};
