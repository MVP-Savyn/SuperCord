/*
 * SuperCord Non-Destructive Multi-Plugin Chain-Loader (GPL-3.0)
 * Evolves CinemaCord's chain-loader to manage N external plugins on top of
 * Vencord or Equicord without modifying their core files.
 */
"use strict";

const { execFile } = require("node:child_process");
const electron = require("electron");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const { app, ipcMain, session } = electron;
const rawFs = (() => {
    try { return require("original-fs"); } catch { return fs; }
})();
const SUPERCORD_DIR = __dirname;
const SUPERCORD_VERSION = (() => {
    try {
        return require(path.join(SUPERCORD_DIR, "package.json")).version || "0.2.2";
    } catch {
        return "0.2.2";
    }
})();
const HOME_DIR = os.homedir();
const SAFE_MODE_WINDOW_MS = 15_000;
const SAFE_MODE_THRESHOLD = 2;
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

function getDataBaseDir() {
    if (process.platform === "win32") return process.env.LOCALAPPDATA || path.join(HOME_DIR, "AppData", "Local");
    if (process.platform === "darwin") return path.join(HOME_DIR, "Library", "Application Support");
    return process.env.XDG_DATA_HOME || path.join(HOME_DIR, ".local", "share");
}

function getConfigBaseDir() {
    if (process.platform === "win32") return process.env.APPDATA || path.join(HOME_DIR, "AppData", "Roaming");
    if (process.platform === "darwin") return path.join(HOME_DIR, "Library", "Application Support");
    return process.env.XDG_CONFIG_HOME || path.join(HOME_DIR, ".config");
}

const DATA_BASE = getDataBaseDir();
const CONFIG_BASE = getConfigBaseDir();
const SUPERCORD_DATA_DIR = path.join(DATA_BASE, "SuperCord");
const PLUGINS_DIR = path.join(SUPERCORD_DATA_DIR, "plugins");
const TARGET_CONFIG_PATH = path.join(SUPERCORD_DATA_DIR, "target.json");
const STATE_PATH = path.join(SUPERCORD_DATA_DIR, "state.json");
const CATALOG_CACHE_PATH = path.join(SUPERCORD_DATA_DIR, "catalog-cache.json");
const RUNTIME_LOG_PATH = path.join(SUPERCORD_DATA_DIR, "runtime.log");

// Legacy CinemaCord paths for transparent non-destructive migration
const LEGACY_CC_DIR = path.join(DATA_BASE, "CinemaCord");
const LEGACY_CC_DIST = path.join(LEGACY_CC_DIR, "addon-dist");
const LEGACY_CC_TARGET = path.join(LEGACY_CC_DIR, "addon-target.json");

function logRuntime(msg, reset = false) {
    try {
        const line = `[${new Date().toISOString()}] ${msg}\n`;
        fs.mkdirSync(path.dirname(RUNTIME_LOG_PATH), { recursive: true });
        if (reset) fs.writeFileSync(RUNTIME_LOG_PATH, line, "utf8");
        else fs.appendFileSync(RUNTIME_LOG_PATH, line, "utf8");
    } catch {}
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
    } catch (err) {
        try { fs.unlinkSync(tmp); } catch {}
        logRuntime(`WARN writeJsonAtomic failed for ${filePath}: ${err?.message || err}`);
        return false;
    }
}

// Bump only when the welcome intro itself changes so updates do not replay it.
const WELCOME_REVISION = 1;

function hasSeenCurrentWelcome(state) {
    if (!state || !state.welcomeShown) return false;
    const seenRev = Number(state.welcomeVersion);
    if (Number.isFinite(seenRev) && seenRev > 0) return seenRev >= WELCOME_REVISION;
    return true;
}

function defaultState() {
    return {
        version: SUPERCORD_VERSION,
        safeModeCount: 0,
        lastBootTs: 0,
        lastCleanBootTs: 0,
        autoUpdate: false,
        welcomeShown: false,
        welcomeVersion: 0,
        window: {
            realTransparency: false,
            bgOpacity: 0.38,
            perPanelOpacity: false,
            blurEnabled: false,
            blurPx: 14,
            clearVisionStyle: false,
            preventStartMinimized: true,
            homeIconEnabled: false,
            homeIconStyle: "water",
            homeIconAnimate: false
        },
        plugins: {}
    };
}

function loadState() {
    const raw = readJsonSafe(STATE_PATH, null);
    if (!raw || typeof raw !== "object") return defaultState();
    return {
        ...defaultState(),
        ...raw,
        window: normalizeWindowConfig(raw.window),
        plugins: (raw.plugins && typeof raw.plugins === "object") ? raw.plugins : {}
    };
}

function saveState(state) {
    return writeJsonAtomic(STATE_PATH, state);
}

function copyDirRecursive(srcDir, dstDir, skipPredicate) {
    fs.mkdirSync(dstDir, { recursive: true });
    for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
        if (skipPredicate && skipPredicate(entry.name, entry)) continue;
        const srcPath = path.join(srcDir, entry.name);
        const dstPath = path.join(dstDir, entry.name);
        if (entry.isDirectory()) {
            copyDirRecursive(srcPath, dstPath, skipPredicate);
        } else if (entry.isFile()) {
            fs.copyFileSync(srcPath, dstPath);
        }
    }
}

/**
 * Transparently migrates an existing CinemaCord addon-dist installation into
 * SuperCord/plugins/CinemaCord/<version>/ without touching the original folder.
 */
function migrateLegacyCinemaCord(state) {
    let changed = false;
    try {
        // Migrate target.json if SuperCord doesn't have one yet
        if (!fs.existsSync(TARGET_CONFIG_PATH) && fs.existsSync(LEGACY_CC_TARGET)) {
            fs.mkdirSync(SUPERCORD_DATA_DIR, { recursive: true });
            fs.copyFileSync(LEGACY_CC_TARGET, TARGET_CONFIG_PATH);
            logRuntime(`Migrated target config from ${LEGACY_CC_TARGET}`);
        }

        if (!fs.existsSync(LEGACY_CC_DIST)) return false;
        if (state.plugins.CinemaCord?.activeVersion) {
            const existingDir = path.join(PLUGINS_DIR, "CinemaCord", state.plugins.CinemaCord.activeVersion);
            if (fs.existsSync(path.join(existingDir, "manifest.json"))) return false;
        }

        // Only migrate if core addon files are present
        const hasNative = fs.existsSync(path.join(LEGACY_CC_DIST, "addon-native.cjs"));
        const hasRenderer = fs.existsSync(path.join(LEGACY_CC_DIST, "addon-renderer.js"));
        if (!hasNative || !hasRenderer) return false;

        const existingManifest = readJsonSafe(path.join(LEGACY_CC_DIST, "manifest.json"), null);
        const version = String(existingManifest?.version || "0.4.0").replace(/^v/i, "");
        const dstDir = path.join(PLUGINS_DIR, "CinemaCord", version);

        if (!fs.existsSync(path.join(dstDir, "addon-renderer.js"))) {
            copyDirRecursive(LEGACY_CC_DIST, dstDir, name => {
                return name === "chain-loader.js" || /\.(bak|old|tmp)$/i.test(name);
            });
        }

        const manifestPath = path.join(dstDir, "manifest.json");
        if (!fs.existsSync(manifestPath)) {
            const manifest = {
                id: "CinemaCord",
                name: "CinemaCord",
                description: "Watch together inside Discord: Stremio, YouTube & local media.",
                repo: "MVP-Savyn/CinemaCord",
                version,
                ipcPrefix: "CinemaCord",
                folderName: "src/userplugins/cinemaCord",
                entrypoints: {
                    native: "addon-native.cjs",
                    renderer: "addon-renderer.js",
                    css: fs.existsSync(path.join(dstDir, "addon-renderer.css")) ? "addon-renderer.css" : null,
                    preload: fs.existsSync(path.join(dstDir, "addon-preload.js")) ? "addon-preload.js" : null
                },
                csp: {},
                allowFrameEmbedding: ["web.stremio.com", "app.strem.io"],
                bin: fs.existsSync(path.join(dstDir, "bin")) ? "bin" : null,
                migratedFrom: LEGACY_CC_DIST
            };
            writeJsonAtomic(manifestPath, manifest);
        }

        state.plugins.CinemaCord = {
            id: "CinemaCord",
            repo: "MVP-Savyn/CinemaCord",
            activeVersion: version,
            previousVersion: null,
            enabled: true,
            installedAt: new Date().toISOString(),
            lastError: null
        };
        changed = true;
        logRuntime(`Migrated legacy CinemaCord v${version} from ${LEGACY_CC_DIST} -> ${dstDir}`);
    } catch (err) {
        logRuntime(`WARN migrateLegacyCinemaCord failed: ${err?.stack || err}`);
    }
    return changed;
}

function makeSyncCaptureEvent(realEvent) {
    const capture = Object.create(realEvent);
    let capturedValue;
    Object.defineProperty(capture, "returnValue", {
        configurable: true,
        enumerable: true,
        get() { return capturedValue; },
        set(val) { capturedValue = val; }
    });
    return { capture, getValue: () => capturedValue };
}

function isUsablePatcher(candidatePath) {
    try {
        if (!candidatePath) return false;
        const resolved = path.resolve(candidatePath);
        const selfPath = path.resolve(__filename).toLowerCase();
        if (resolved.toLowerCase() === selfPath) return false;
        if (/SuperCord[\\/]+supercord-loader\.js$/i.test(resolved)) return false;
        if (/CinemaCord[\\/]+addon-dist[\\/]+chain-loader\.js$/i.test(resolved)) return false;
        if (!fs.existsSync(resolved)) return false;
        // Modern Vencord dist/patcher.js may be a stub that refuses to run outside .asar
        if (/Vencord[\\/]+dist[\\/]+patcher\.js$/i.test(resolved)) {
            const raw = fs.readFileSync(resolved, "utf8");
            if (raw.includes("migrateLegacyToAsar")) return false;
        }
        return true;
    } catch {
        return false;
    }
}

function resolveOriginalPatcher() {
    const candidates = [];
    for (const cfgPath of [TARGET_CONFIG_PATH, LEGACY_CC_TARGET]) {
        const cfg = readJsonSafe(cfgPath, null);
        if (cfg && typeof cfg.targetPatcher === "string" && cfg.targetPatcher.trim()) {
            candidates.push(cfg.targetPatcher.trim());
        }
    }

    candidates.push(
        path.join(DATA_BASE, "DiscordP2P", "bundles", "addon-dist", "chain-loader.js"),
        path.join(CONFIG_BASE, "Equicord", "equicord.asar"),
        path.join(CONFIG_BASE, "Equicord", "desktop.asar"),
        path.join(CONFIG_BASE, "Equicord", "dist", "desktop", "patcher.js"),
        path.join(CONFIG_BASE, "Equicord", "dist", "patcher.js"),
        path.join(CONFIG_BASE, "Vencord", "dist", "patcher.js"),
        path.join(CONFIG_BASE, "Vencord", "dist", "desktop", "patcher.js"),
        path.join(CONFIG_BASE, "Vencord", "vencord.asar"),
        path.join(CONFIG_BASE, "Vencord", "desktop.asar")
    );

    for (const c of candidates) {
        if (isUsablePatcher(c)) return path.resolve(c);
    }
    return null;
}

function buildInjectorAsarBuffer(targetJsPath) {
    const pkgBytes = Buffer.from('{"name":"discord","main":"index.js"}', "utf8");
    const escaped = String(targetJsPath).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    const idxBytes = Buffer.from(`require("${escaped}");\n`, "utf8");
    const headerJson = JSON.stringify({
        files: {
            "package.json": { size: pkgBytes.length, offset: "0" },
            "index.js": { size: idxBytes.length, offset: String(pkgBytes.length) }
        }
    });
    const jsonBytes = Buffer.from(headerJson, "utf8");
    const pad = (4 - (jsonBytes.length % 4)) % 4;
    const headerDataSize = jsonBytes.length + pad;
    const headerObjSize = headerDataSize + 4;
    const headerTotalSize = headerObjSize + 4;

    const hdr = Buffer.alloc(16 + headerDataSize);
    hdr.writeUInt32LE(4, 0);
    hdr.writeUInt32LE(headerTotalSize, 4);
    hdr.writeUInt32LE(headerObjSize, 8);
    hdr.writeUInt32LE(jsonBytes.length, 12);
    jsonBytes.copy(hdr, 16);
    return Buffer.concat([hdr, pkgBytes, idxBytes]);
}

function isSuperCordShimAsar(asarPath) {
    try {
        const st = rawFs.statSync(asarPath);
        if (st.size > 524288) return false;
        const raw = rawFs.readFileSync(asarPath, "utf8");
        return raw.includes("supercord-loader.js");
    } catch {
        return false;
    }
}

/**
 * Self-heals newly downloaded Discord `app-*` folders created by auto-updates
 * so SuperCord stays chained over Vencord/Equicord across Discord updates.
 */
function ensureDiscordShimsCurrent() {
    try {
        const loaderPath = path.resolve(__filename);
        const resourcesDirs = [];

        if (process.platform === "win32") {
            const parseAppVer = (name) => name.replace(/^app-/i, "").split(".").map(n => parseInt(n, 10) || 0);
            const cmpAppVerDesc = (a, b) => {
                const pa = parseAppVer(a), pb = parseAppVer(b);
                const len = Math.max(pa.length, pb.length);
                for (let i = 0; i < len; i++) {
                    const diff = (pb[i] || 0) - (pa[i] || 0);
                    if (diff !== 0) return diff;
                }
                return b.localeCompare(a);
            };
            for (const flavor of ["Discord", "DiscordPTB", "DiscordCanary", "DiscordDevelopment"]) {
                const base = path.join(DATA_BASE, flavor);
                if (!fs.existsSync(base)) continue;
                const appDirs = fs.readdirSync(base, { withFileTypes: true })
                    .filter(d => d.isDirectory() && d.name.startsWith("app-"))
                    .map(d => d.name)
                    .sort(cmpAppVerDesc);
                // Check newest app-* (and current sibling if Discord staged an update)
                for (const name of appDirs.slice(0, 2)) {
                    const res = path.join(base, name, "resources");
                    if (fs.existsSync(res)) resourcesDirs.push(res);
                }
            }
        } else if (process.platform === "darwin") {
            const branches = [
                ["discord", "Discord.app"],
                ["discordptb", "Discord PTB.app"],
                ["discordcanary", "Discord Canary.app"],
                ["discorddevelopment", "Discord Development.app"]
            ];
            for (const [branch, bundle] of branches) {
                const base = path.join(DATA_BASE, branch);
                if (!fs.existsSync(base)) continue;
                for (const d of fs.readdirSync(base, { withFileTypes: true })) {
                    if (!d.isDirectory() || !d.name.startsWith("app-")) continue;
                    const res = path.join(base, d.name, bundle, "Contents", "Resources");
                    if (fs.existsSync(res)) resourcesDirs.push(res);
                }
            }
        }

        let repaired = 0;
        for (const res of resourcesDirs) {
            const appAsar = path.join(res, "app.asar");
            const origAsar = path.join(res, "_app.asar");
            if (!rawFs.existsSync(appAsar) || isSuperCordShimAsar(appAsar)) continue;

            // Only auto-repair if this folder looks like a fresh vanilla Discord update (> 512 KB)
            // OR an unchained Vencord/Equicord shim while our target.json is already configured
            if (!fs.existsSync(TARGET_CONFIG_PATH)) continue;
            const st = rawFs.statSync(appAsar);
            if (st.size > 524288 && !rawFs.existsSync(origAsar)) {
                rawFs.renameSync(appAsar, origAsar);
            } else if (rawFs.existsSync(origAsar) && st.size <= 524288) {
                // Already backed up; only overwrite if it's not already pointing to SuperCord
            } else {
                continue;
            }
            const appDir = path.join(res, "app");
            if (fs.existsSync(appDir)) {
                try { fs.rmSync(appDir, { recursive: true, force: true }); } catch {}
            }
            rawFs.writeFileSync(appAsar, buildInjectorAsarBuffer(loaderPath));
            repaired++;
            logRuntime(`Self-healed Discord update shim at ${res}`);
        }
        return repaired;
    } catch (err) {
        logRuntime(`WARN ensureDiscordShimsCurrent skipped: ${err?.message || err}`);
        return 0;
    }
}

function compareSemverDesc(a, b) {
    const parse = (v) => String(v || "").trim().replace(/^v/i, "").split("-")[0].split(".").map(n => parseInt(n, 10) || 0);
    const pa = parse(a);
    const pb = parse(b);
    const len = Math.max(pa.length, pb.length, 3);
    for (let i = 0; i < len; i++) {
        const diff = (pb[i] || 0) - (pa[i] || 0);
        if (diff !== 0) return diff;
    }
    return String(b || "").localeCompare(String(a || ""));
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

function resolveLocalPluginIconDataUrl(pluginDir, manifest, pluginId) {
    try {
        if (manifest && typeof manifest.icon === "string") {
            const raw = manifest.icon.trim();
            if (/^https:\/\//i.test(raw)) return raw;
            if (raw && pluginDir) {
                const safe = resolveSafeSubpath(pluginDir, raw);
                if (safe && fs.existsSync(safe)) {
                    const ext = path.extname(safe).toLowerCase();
                    const mime = PLUGIN_ICON_MIME[ext];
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

function resolveEntrypoints(pluginDir, manifest) {
    const existing = (manifest && typeof manifest.entrypoints === "object" && manifest.entrypoints) ? manifest.entrypoints : {};
    const pick = (cur, candidates) => {
        if (cur && typeof cur === "string") {
            const safeCur = resolveSafeSubpath(pluginDir, cur);
            if (safeCur && fs.existsSync(safeCur)) return cur.trim();
        }
        for (const c of candidates) {
            if (fs.existsSync(path.join(pluginDir, c))) return c;
        }
        return null;
    };
    return {
        native: pick(existing.native, ["addon-native.cjs", "native.cjs", "main.cjs"]),
        renderer: pick(existing.renderer, ["addon-renderer.js", "renderer.js"]),
        css: pick(existing.css, ["addon-renderer.css", "renderer.css"]),
        preload: pick(existing.preload, ["addon-preload.js", "preload.js"])
    };
}

function normalizeIpcPrefix(rawPrefix, fallbackId) {
    let p = String(rawPrefix || fallbackId || "").trim();
    p = p.replace(/^VencordPluginNative_/i, "").replace(/_+$/, "");
    return p || String(fallbackId || "").trim();
}

function discoverInstalledPluginEntries(state) {
    const entries = [];
    const seen = new Set();

    // 1. From state.json
    for (const [id, info] of Object.entries(state.plugins || {})) {
        if (!info || !info.activeVersion) continue;
        const pluginDir = path.join(PLUGINS_DIR, id, String(info.activeVersion));
        const manifest = readJsonSafe(path.join(pluginDir, "manifest.json"), null);
        if (!manifest) continue;
        // Always fill missing entrypoints (e.g. ScreenShare-Enhanced manifests that omit `entrypoints`)
        manifest.entrypoints = resolveEntrypoints(pluginDir, manifest);
        manifest.ipcPrefix = normalizeIpcPrefix(manifest.ipcPrefix, manifest.id || id);
        seen.add(id);
        entries.push({
            id,
            state: info,
            dir: pluginDir,
            manifest
        });
    }

    // 2. Auto-discover any plugin dropped directly into plugins/<id>/<version>/manifest.json
    try {
        if (fs.existsSync(PLUGINS_DIR)) {
            for (const dirent of fs.readdirSync(PLUGINS_DIR, { withFileTypes: true })) {
                if (!dirent.isDirectory() || seen.has(dirent.name)) continue;
                const id = dirent.name;
                const idDir = path.join(PLUGINS_DIR, id);
                const versions = fs.readdirSync(idDir, { withFileTypes: true })
                    .filter(d => d.isDirectory() && !/\.(?:staging|old)-\d+$/i.test(d.name) && fs.existsSync(path.join(idDir, d.name, "manifest.json")))
                    .map(d => d.name)
                    .sort(compareSemverDesc);
                if (!versions.length) continue;
                const activeVersion = versions[0];
                const pluginDir = path.join(idDir, activeVersion);
                const manifest = readJsonSafe(path.join(pluginDir, "manifest.json"), null);
                if (!manifest) continue;
                manifest.entrypoints = resolveEntrypoints(pluginDir, manifest);
                manifest.ipcPrefix = normalizeIpcPrefix(manifest.ipcPrefix, manifest.id || id);
                state.plugins[id] = {
                    id,
                    repo: manifest.repo || null,
                    activeVersion,
                    previousVersion: versions[1] || null,
                    enabled: true,
                    installedAt: new Date().toISOString(),
                    lastError: null
                };
                entries.push({ id, state: state.plugins[id], dir: pluginDir, manifest });
            }
        }
    } catch (err) {
        logRuntime(`WARN scanning plugins dir failed: ${err?.message || err}`);
    }

    return entries;
}

function mergeCspPolicies(targetMap, sourceMap) {
    if (!sourceMap || typeof sourceMap !== "object") return;
    const knownDirectives = new Set([
        "default-src", "connect-src", "img-src", "media-src",
        "frame-src", "child-src", "script-src", "style-src", "font-src"
    ]);
    for (const [key, values] of Object.entries(sourceMap)) {
        if (!Array.isArray(values)) continue;
        if (knownDirectives.has(key.toLowerCase())) {
            // Shape A (ScreenShare-Enhanced): { "connect-src": ["http://127.0.0.1:*", ...] }
            const dir = key.toLowerCase();
            for (const host of values) {
                if (typeof host !== "string" || !host.trim()) continue;
                if (!Array.isArray(targetMap[host])) targetMap[host] = [];
                if (!targetMap[host].includes(dir)) targetMap[host].push(dir);
            }
        } else {
            // Shape B (CinemaCord): { "https://example.com": ["frame-src", "child-src"] }
            if (!Array.isArray(targetMap[key])) targetMap[key] = [];
            for (const dir of values) {
                if (typeof dir === "string" && !targetMap[key].includes(dir)) {
                    targetMap[key].push(dir);
                }
            }
        }
    }
}

function loadPluginNative(entry, state) {
    const nativeFile = entry.manifest?.entrypoints?.native;
    if (!nativeFile) return {};
    const nativePath = path.join(entry.dir, nativeFile);
    if (!fs.existsSync(nativePath)) {
        throw new Error(`Missing native entrypoint: ${nativePath}`);
    }
    const exportsObj = require(nativePath);
    if (!exportsObj || typeof exportsObj !== "object") return {};
    return exportsObj;
}

function tryRollbackPlugin(entry, state, err) {
    const msg = err?.message || String(err);
    entry.state.lastError = msg;
    const prev = entry.state.previousVersion;
    if (prev && prev !== entry.state.activeVersion) {
        const prevDir = path.join(PLUGINS_DIR, entry.id, String(prev));
        const prevManifest = readJsonSafe(path.join(prevDir, "manifest.json"), null);
        if (prevManifest) {
            logRuntime(`ROLLBACK ${entry.id}: ${entry.state.activeVersion} -> ${prev} due to: ${msg}`);
            entry.state.activeVersion = prev;
            entry.state.previousVersion = null;
            entry.dir = prevDir;
            entry.manifest = prevManifest;
            saveState(state);
            return true;
        }
    }
    saveState(state);
    return false;
}

function buildRendererPluginWrapper(entry, rawJs) {
    const metaId = entry.manifest.id || entry.id;
    const idJson = JSON.stringify(metaId);
    return `
/* SuperCord Plugin: ${metaId} v${entry.manifest.version || entry.state.activeVersion} */
(function () {
    try {
        var __vc = window.Vencord;
        if (__vc && __vc.Plugins && __vc.Plugins.plugins && __vc.Plugins.plugins[${idJson}]) {
            console.warn("[SuperCord] Skipping duplicate plugin id:", ${idJson});
            return;
        }
    } catch (_) {}
    try {
${rawJs}
    } catch (err) {
        console.error("[SuperCord] Plugin runtime error in " + ${idJson} + ":", err);
    }
})();
`;
}

function loadManagerModule() {
    const candidates = [
        path.join(SUPERCORD_DIR, "manager", "main.cjs"),
        path.join(SUPERCORD_DATA_DIR, "manager", "main.cjs")
    ];
    for (const p of candidates) {
        if (fs.existsSync(p)) {
            try {
                return { mod: require(p), dir: path.dirname(p) };
            } catch (err) {
                logRuntime(`WARN failed loading manager/main.cjs from ${p}: ${err?.stack || err}`);
            }
        }
    }
    return null;
}

function setupSuperCordHooks(state, safeModeActive, targetPatcher) {
    const loadedPlugins = [];
    const ipcPluginMappings = {};
    const preloadEntries = [];
    const mergedCsp = globalThis.__CINEMACORD_CSP_POLICIES__ || (globalThis.__CINEMACORD_CSP_POLICIES__ = {});
    // Allow plugin preview GIFs / looping MP4 / WebM videos and GitHub avatar
    mergeCspPolicies(mergedCsp, {
        "https://raw.githubusercontent.com": ["img-src", "media-src"],
        "https://avatars.githubusercontent.com": ["img-src"],
        "https://*.github.io": ["img-src", "media-src"],
        "https://github.com": ["img-src", "media-src"]
    });
    const frameEmbedHosts = new Set();

    if (!safeModeActive) {
        const pluginEntries = discoverInstalledPluginEntries(state);
        const targetIsP2P = Boolean(targetPatcher && /DiscordP2P/i.test(targetPatcher));
        for (const entry of pluginEntries) {
            const normId = entry.id.toLowerCase().replace(/[^a-z0-9]/g, "");
            if (normId === "discordp2p" && targetIsP2P) {
                logRuntime(`Plugin ${entry.id} is already chained via targetPatcher; skipping duplicate load.`);
                continue;
            }
            if (entry.state.enabled === false) {
                logRuntime(`Plugin ${entry.id} is disabled; skipping runtime load.`);
                continue;
            }
            let nativeMethods = {};
            try {
                nativeMethods = loadPluginNative(entry, state);
            } catch (err) {
                logRuntime(`ERROR loading native for ${entry.id}@${entry.state.activeVersion}: ${err?.stack || err}`);
                if (tryRollbackPlugin(entry, state, err)) {
                    try {
                        nativeMethods = loadPluginNative(entry, state);
                    } catch (err2) {
                        entry.state.lastError = err2?.message || String(err2);
                        saveState(state);
                        logRuntime(`ERROR rollback native for ${entry.id} also failed: ${err2?.stack || err2}`);
                        continue;
                    }
                } else {
                    continue;
                }
            }

            const ipcPrefix = entry.manifest.ipcPrefix || entry.id;
            const mappings = {};
            for (const [methodName, fn] of Object.entries(nativeMethods)) {
                if (typeof fn !== "function") continue;
                const channel = `VencordPluginNative_${ipcPrefix}_${methodName}`;
                try { ipcMain.removeHandler(channel); } catch {}
                ipcMain.handle(channel, fn);
                mappings[methodName] = channel;
            }
            if (Object.keys(mappings).length > 0 && !ipcPluginMappings[ipcPrefix]) {
                ipcPluginMappings[ipcPrefix] = mappings;
            }

            // Preload registration
            const preloadFile = entry.manifest?.entrypoints?.preload;
            if (preloadFile) {
                const preloadPath = path.join(entry.dir, preloadFile);
                if (fs.existsSync(preloadPath)) {
                    preloadEntries.push({
                        id: `supercord-${entry.id.toLowerCase().replace(/[^a-z0-9_-]/g, "")}`,
                        filePath: preloadPath
                    });
                    if (entry.id === "CinemaCord") {
                        globalThis.__CINEMACORD_PRELOAD_PATH__ = preloadPath;
                    }
                }
            }

            // Additive CSP merge
            mergeCspPolicies(mergedCsp, entry.manifest.csp);
            if (Array.isArray(entry.manifest.allowFrameEmbedding)) {
                for (const h of entry.manifest.allowFrameEmbedding) {
                    if (typeof h === "string" && h.trim()) frameEmbedHosts.add(h.trim().toLowerCase());
                }
            }

            loadedPlugins.push(entry);
            logRuntime(`Prepared plugin ${entry.id}@${entry.manifest.version || entry.state.activeVersion} (${Object.keys(mappings).length} IPC methods)`);
        }
        saveState(state);
    } else {
        logRuntime(`SAFE MODE ACTIVE (safeModeCount=${state.safeModeCount}); external plugins skipped.`);
    }

    const hasManagedScreenShare = loadedPlugins.some(
        p => p.id.toLowerCase().replace(/[^a-z0-9]/g, "") === "screenshareenhanced"
    );
    globalThis.__SUPERCORD_HAS_MANAGED_SS__ = hasManagedScreenShare;

    // Load SuperCord Manager IPC (always loaded, even in Safe Mode, so user can recover)
    const manager = loadManagerModule();
    if (manager?.dir) {
        const mgrPreloadPath = path.join(manager.dir, "preload.js");
        if (fs.existsSync(mgrPreloadPath)) {
            preloadEntries.push({
                id: "supercord-manager-preload",
                filePath: mgrPreloadPath
            });
        }
    }
    if (manager?.mod && typeof manager.mod.registerSuperCordIpc === "function") {
        try {
            manager.mod.registerSuperCordIpc({
                ipcMain,
                app,
                dataDir: SUPERCORD_DATA_DIR,
                configBaseDir: CONFIG_BASE,
                pluginsDir: PLUGINS_DIR,
                statePath: STATE_PATH,
                catalogCachePath: CATALOG_CACHE_PATH,
                version: SUPERCORD_VERSION,
                safeModeActive,
                loadedPluginIds: loadedPlugins.map(p => p.id),
                log: logRuntime
            });
            logRuntime("Registered SuperCord manager IPC handlers.");
        } catch (err) {
            logRuntime(`WARN manager IPC registration failed: ${err?.stack || err}`);
        }
    }

    // Wrap Vencord sync IPC listeners once
    const wrapSyncListener = (channel, listener) => {
        if (channel === "VencordGetPluginIpcMethodMap") {
            return (event, ...args) => {
                const { capture, getValue } = makeSyncCaptureEvent(event);
                try { listener(capture, ...args); } catch {}
                const origVal = getValue();
                const base = (origVal && typeof origVal === "object") ? { ...origVal } : {};
                for (const [prefix, mapping] of Object.entries(ipcPluginMappings)) {
                    if (!base[prefix]) base[prefix] = mapping;
                }
                event.returnValue = base;
            };
        }
        if (channel === "VencordPreloadGetRendererJs") {
            return (event, ...args) => {
                const { capture, getValue } = makeSyncCaptureEvent(event);
                try { listener(capture, ...args); } catch {}
                let js = typeof getValue() === "string" ? getValue() : "";
                if (!js || js.includes("/* [SuperCord Injected] */")) {
                    event.returnValue = js;
                    return;
                }
                try {
                    // Inject PluginMeta entries using multiple resilient anchor patterns
                    const metaPatterns = [
                        /(\[[A-Za-z0-9_$]+\.name\]:\{folderName:"(?:src\/plugins\/)?_core\/settings\.tsx",userPlugin:!1\})/,
                        /(Settings:\{folderName:"(?:src\/plugins\/)?_core\/settings\.tsx",userPlugin:!1\})/,
                        /(["']?NoTrack["']?:\{folderName:"(?:src\/plugins\/)?noTrack(?:\/index\.ts)?",userPlugin:!1\})/
                    ];
                    let matched = false;
                    for (const metaRe of metaPatterns) {
                        if (metaRe.test(js)) {
                            let metaInsert = "";
                            for (const entry of loadedPlugins) {
                                const key = entry.manifest.id || entry.id;
                                if (!js.includes(`${key}:{folderName:`) && !js.includes(`${JSON.stringify(key)}:{folderName:`)) {
                                    const folderName = entry.manifest.folderName || `src/userplugins/${key.toLowerCase()}`;
                                    metaInsert += `${JSON.stringify(key)}:{folderName:${JSON.stringify(folderName)},userPlugin:!0},`;
                                }
                            }
                            if (metaInsert) {
                                js = js.replace(metaRe, (match) => `${metaInsert}${match}`);
                            }
                            matched = true;
                            break;
                        }
                    }
                    if (!matched) {
                        logRuntime("WARN no PluginMeta anchor matched; plugins will still register at runtime.");
                    }

                    const chunks = ["\n;/* [SuperCord Injected] */\n"];

                    // Bootstrap state for manager UI (cached in memory keyed by mtime/size, capped at 2 MB)
                    const liveWinCfg = normalizeWindowConfig(state.window);
                    let cachedClearVisionCss = null;
                    if (liveWinCfg.realTransparency) {
                        try {
                            const cvPath = path.join(SUPERCORD_DATA_DIR, "cache", "clearvision-v7.css");
                            if (fs.existsSync(cvPath)) {
                                const cvStat = fs.statSync(cvPath);
                                if (cvStat.size > 10_000 && cvStat.size <= 2 * 1024 * 1024) {
                                    const cacheKey = `${cvStat.mtimeMs}:${cvStat.size}`;
                                    const mem = globalThis.__SUPERCORD_CV_MEM__;
                                    if (mem && mem.key === cacheKey && typeof mem.css === "string") {
                                        cachedClearVisionCss = mem.css;
                                    } else {
                                        const text = fs.readFileSync(cvPath, "utf8").replace(/^\uFEFF/, "");
                                        cachedClearVisionCss = text;
                                        globalThis.__SUPERCORD_CV_MEM__ = { key: cacheKey, css: text };
                                    }
                                }
                            }
                        } catch {}
                    }
                    const bootstrap = {
                        version: SUPERCORD_VERSION,
                        safeModeActive,
                        safeModeCount: state.safeModeCount || 0,
                        window: liveWinCfg,
                        clearVisionCss: cachedClearVisionCss,
                        platform: process.platform,
                        welcomeShown: hasSeenCurrentWelcome(state),
                        loadedPlugins: loadedPlugins.map(e => ({
                            id: e.id,
                            name: e.manifest.name || e.id,
                            description: e.manifest.description || "",
                            i18n: (e.manifest.i18n && typeof e.manifest.i18n === "object" && !Array.isArray(e.manifest.i18n)) ? e.manifest.i18n : null,
                            icon: resolveLocalPluginIconDataUrl(e.dir, e.manifest, e.id),
                            version: e.manifest.version || e.state.activeVersion,
                            repo: e.manifest.repo || e.state.repo || null,
                            enabled: e.state.enabled !== false,
                            lastError: e.state.lastError || null
                        }))
                    };
                    chunks.push(`window.__SUPERCORD_BOOTSTRAP__ = ${JSON.stringify(bootstrap)};\n`);

                    // Inject each plugin's renderer bundle inside an isolated try/catch
                    for (const entry of loadedPlugins) {
                        const rendererFile = entry.manifest?.entrypoints?.renderer;
                        if (!rendererFile) continue;
                        const rendererPath = path.join(entry.dir, rendererFile);
                        if (!fs.existsSync(rendererPath)) continue;
                        try {
                            const rawJs = fs.readFileSync(rendererPath, "utf8");
                            chunks.push(buildRendererPluginWrapper(entry, rawJs));
                        } catch (err) {
                            logRuntime(`ERROR reading renderer for ${entry.id}: ${err?.message || err}`);
                        }
                    }

                    // Inject SuperCord manager UI (even in Safe Mode so user can see banner & recover)
                    if (manager?.dir) {
                        // Only inject the 3D welcome engine on first launch or when WELCOME_REVISION increases
                        if (!hasSeenCurrentWelcome(state)) {
                            const welcomeBundlePath = path.join(manager.dir, "welcome", "welcome-bundle.js");
                            try {
                                if (fs.existsSync(welcomeBundlePath)) {
                                    const welcomeJs = fs.readFileSync(welcomeBundlePath, "utf8");
                                    chunks.push(`\n/* SuperCord Welcome 3D Engine (first launch only) */\ntry{\n${welcomeJs}\n}catch(e){console.error("[SuperCord Welcome]",e);}\n`);
                                }
                            } catch (err) {
                                logRuntime(`WARN failed reading welcome bundle: ${err?.message || err}`);
                            }
                        }
                        const mgrRendererPath = path.join(manager.dir, "renderer.js");
                        if (fs.existsSync(mgrRendererPath)) {
                            const mgrJs = fs.readFileSync(mgrRendererPath, "utf8");
                            chunks.push(`\n/* SuperCord Manager UI */\n(function(){\ntry{\n${mgrJs}\n}catch(e){console.error("[SuperCord Manager]",e);}\n})();\n`);
                        }
                    }

                    logRuntime(`IPC VencordPreloadGetRendererJs injected (plugins=${loadedPlugins.length}, safeMode=${safeModeActive}, metaMatched=${matched})`);
                    event.returnValue = js + chunks.join("\n");
                } catch (err) {
                    logRuntime(`ERROR injecting renderer payloads: ${err?.stack || err}`);
                    event.returnValue = js;
                }
            };
        }
        return listener;
    };

    const origOn = ipcMain.on.bind(ipcMain);
    const origAddListener = typeof ipcMain.addListener === "function" ? ipcMain.addListener.bind(ipcMain) : origOn;
    ipcMain.on = (ch, fn) => origOn(ch, wrapSyncListener(ch, fn));
    ipcMain.addListener = (ch, fn) => origAddListener(ch, wrapSyncListener(ch, fn));

    // Wrap VencordGetRendererCss once to append all plugin CSS + manager CSS
    const origHandle = ipcMain.handle.bind(ipcMain);
    ipcMain.handle = function (channel, listener) {
        if (channel === "VencordGetRendererCss") {
            return origHandle(channel, async (event, ...args) => {
                const css = await listener(event, ...args);
                const parts = [typeof css === "string" ? css : ""];
                for (const entry of loadedPlugins) {
                    const cssFile = entry.manifest?.entrypoints?.css;
                    if (!cssFile) continue;
                    const cssPath = path.join(entry.dir, cssFile);
                    try {
                        if (fs.existsSync(cssPath)) {
                            parts.push(fs.readFileSync(cssPath, "utf8"));
                        }
                    } catch {}
                }
                if (manager?.dir) {
                    const mgrCssPath = path.join(manager.dir, "renderer.css");
                    try {
                        if (fs.existsSync(mgrCssPath)) {
                            parts.push(fs.readFileSync(mgrCssPath, "utf8"));
                        }
                    } catch {}
                }
                return parts.join("\n");
            });
        }
        return origHandle(channel, listener);
    };

    app.whenReady().then(() => {
        // Register all plugin frame preloads
        if (preloadEntries.length > 0) {
            try {
                if (typeof session.defaultSession.registerPreloads === "function") {
                    session.defaultSession.registerPreloads(
                        preloadEntries.map(p => ({ type: "frame", id: p.id, filePath: p.filePath }))
                    );
                    logRuntime(`Registered ${preloadEntries.length} plugin preload(s) via registerPreloads.`);
                } else if (typeof session.defaultSession.setPreloads === "function") {
                    const existing = session.defaultSession.getPreloads?.() || [];
                    const toAdd = preloadEntries.map(p => p.filePath).filter(p => !existing.includes(p));
                    if (toAdd.length) {
                        session.defaultSession.setPreloads([...existing, ...toAdd]);
                        logRuntime(`Registered ${toAdd.length} plugin preload(s) via setPreloads.`);
                    }
                }
            } catch (err) {
                logRuntime(`WARN preload registration failed: ${err?.message || err}`);
            }
        }

        // Additive CSP merging
        if (Object.keys(mergedCsp).length > 0 || frameEmbedHosts.size > 0) {
            try {
                const wr = session.defaultSession.webRequest;
                const origOnHeaders = wr.onHeadersReceived.bind(wr);
                let loggedDiscordCsp = false;
                const appendCsp = (details, headers) => {
                    if (!headers) return headers;
                    const reqUrl = String(details?.url || "");
                    if (frameEmbedHosts.size > 0) {
                        try {
                            const host = new URL(reqUrl).hostname.toLowerCase();
                            if (frameEmbedHosts.has(host)) {
                                for (const k of Object.keys(headers)) {
                                    const kl = k.toLowerCase();
                                    if (kl === "x-frame-options") {
                                        delete headers[k];
                                    } else if (kl === "content-security-policy" && Array.isArray(headers[k]) && headers[k][0]) {
                                        let p = String(headers[k][0]).replace(/frame-ancestors\s+[^;]*(;|$)/gi, "");
                                        if (/connect-src\b/i.test(p) && !p.includes("127.0.0.1")) {
                                            p = p.replace(/(connect-src\b[^;]*)/i, "$1 http://127.0.0.1:* ws://127.0.0.1:*");
                                        }
                                        headers[k] = [p];
                                    }
                                }
                                return headers;
                            }
                        } catch {}
                    }
                    const key = Object.keys(headers).find(k => k.toLowerCase() === "content-security-policy");
                    if (!key || !Array.isArray(headers[key]) || !headers[key][0]) return headers;
                    let policy = String(headers[key][0]);
                    for (const [host, directives] of Object.entries(mergedCsp)) {
                        for (const dir of directives) {
                            const re = new RegExp(`(${dir}\\b[^;]*)`, "i");
                            if (re.test(policy)) {
                                policy = policy.replace(re, match => (match.includes(host) ? match : `${match} ${host}`));
                            }
                        }
                    }
                    if (/^https:\/\/([a-z0-9-]+\.)?discord\.com\//i.test(reqUrl)) {
                        policy = policy
                            .replace(/(?:^|;\s*)report-uri\s+[^;]*/gi, "")
                            .replace(/(?:^|;\s*)report-to\s+[^;]*/gi, "")
                            .replace(/;\s*;/g, ";")
                            .replace(/^\s*;\s*|\s*;\s*$/g, "");
                    }
                    headers[key] = [policy];
                    if (!loggedDiscordCsp && /^https:\/\/([a-z0-9-]+\.)?discord\.com\/(app|channels|$)/i.test(reqUrl)) {
                        loggedDiscordCsp = true;
                        logRuntime("Extended Discord CSP headers additively.");
                    }
                    return headers;
                };
                wr.onHeadersReceived = function (filterOrListener, maybeListener) {
                    const hasFilter = typeof filterOrListener !== "function";
                    const userListener = hasFilter ? maybeListener : filterOrListener;
                    if (typeof userListener !== "function") return origOnHeaders(filterOrListener, maybeListener);
                    const wrapped = (details, cb) => {
                        userListener(details, res => {
                            try { if (res?.responseHeaders) res.responseHeaders = appendCsp(details, res.responseHeaders); } catch {}
                            cb(res);
                        });
                    };
                    return hasFilter ? origOnHeaders(filterOrListener, wrapped) : origOnHeaders(wrapped);
                };
            } catch {}
        }

        // Background self-healing check for newly staged Discord `app-*` update folders
        const repairTimer = setTimeout(() => {
            ensureDiscordShimsCurrent();
        }, 4_000);
        if (typeof repairTimer.unref === "function") repairTimer.unref();

        // Safe Mode health timer: after surviving 15s, reset crash counter
        const healthyTimer = setTimeout(() => {
            try {
                const current = loadState();
                current.safeModeCount = 0;
                current.lastCleanBootTs = Date.now();
                saveState(current);
                logRuntime("Boot confirmed healthy; safeModeCount reset to 0.");
            } catch {}
        }, SAFE_MODE_WINDOW_MS);
        if (typeof healthyTimer.unref === "function") healthyTimer.unref();
    }).catch(() => {});

    // Also clear boot timer on clean quit
    app.on("before-quit", () => {
        try {
            const current = loadState();
            if (!safeModeActive) {
                current.safeModeCount = 0;
                current.lastCleanBootTs = Date.now();
                saveState(current);
            }
        } catch {}
    });
}

function loadOptionalScreenShareCompanion() {
    if (globalThis.__SUPERCORD_HAS_MANAGED_SS__) {
        logRuntime("Skipping external ScreenShareEnhanced companion (managed version already loaded).");
        return;
    }
    try {
        const candidates = [
            path.join(SUPERCORD_DATA_DIR, "modules", "screenshare-enhanced", "chain-loader.js"),
            path.join(DATA_BASE, "ScreenShareEnhanced", "addon-dist", "chain-loader.js")
        ];
        const modPath = candidates.find(p => fs.existsSync(p));
        if (!modPath) return;
        const mod = require(modPath);
        if (typeof mod?.setupScreenShareHooks === "function") {
            mod.setupScreenShareHooks();
            logRuntime(`Loaded optional companion ScreenShareEnhanced from ${modPath}`);
        }
    } catch (err) {
        logRuntime(`WARN optional ScreenShareEnhanced companion skipped: ${err?.message || err}`);
    }
}

function applyWindowTransparencyOptions(opts, winConfig, platform = process.platform) {
    if (!opts || typeof opts !== "object") return opts;
    const cfg = normalizeWindowConfig(winConfig);
    if (!cfg.realTransparency) return opts;

    if (platform === "win32") {
        // Never use Electron's legacy `transparent: true` on Windows — it strips WS_THICKFRAME
        // and breaks Aero Snap, Snap Layouts, resizing, shadows, and maximize animations.
        opts.transparent = false;
        opts.thickFrame = true;
        opts.hasShadow = true;
        // Keep `backgroundMaterial: "acrylic"` at window creation so Electron enables
        // premultiplied alpha (`is_translucent`) on Chromium's DirectComposition swapchain
        // (without it, the window renders solid #000000 black). Right after creation,
        // win-backdrop.exe switches DWMWA_SYSTEMBACKDROP_TYPE to DWMSBT_NONE and applies
        // DwmEnableBlurBehindWindow with an empty region so real alpha transparency
        // persists even when unfocused while preserving Snap, borders, and shadows.
        opts.backgroundMaterial = "acrylic";
        opts.backgroundColor = "#00000000";
    } else if (platform === "darwin") {
        opts.transparent = false;
        opts.vibrancy = "under-window";
        opts.visualEffectState = "active";
        opts.backgroundColor = "#00000000";
    } else if (platform === "linux") {
        // On Linux (X11 compositors & Wayland/Ozone), Electron requires `transparent: true`
        // + transparent backgroundColor for real per-pixel transparency.
        opts.transparent = true;
        opts.backgroundColor = "#00000000";
    }
    return opts;
}

function resolveWinBackdropExe() {
    const candidates = [
        path.join(SUPERCORD_DIR, "manager", "win-backdrop.exe"),
        path.join(SUPERCORD_DATA_DIR, "manager", "win-backdrop.exe")
    ];
    return candidates.find(p => fs.existsSync(p)) || null;
}

function applyWin32AcrylicBackdrop(win, mode = "glass", reason = "init", onDone = null) {
    const st = (win && typeof win === "object")
        ? (win.__scBackdropState || (win.__scBackdropState = { inFlight: false, pending: null, loggedOk: false, loggedErr: false, waiters: [] }))
        : null;
    const flushWaiters = (ok) => {
        if (!st) return;
        const cbs = st.waiters.splice(0, st.waiters.length);
        for (const cb of cbs) {
            try { cb(ok); } catch {}
        }
    };
    const isWinAlive = () => Boolean(win && !(typeof win.isDestroyed === "function" && win.isDestroyed()));

    if (process.platform !== "win32" || !isWinAlive() || typeof win.getNativeWindowHandle !== "function") {
        if (typeof onDone === "function") onDone(false);
        flushWaiters(false);
        return false;
    }

    const exePath = resolveWinBackdropExe();
    if (!exePath) {
        logRuntime("WARN win-backdrop.exe not found; skipping Win32 glass backdrop.");
        if (typeof onDone === "function") onDone(false);
        flushWaiters(false);
        return false;
    }

    let hwnd = "";
    try {
        const buf = win.getNativeWindowHandle();
        if (!buf || buf.length < 4) {
            if (typeof onDone === "function") onDone(false);
            flushWaiters(false);
            return false;
        }
        hwnd = buf.length >= 8 ? buf.readBigUInt64LE(0).toString() : String(buf.readUInt32LE(0));
    } catch (err) {
        logRuntime(`WARN failed to read native HWND: ${err?.message || err}`);
        if (typeof onDone === "function") onDone(false);
        flushWaiters(false);
        return false;
    }

    if (typeof onDone === "function") st.waiters.push(onDone);
    if (st.inFlight) {
        st.pending = { mode, reason };
        return true;
    }
    st.inFlight = true;
    const shouldLogOk = !st.loggedOk || reason === "init" || reason === "ready-to-show" || reason === "pre-show";

    try {
        execFile(
            exePath,
            [hwnd, mode],
            { windowsHide: true, timeout: 5000 },
            (err, stdout, stderr) => {
                st.inFlight = false;
                let ok = false;
                if (err) {
                    if (!st.loggedErr) {
                        st.loggedErr = true;
                        logRuntime(`WARN win-backdrop.exe failed (${reason}, hwnd=${hwnd}): ${err.message} ${String(stderr || "").trim()}`);
                    }
                } else {
                    ok = true;
                    if (shouldLogOk) {
                        st.loggedOk = true;
                        logRuntime(`Win32 DWM glass backdrop applied (${reason}): ${String(stdout || "").trim()}`);
                    }
                }
                const next = st.pending;
                st.pending = null;
                if (next && isWinAlive()) {
                    applyWin32AcrylicBackdrop(win, next.mode, next.reason);
                } else {
                    flushWaiters(ok && isWinAlive());
                }
            }
        );
        return true;
    } catch (err) {
        st.inFlight = false;
        if (!st.loggedErr) {
            st.loggedErr = true;
            logRuntime(`WARN execFile win-backdrop.exe threw: ${err?.message || err}`);
        }
        flushWaiters(false);
        return false;
    }
}

function sanitizeDiscordSettingsObj(settingsObj) {
    if (!settingsObj || typeof settingsObj !== "object") return { changed: false, settings: settingsObj };
    let changed = false;
    if (settingsObj.IS_MINIMIZED === true) {
        settingsObj.IS_MINIMIZED = false;
        changed = true;
    }
    if (settingsObj.START_MINIMIZED === true) {
        settingsObj.START_MINIMIZED = false;
        changed = true;
    }
    if (settingsObj.WINDOW_BOUNDS && typeof settingsObj.WINDOW_BOUNDS === "object") {
        const b = settingsObj.WINDOW_BOUNDS;
        if (typeof b.x === "number" && b.x < -12 && b.x > -200) {
            b.x = 0;
            changed = true;
        }
        if (typeof b.y === "number" && b.y < -12 && b.y > -200) {
            b.y = 0;
            changed = true;
        }
    }
    return { changed, settings: settingsObj };
}

function sanitizeDiscordStartupSettings() {
    let wantMaximize = false;
    const execLower = `${process.execPath || ""} ${app?.getPath?.("userData") || ""}`.toLowerCase();
    const detectCurrentFlavor = () => {
        if (execLower.includes("discordptb") || execLower.includes("discord ptb")) return "discordptb";
        if (execLower.includes("discordcanary") || execLower.includes("discord canary")) return "discordcanary";
        if (execLower.includes("discorddevelopment") || execLower.includes("discord development")) return "discorddevelopment";
        if (execLower.includes("discord")) return "discord";
        return null;
    };
    const currentFlavor = detectCurrentFlavor();
    const candidates = ["discord", "discordptb", "discordcanary", "discorddevelopment"]
        .map(d => ({ flavor: d, file: path.join(CONFIG_BASE, d, "settings.json") }));
    if (process.platform === "linux") {
        candidates.push(
            { flavor: "discord", file: path.join(HOME_DIR, ".var", "app", "com.discordapp.Discord", "config", "discord", "settings.json") },
            { flavor: "discordptb", file: path.join(HOME_DIR, ".var", "app", "com.discordapp.DiscordPTB", "config", "discordptb", "settings.json") },
            { flavor: "discordcanary", file: path.join(HOME_DIR, ".var", "app", "com.discordapp.DiscordCanary", "config", "discordcanary", "settings.json") }
        );
    }
    for (const { flavor, file: p } of candidates) {
        if (!fs.existsSync(p)) continue;
        const obj = readJsonSafe(p, null);
        if (!obj) continue;
        if ((!currentFlavor || flavor === currentFlavor) && obj.IS_MAXIMIZED === true) {
            wantMaximize = true;
        }
        const { changed } = sanitizeDiscordSettingsObj(obj);
        if (changed) {
            writeJsonAtomic(p, obj);
            logRuntime(`Sanitized Discord startup settings at ${p}`);
        }
    }
    return { wantMaximize };
}

function installBrowserWindowHook(initialWinConfig, startupHints = {}) {
    try {
        if (!electron || typeof electron.BrowserWindow !== "function") return false;
        if (globalThis.__SUPERCORD_BW_HOOKED__) return true;
        globalThis.__SUPERCORD_BW_HOOKED__ = true;

        const OriginalBrowserWindow = electron.BrowserWindow;
        const isMainDiscordWindowOpts = (opts) => Boolean(
            opts &&
            typeof opts === "object" &&
            opts.webPreferences?.preload &&
            typeof opts.title === "string" &&
            /discord/i.test(opts.title) &&
            !/updater|splash|popout/i.test(opts.title) &&
            (opts.width === undefined || opts.width >= 600) &&
            (opts.height === undefined || opts.height >= 400)
        );

        class SuperCordBrowserWindow extends OriginalBrowserWindow {
            constructor(opts) {
                const isMain = isMainDiscordWindowOpts(opts);
                const rawState = readJsonSafe(STATE_PATH, null);
                const winCfg = normalizeWindowConfig(rawState?.window || initialWinConfig);
                if (isMain) {
                    applyWindowTransparencyOptions(opts, winCfg, process.platform);
                    logRuntime(`Main BrowserWindow options applied (realTransparency=${winCfg.realTransparency}, bgOpacity=${winCfg.bgOpacity}, blur=${winCfg.blurEnabled}:${winCfg.blurPx}px, clearVision=${winCfg.clearVisionStyle}, transparent=${opts.transparent}, material=${opts.backgroundMaterial || "none"})`);
                }
                super(opts);
                if (!isMain) return;

                if (!globalThis.__SUPERCORD_MAIN_WINDOW__ || globalThis.__SUPERCORD_MAIN_WINDOW__.isDestroyed?.()) {
                    globalThis.__SUPERCORD_MAIN_WINDOW__ = this;
                }
                this.on("closed", () => {
                    if (globalThis.__SUPERCORD_MAIN_WINDOW__ === this) {
                        globalThis.__SUPERCORD_MAIN_WINDOW__ = null;
                    }
                });

                const origShow = this.show.bind(this);
                const origShowInactive = typeof this.showInactive === "function" ? this.showInactive.bind(this) : origShow;
                let glassAppliedBeforeShow = false;
                let glassInFlight = false;
                const ensureGlassBeforeShow = (reason, onDone = null) => {
                    if (process.platform !== "win32" || !winCfg.realTransparency) {
                        if (typeof onDone === "function") onDone();
                        return;
                    }
                    if (glassAppliedBeforeShow && !glassInFlight) {
                        if (typeof onDone === "function") onDone();
                        return;
                    }
                    glassInFlight = true;
                    applyWin32AcrylicBackdrop(this, "glass", reason, (ok) => {
                        glassInFlight = false;
                        if (ok) glassAppliedBeforeShow = true;
                        if (typeof onDone === "function") onDone();
                    });
                };

                // Do NOT call win.setOpacity(1.0) on win32 DWM glass windows —
                // touching WS_EX_LAYERED breaks DirectComposition transparency.
                // Also NEVER call win.setBackgroundMaterial(...) after window creation —
                // tearing down DWMWA_SYSTEMBACKDROP_TYPE glitches Electron 44's Chromium swapchain.
                // On ALL platforms, when realTransparency is enabled, lock backgroundColor to
                // #00000000 (Discord's frameView.js calls setBackgroundColor("#121214") on boot)
                // and pre-paint transparent layers at dom-ready to eliminate the opaque boot flash.
                if (process.platform !== "win32") {
                    try {
                        if (typeof this.setOpacity === "function") this.setOpacity(1.0);
                    } catch {}
                }
                if (winCfg.realTransparency) {
                    if (typeof this.setBackgroundColor === "function") {
                        const origSetBg = this.setBackgroundColor.bind(this);
                        try { origSetBg("#00000000"); } catch {}
                        this.setBackgroundColor = () => {
                            try { return origSetBg("#00000000"); } catch {}
                        };
                    }

                    // Pre-paint glass transparency immediately on dom-ready so Discord never flashes
                    // opaque #1B1A1F / #121214 before renderer.js mounts #supercord-glass-overrides.
                    // Removed shortly after did-finish-load so it never conflicts with live opacity changes.
                    let bootGlassCssKey = null;
                    let bootCssCleaned = false;
                    let bootCssTimer = null;
                    const cleanupBootCss = () => {
                        bootCssCleaned = true;
                        try {
                            if (bootGlassCssKey && !this.isDestroyed()) {
                                this.webContents.removeInsertedCSS(bootGlassCssKey).catch(() => {});
                                bootGlassCssKey = null;
                            }
                        } catch {}
                    };
                    this.webContents?.once?.("dom-ready", () => {
                        try {
                            if (this.isDestroyed() || bootCssCleaned) return;
                            const initAlpha = toFiniteNumberOrNull(winCfg.bgOpacity) !== null
                                ? Math.min(1, Math.max(0, Number(winCfg.bgOpacity)))
                                : 0.38;
                            const mountBg = winCfg.perPanelOpacity ? "transparent" : `rgba(0, 0, 0, ${initAlpha})`;
                            this.webContents.insertCSS(
                                `html, body, [class*="appMount_"], [class*="app_"], [class*="bg_"], [class*="layers_"], [class*="layer_"], [class*="base_"], [class*="content_"], [class*="page_"] { background: transparent !important; background-color: transparent !important; background-image: none !important; } #app-mount { background: ${mountBg} !important; background-color: ${mountBg} !important; }`
                            ).then((k) => {
                                if (bootCssCleaned && !this.isDestroyed()) {
                                    this.webContents.removeInsertedCSS(k).catch(() => {});
                                } else {
                                    bootGlassCssKey = k;
                                }
                            }).catch(() => {});
                        } catch {}
                    });

                    this.webContents?.once?.("did-finish-load", () => {
                        bootCssTimer = setTimeout(() => {
                            bootCssTimer = null;
                            cleanupBootCss();
                        }, 400);
                        if (typeof bootCssTimer.unref === "function") bootCssTimer.unref();
                    });
                    this.on("closed", () => {
                        if (bootCssTimer) {
                            clearTimeout(bootCssTimer);
                            bootCssTimer = null;
                        }
                        cleanupBootCss();
                    });

                    if (process.platform === "win32") {
                        let backdropTimer = null;
                        const scheduleBackdrop = (reason, delayMs = 90) => {
                            if (backdropTimer) clearTimeout(backdropTimer);
                            backdropTimer = setTimeout(() => {
                                backdropTimer = null;
                                if (!this.isDestroyed()) {
                                    applyWin32AcrylicBackdrop(this, "glass", reason);
                                }
                            }, delayMs);
                            if (typeof backdropTimer.unref === "function") backdropTimer.unref();
                        };

                        this.show = (...args) => {
                            ensureGlassBeforeShow("pre-show", () => {
                                if (!this.isDestroyed()) origShow(...args);
                            });
                        };

                        this.once("ready-to-show", () => ensureGlassBeforeShow("ready-to-show"));
                        this.webContents?.once?.("did-finish-load", () => {
                            ensureGlassBeforeShow("did-finish-load");
                            scheduleBackdrop("did-finish-load", 80);
                        });
                        this.on("restore", () => scheduleBackdrop("restore", 100));
                        this.on("unmaximize", () => scheduleBackdrop("unmaximize", 100));
                        this.on("maximize", () => scheduleBackdrop("maximize", 100));
                        this.on("closed", () => {
                            if (backdropTimer) {
                                clearTimeout(backdropTimer);
                                backdropTimer = null;
                            }
                        });
                    }
                }

                // Startup guard: prevent Discord from opening minimized or stuck inactive
                // WITHOUT force-showing an empty window while the "Starting..." splash is still up.
                if (winCfg.preventStartMinimized) {
                    const guardUntil = Date.now() + 8_000;
                    const origMinimize = this.minimize.bind(this);
                    let fallbackShowTimer = null;
                    let released = false;

                    this.minimize = (...args) => {
                        if (!released && Date.now() < guardUntil) {
                            logRuntime("Blocked premature startup minimize().");
                            return;
                        }
                        return origMinimize(...args);
                    };
                    this.showInactive = (...args) => {
                        if (!released && Date.now() < guardUntil) {
                            logRuntime("Converted startup showInactive() -> show().");
                            ensureGlassBeforeShow("pre-show-inactive", () => {
                                if (!this.isDestroyed()) origShow(...args);
                            });
                            return;
                        }
                        return origShowInactive(...args);
                    };

                    const showSafely = () => {
                        try {
                            if (released || this.isDestroyed()) return;
                            ensureGlassBeforeShow("startup-fallback", () => {
                                try {
                                    if (released || this.isDestroyed()) return;
                                    if (this.isMinimized()) this.restore();
                                    if (!this.isVisible()) origShow();
                                    if (startupHints.wantMaximize && !this.isMaximized()) {
                                        this.maximize();
                                    }
                                } catch {}
                            });
                        } catch {}
                    };

                    const releaseGuard = () => {
                        if (released) return;
                        released = true;
                        if (fallbackShowTimer) {
                            clearTimeout(fallbackShowTimer);
                            fallbackShowTimer = null;
                        }
                        try {
                            if (!this.isDestroyed()) {
                                this.minimize = origMinimize;
                                this.showInactive = origShowInactive;
                            }
                        } catch {}
                    };

                    this.webContents?.once?.("did-finish-load", () => {
                        if (released || Date.now() >= guardUntil) return;
                        fallbackShowTimer = setTimeout(() => {
                            fallbackShowTimer = null;
                            showSafely();
                        }, 1500);
                        if (typeof fallbackShowTimer.unref === "function") fallbackShowTimer.unref();
                    });

                    // Restore original methods cleanly after startup window settles
                    const releaseTimer = setTimeout(releaseGuard, 8_500);
                    if (typeof releaseTimer.unref === "function") releaseTimer.unref();
                    this.once("closed", () => {
                        clearTimeout(releaseTimer);
                        releaseGuard();
                    });
                }
            }
        }

        Object.assign(SuperCordBrowserWindow, OriginalBrowserWindow);
        Object.defineProperty(SuperCordBrowserWindow, "name", { value: "BrowserWindow", configurable: true });

        const electronPath = require.resolve("electron");
        if (!require.cache[electronPath]) {
            globalThis.__SUPERCORD_BW_HOOKED__ = false;
            logRuntime("WARN installBrowserWindowHook: electron cache entry missing.");
            return false;
        }
        const descriptors = Object.getOwnPropertyDescriptors(electron);
        descriptors.BrowserWindow = {
            value: SuperCordBrowserWindow,
            enumerable: true,
            configurable: true,
            writable: true
        };
        delete require.cache[electronPath].exports;
        require.cache[electronPath].exports = Object.defineProperties({}, descriptors);
        logRuntime("BrowserWindow hook installed successfully.");
        return true;
    } catch (err) {
        logRuntime(`WARN installBrowserWindowHook failed: ${err?.message || err}`);
        return false;
    }
}

function boot() {
    const targetPatcher = resolveOriginalPatcher();
    logRuntime(`Booting SuperCord v${SUPERCORD_VERSION} (dir=${SUPERCORD_DIR}, data=${SUPERCORD_DATA_DIR}, targetPatcher=${targetPatcher || "NONE"})`, true);

    const state = loadState();
    const migrated = migrateLegacyCinemaCord(state);
    if (migrated) saveState(state);

    const winConfig = normalizeWindowConfig(state.window);
    const startupHints = winConfig.preventStartMinimized ? sanitizeDiscordStartupSettings() : { wantMaximize: false };
    installBrowserWindowHook(winConfig, startupHints);

    // Safe Mode evaluation
    const now = Date.now();
    const crashedQuickly = state.lastBootTs > 0 && state.lastCleanBootTs < state.lastBootTs && (now - state.lastBootTs) < SAFE_MODE_WINDOW_MS * 4;
    if (crashedQuickly) {
        state.safeModeCount = (state.safeModeCount || 0) + 1;
    }
    state.lastBootTs = now;
    const safeModeActive = (state.safeModeCount || 0) >= SAFE_MODE_THRESHOLD;
    saveState(state);

    if (targetPatcher) {
        setupSuperCordHooks(state, safeModeActive, targetPatcher);
        if (!safeModeActive) loadOptionalScreenShareCompanion();
        require(targetPatcher);
    } else {
        const resourcesDir = path.dirname(require.main.path);
        const asarPath = ["_app.asar", "app.asar"]
            .map(name => path.join(resourcesDir, name))
            .find(p => fs.existsSync(p)) || path.join(resourcesDir, "_app.asar");
        const discordPkg = require(path.join(asarPath, "package.json"));
        require.main.filename = path.join(asarPath, discordPkg.main);
        app.setAppPath(asarPath);
        require(require.main.filename);
    }
}

// Allow smoke-testing helpers without triggering Electron boot
if (require.main === module || !process.env.SUPERCORD_TEST_NO_BOOT) {
    boot();
}

module.exports = {
    SUPERCORD_DIR,
    SUPERCORD_DATA_DIR,
    PLUGINS_DIR,
    getDataBaseDir,
    getConfigBaseDir,
    migrateLegacyCinemaCord,
    discoverInstalledPluginEntries,
    resolveEntrypoints,
    normalizeIpcPrefix,
    mergeCspPolicies,
    buildRendererPluginWrapper,
    isUsablePatcher,
    buildInjectorAsarBuffer,
    isSuperCordShimAsar,
    ensureDiscordShimsCurrent,
    loadState,
    defaultState,
    clampOpacity,
    clampBgOpacity,
    clampBlurPx,
    normalizeWindowConfig,
    applyWindowTransparencyOptions,
    applyWin32AcrylicBackdrop,
    sanitizeDiscordSettingsObj,
    installBrowserWindowHook
};
