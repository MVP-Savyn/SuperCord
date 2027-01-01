import assert from "node:assert/strict";
import fs from "node:fs";
import Module from "node:module";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, "..");

// Isolate tests from real user SuperCord/Discord/Vencord state on Windows/macOS/Linux
const smokeHome = fs.mkdtempSync(path.join(os.tmpdir(), "supercord-smoke-home-"));
process.env.SUPERCORD_TEST_NO_BOOT = "1";
process.env.HOME = smokeHome;
process.env.USERPROFILE = smokeHome;
process.env.LOCALAPPDATA = path.join(smokeHome, "AppData", "Local");
process.env.APPDATA = path.join(smokeHome, "AppData", "Roaming");
process.env.XDG_DATA_HOME = path.join(smokeHome, ".local", "share");
process.env.XDG_CONFIG_HOME = path.join(smokeHome, ".config");
process.on("exit", () => {
    try { fs.rmSync(smokeHome, { recursive: true, force: true }); } catch {}
});

const manager = require(path.join(root, "manager", "main.cjs"));
const zip = require(path.join(root, "manager", "zip.cjs"));

function buildTestZip(files) {
    // files: [{ name, data, method = 8, corruptCrc = false, extAttrs = 0 }]
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const f of files) {
        const nameBuf = Buffer.from(f.name, "utf8");
        const plain = Buffer.isBuffer(f.data) ? f.data : Buffer.from(f.data || "");
        const method = f.method ?? 8;
        const comp = method === 0 ? plain : zlib.deflateRawSync(plain);
        const crc = f.corruptCrc ? ((zip.crc32(plain) ^ 0xffffffff) >>> 0) : zip.crc32(plain);

        const lh = Buffer.alloc(30);
        lh.writeUInt32LE(0x04034b50, 0);
        lh.writeUInt16LE(20, 4);
        lh.writeUInt16LE(0x0800, 6); // UTF-8
        lh.writeUInt16LE(method, 8);
        lh.writeUInt32LE(crc, 14);
        lh.writeUInt32LE(comp.length, 18);
        lh.writeUInt32LE(plain.length, 22);
        lh.writeUInt16LE(nameBuf.length, 26);
        lh.writeUInt16LE(0, 28);
        localParts.push(lh, nameBuf, comp);

        const ch = Buffer.alloc(46);
        ch.writeUInt32LE(0x02014b50, 0);
        ch.writeUInt16LE(0x0314, 4); // Unix
        ch.writeUInt16LE(20, 6);
        ch.writeUInt16LE(0x0800, 8);
        ch.writeUInt16LE(method, 10);
        ch.writeUInt32LE(crc, 16);
        ch.writeUInt32LE(comp.length, 20);
        ch.writeUInt32LE(plain.length, 24);
        ch.writeUInt16LE(nameBuf.length, 28);
        ch.writeUInt32LE(f.extAttrs || 0, 38);
        ch.writeUInt32LE(offset, 42);
        centralParts.push(ch, nameBuf);

        offset += lh.length + nameBuf.length + comp.length;
    }

    const cdBuf = Buffer.concat(centralParts);
    const eocd = Buffer.alloc(22);
    eocd.writeUInt32LE(0x06054b50, 0);
    eocd.writeUInt16LE(files.length, 8);
    eocd.writeUInt16LE(files.length, 10);
    eocd.writeUInt32LE(cdBuf.length, 12);
    eocd.writeUInt32LE(offset, 16);

    return Buffer.concat([...localParts, cdBuf, eocd]);
}

// 1. Semver / tag / security helpers
assert.equal(manager.normalizeVersion("v0.4.1"), "0.4.1");
assert.equal(manager.compareSemver("0.4.1", "0.4.0"), 1);
assert.equal(manager.compareSemver("0.4.0", "0.4.0"), 0);
assert.equal(manager.compareSemver("0.3.9", "0.4.0"), -1);
assert.equal(
    manager.parseTagFromLocation("https://github.com/MVP-Savyn/CinemaCord/releases/tag/v0.4.1"),
    "v0.4.1"
);
assert.equal(manager.parseTagFromLocation("https://github.com/MVP-Savyn/CinemaCord/releases"), null);

assert.equal(manager.sanitizePluginId("CinemaCord"), "CinemaCord");
assert.equal(manager.sanitizePluginId("ScreenShare-Enhanced"), "ScreenShare-Enhanced");
assert.equal(manager.sanitizePluginId("../evil"), null);
assert.equal(manager.sanitizePluginId("a/b"), null);
assert.equal(manager.assertHttpsUrl("https://github.com/MVP-Savyn/CinemaCord"), "https://github.com/MVP-Savyn/CinemaCord");
assert.throws(() => manager.assertHttpsUrl("http://github.com/foo"));
assert.throws(() => manager.assertHttpsUrl("file:///etc/passwd"));

// 2. Asset candidates (strict platform/arch priority, universal/addon fallback, blacklist, no wrong-OS)
const ssCandidatesWin = manager.buildPlatformAssetCandidates("ScreenShare-Enhanced", "v1.1.0", "MVP-Savyn/ScreenShare-Enhanced", "win32", "x64");
const ssNamesWin = ssCandidatesWin.map(c => c.name);
assert.deepEqual(ssNamesWin, [
    "ScreenShare-Enhanced-win-x64.zip",
    "ScreenShareEnhanced-win-x64.zip",
    "ScreenShare-Enhanced-universal.zip",
    "ScreenShareEnhanced-universal.zip",
    "ScreenShare-Enhanced-Addon.zip",
    "ScreenShareEnhanced-Addon.zip"
]);

const ssCandidatesMacArm = manager.buildPlatformAssetCandidates("ScreenShare-Enhanced", "v1.1.0", "MVP-Savyn/ScreenShare-Enhanced", "darwin", "arm64");
assert.equal(ssCandidatesMacArm[0].name, "ScreenShare-Enhanced-macos-universal.zip");
assert.ok(ssCandidatesMacArm.map(c => c.name).indexOf("ScreenShareEnhanced-macos-arm64.zip") < ssCandidatesMacArm.map(c => c.name).indexOf("ScreenShareEnhanced-macos-x64.zip"));

// Platform zip beats -universal.zip and -Addon.zip
assert.equal(
    manager.selectBestAssetFromApi([
        { name: "DiscordP2P-Addon.zip", browser_download_url: "https://example.com/addon.zip" },
        { name: "DiscordP2P-universal.zip", browser_download_url: "https://example.com/univ.zip" },
        { name: "DiscordP2P-win-x64.zip", browser_download_url: "https://example.com/win.zip" },
        { name: "DiscordP2P-Vencord-Bundle.zip", browser_download_url: "https://example.com/bundle.zip" }
    ], "win32", "x64")?.name,
    "DiscordP2P-win-x64.zip"
);

// Universal zip beats -Addon.zip when platform zip is absent
assert.equal(
    manager.selectBestAssetFromApi([
        { name: "MyPlugin-Addon.zip", browser_download_url: "https://example.com/addon.zip" },
        { name: "MyPlugin-universal.zip", browser_download_url: "https://example.com/univ.zip" }
    ], "win32", "x64")?.name,
    "MyPlugin-universal.zip"
);

// -Addon.zip works as pure-JS fallback when no platform or universal zip exists
assert.equal(
    manager.selectBestAssetFromApi([
        { name: "CinemaCord-Vencord-Bundle.zip", browser_download_url: "https://example.com/bundle.zip" },
        { name: "CinemaCord-Addon.zip", browser_download_url: "https://example.com/addon.zip" }
    ], "linux", "x64")?.name,
    "CinemaCord-Addon.zip"
);

// Legacy platform aliases still work via API selection
assert.equal(
    manager.selectBestAssetFromApi([
        { name: "LegacyPlugin-linux-amd64.zip", browser_download_url: "https://example.com/linux.zip" },
        { name: "LegacyPlugin-Addon.zip", browser_download_url: "https://example.com/addon.zip" }
    ], "linux", "x64")?.name,
    "LegacyPlugin-linux-amd64.zip"
);

// macOS preference order: universal > arm64 > x64 (Rosetta on arm64)
assert.equal(
    manager.selectBestAssetFromApi([
        { name: "Foo-macos-x64.zip", browser_download_url: "https://example.com/x64.zip" },
        { name: "Foo-macos-arm64.zip", browser_download_url: "https://example.com/arm64.zip" },
        { name: "Foo-macos-universal.zip", browser_download_url: "https://example.com/univ.zip" }
    ], "darwin", "arm64")?.name,
    "Foo-macos-universal.zip"
);
assert.equal(
    manager.selectBestAssetFromApi([
        { name: "Foo-macos-x64.zip", browser_download_url: "https://example.com/x64.zip" },
        { name: "Foo-macos-arm64.zip", browser_download_url: "https://example.com/arm64.zip" }
    ], "darwin", "arm64")?.name,
    "Foo-macos-arm64.zip"
);

// Blacklisted installers/bundles/standalone and non-zips return null
assert.equal(
    manager.selectBestAssetFromApi([
        { name: "Foo-Bundle.zip", browser_download_url: "https://example.com/1.zip" },
        { name: "Foo-Installer.zip", browser_download_url: "https://example.com/2.zip" },
        { name: "Foo-Standalone.zip", browser_download_url: "https://example.com/3.zip" },
        { name: "Foo-Vencord-Bundle-win-x64.zip", browser_download_url: "https://example.com/4.zip" },
        { name: "Foo-Installer.exe", browser_download_url: "https://example.com/5.exe" },
        { name: "Foo-linux-x64.tar.gz", browser_download_url: "https://example.com/6.tar.gz" },
        { name: "Foo-mac.dmg", browser_download_url: "https://example.com/7.dmg" }
    ], "win32", "x64"),
    null
);

// Never fall back to another OS/arch zip
assert.equal(
    manager.selectBestAssetFromApi([
        { name: "Foo-linux-x64.zip", browser_download_url: "https://example.com/linux.zip" },
        { name: "Foo-macos-universal.zip", browser_download_url: "https://example.com/mac.zip" },
        { name: "Foo-linux-universal.zip", browser_download_url: "https://example.com/linux-u.zip" }
    ], "win32", "x64"),
    null
);
assert.equal(
    manager.selectBestAssetFromApi([
        { name: "Foo-win-arm64.zip", browser_download_url: "https://example.com/arm.zip" }
    ], "win32", "x64"),
    null
);

// 2b. Manifest validation, path traversal guards, and version pruning
{
    const mvTmp = fs.mkdtempSync(path.join(os.tmpdir(), "supercord-mv-"));
    try {
        fs.writeFileSync(path.join(mvTmp, "addon-native.cjs"), "module.exports = {};");
        fs.writeFileSync(path.join(mvTmp, "addon-renderer.js"), "console.log(1);");

        assert.equal(manager.validateManifestForInstall(mvTmp, {
            id: "Demo",
            platforms: ["windows-x64", "linux-amd64"],
            bin: "bin",
            entrypoints: { native: "addon-native.cjs", renderer: "addon-renderer.js", css: null }
        }, "win32", "x64").ok, true);

        assert.equal(manager.validateManifestForInstall(mvTmp, {
            id: "Demo",
            platforms: ["linux-x64"]
        }, "win32", "x64").ok, false);

        assert.equal(manager.validateManifestForInstall(mvTmp, {
            id: "Demo",
            platform: "darwin",
            arch: "amd64"
        }, "darwin", "arm64").ok, true); // Rosetta allowed on macOS arm64

        assert.equal(manager.validateManifestForInstall(mvTmp, {
            id: "Demo",
            platform: "linux",
            arch: "x64"
        }, "linux", "arm64").ok, false);

        assert.equal(manager.validateManifestForInstall(mvTmp, {
            id: "Demo",
            bin: "../../Windows/System32"
        }, "win32", "x64").ok, false);

        assert.equal(manager.validateManifestForInstall(mvTmp, {
            id: "Demo",
            sidecarBinary: "../outside.exe"
        }, "win32", "x64").ok, false);

        assert.equal(manager.validateManifestForInstall(mvTmp, {
            id: "Demo",
            entrypoints: { native: "../evil.cjs" }
        }, "win32", "x64").ok, false);

        assert.equal(manager.validateManifestForInstall(mvTmp, {
            id: "Demo",
            entrypoints: { native: "missing.cjs" }
        }, "win32", "x64").ok, false);

        // Version pruning keeps activeVersion, previousVersion, and unrelated staging dirs
        const pRoot = path.join(mvTmp, "PluginA");
        for (const d of ["0.1.0", "0.2.0", "0.3.0", "0.4.0", "0.4.0.staging-99999"]) {
            fs.mkdirSync(path.join(pRoot, d), { recursive: true });
        }
        const pruned = manager.pruneOldPluginVersions(pRoot, ["0.4.0", "0.3.0"]);
        assert.equal(pruned, 2);
        assert.equal(fs.existsSync(path.join(pRoot, "0.4.0")), true);
        assert.equal(fs.existsSync(path.join(pRoot, "0.3.0")), true);
        assert.equal(fs.existsSync(path.join(pRoot, "0.4.0.staging-99999")), true);
        assert.equal(fs.existsSync(path.join(pRoot, "0.2.0")), false);
        assert.equal(fs.existsSync(path.join(pRoot, "0.1.0")), false);

        // stopSidecarProcesses safely skips traversal bin paths
        const badBinDir = path.join(mvTmp, "BadBin");
        fs.mkdirSync(badBinDir, { recursive: true });
        fs.writeFileSync(path.join(badBinDir, "manifest.json"), JSON.stringify({ id: "BadBin", bin: "../../" }));
        const warnings = [];
        const stopRes = manager.stopSidecarProcesses(badBinDir, (m) => warnings.push(m));
        assert.equal(stopRes.stopped, 0);
        assert.ok(warnings.some(w => w.includes("unsafe manifest.bin")));

        // Verify hardcoded taskkill /IM DiscordP2P-Standalone.exe is removed
        const mainSource = fs.readFileSync(path.join(root, "manager", "main.cjs"), "utf8");
        assert.equal(mainSource.includes("DiscordP2P-Standalone.exe"), false);
        assert.equal(mainSource.includes("SHA256SUMS"), false);
        assert.equal(mainSource.includes('pluginItem.id === "CinemaCord"'), false);
    } finally {
        fs.rmSync(mvTmp, { recursive: true, force: true });
    }
}

// 3. Anti-Zip-Slip tests
assert.throws(() => zip.sanitizeZipEntryPath("../evil.txt"));
assert.throws(() => zip.sanitizeZipEntryPath("sub/../../escape.txt"));
assert.throws(() => zip.sanitizeZipEntryPath("..\\evil.txt"));
assert.throws(() => zip.sanitizeZipEntryPath("/etc/passwd"));
assert.throws(() => zip.sanitizeZipEntryPath("C:\\Windows\\evil.dll"));
assert.throws(() => zip.sanitizeZipEntryPath("foo\0bar.txt"));
assert.deepEqual(zip.sanitizeZipEntryPath("addon-dist/addon-renderer.js"), { isDir: false, relPath: "addon-dist/addon-renderer.js" });

// 4. Real ZIP integrity + extraction tests
const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), "supercord-test-"));
try {
    // 4a. Valid nested ZIP (deflated + stored)
    const validZipPath = path.join(tmpBase, "valid.zip");
    fs.writeFileSync(validZipPath, buildTestZip([
        { name: "CinemaCord-Addon/addon-native.cjs", data: "module.exports = { ping: () => 'pong' };", method: 8 },
        { name: "CinemaCord-Addon/addon-renderer.js", data: "console.log('hi');", method: 0 }
    ]));
    const extractDir = path.join(tmpBase, "extracted");
    const info = zip.extractZipSafe(validZipPath, extractDir);
    assert.equal(info.extractedFiles, 2);

    const pluginRoot = manager.findPluginRootDir(extractDir);
    assert.ok(pluginRoot.endsWith("CinemaCord-Addon"));
    const manifest = manager.synthesizeManifestIfNeeded(
        pluginRoot,
        { id: "CinemaCord", name: "CinemaCord", fullName: "MVP-Savyn/CinemaCord", description: "Test" },
        "0.4.1"
    );
    assert.equal(manifest.entrypoints.native, "addon-native.cjs");
    assert.equal(manifest.entrypoints.renderer, "addon-renderer.js");
    assert.equal(manifest.version, "0.4.1");

    // 4b. Corrupt CRC-32 must be rejected
    const badCrcPath = path.join(tmpBase, "bad-crc.zip");
    fs.writeFileSync(badCrcPath, buildTestZip([
        { name: "addon-native.cjs", data: "module.exports = {};", corruptCrc: true }
    ]));
    assert.throws(() => zip.extractZipSafe(badCrcPath, path.join(tmpBase, "bad-crc-out")), /CRC-32 mismatch/);

    // 4c. Zip Slip entry inside real archive must be rejected
    const slipPath = path.join(tmpBase, "slip.zip");
    fs.writeFileSync(slipPath, buildTestZip([
        { name: "../escaped.txt", data: "pwned" }
    ]));
    assert.throws(() => zip.extractZipSafe(slipPath, path.join(tmpBase, "slip-out")), /Zip Slip blocked/);

    // 4d. Unix symlink entry must be rejected
    const symPath = path.join(tmpBase, "sym.zip");
    fs.writeFileSync(symPath, buildTestZip([
        { name: "evil-link", data: "/etc/passwd", extAttrs: (0o120777 << 16) >>> 0 }
    ]));
    assert.throws(() => zip.extractZipSafe(symPath, path.join(tmpBase, "sym-out")), /symlink entry/);

    // 4e. Async streaming extractor parity checks
    const asyncOut = path.join(tmpBase, "extracted-async");
    const asyncZipPath = path.join(tmpBase, "valid-async.zip");
    fs.writeFileSync(asyncZipPath, buildTestZip([
        { name: "MyPlugin/addon-native.cjs", data: "module.exports = { ok: true };", method: 8 },
        { name: "MyPlugin/empty.txt", data: "", method: 0 },
        { name: "MyPlugin/stored.txt", data: "hello streaming zip", method: 0 }
    ]));
    const asyncInfo = await zip.extractZipSafeAsync(asyncZipPath, asyncOut);
    assert.equal(asyncInfo.extractedFiles, 3);
    assert.equal(fs.readFileSync(path.join(asyncOut, "MyPlugin", "empty.txt"), "utf8"), "");
    assert.equal(fs.readFileSync(path.join(asyncOut, "MyPlugin", "stored.txt"), "utf8"), "hello streaming zip");
    await assert.rejects(() => zip.extractZipSafeAsync(badCrcPath, path.join(tmpBase, "bad-crc-async")), /CRC-32 mismatch/);
    await assert.rejects(() => zip.extractZipSafeAsync(slipPath, path.join(tmpBase, "slip-async")), /Zip Slip blocked/);
    await assert.rejects(() => zip.extractZipSafeAsync(symPath, path.join(tmpBase, "sym-async")), /symlink entry/);

    // 5. Uninstall helper test
    const pluginsDir = path.join(tmpBase, "plugins");
    const statePath = path.join(tmpBase, "state.json");
    const fakePluginDir = path.join(pluginsDir, "FakePlugin", "1.0.0");
    fs.mkdirSync(fakePluginDir, { recursive: true });
    fs.writeFileSync(path.join(fakePluginDir, "manifest.json"), "{}");
    fs.writeFileSync(statePath, JSON.stringify({ plugins: { FakePlugin: { activeVersion: "1.0.0", enabled: true } } }));

    const unres = manager.uninstallPlugin({ pluginId: "FakePlugin", pluginsDir, statePath });
    assert.equal(unres.ok, true);
    assert.equal(fs.existsSync(path.join(pluginsDir, "FakePlugin")), false);
    const afterState = JSON.parse(fs.readFileSync(statePath, "utf8"));
    assert.equal(afterState.plugins.FakePlugin, undefined);
    assert.throws(() => manager.uninstallPlugin({ pluginId: "../outside", pluginsDir, statePath }));
} finally {
    fs.rmSync(tmpBase, { recursive: true, force: true });
}

// 6. Test supercord-loader.js helpers without Electron boot
const origLoad = Module._load;
Module._load = function (request) {
    if (request === "electron") {
        return {
            app: { whenReady: () => Promise.resolve(), on: () => {}, setAppPath: () => {} },
            ipcMain: { on: () => {}, addListener: () => {}, handle: () => {}, removeHandler: () => {} },
            session: { defaultSession: { webRequest: { onHeadersReceived: () => {} } } },
            BrowserWindow: class MockBaseBW {
                constructor(opts) { this.opts = opts; }
                on() {}
                once() {}
                isDestroyed() { return false; }
                isMinimized() { return false; }
                isMaximized() { return false; }
                isVisible() { return true; }
                minimize() {}
                show() {}
                showInactive() {}
                restore() {}
                maximize() {}
                setOpacity() {}
                setBackgroundMaterial() {}
            }
        };
    }
    return origLoad.apply(this, arguments);
};
process.env.SUPERCORD_TEST_NO_BOOT = "1";
const loader = require(path.join(root, "supercord-loader.js"));

const csp = {};
loader.mergeCspPolicies(csp, { "https://a.example": ["frame-src", "child-src"] });
loader.mergeCspPolicies(csp, { "https://a.example": ["child-src", "connect-src"], "https://b.example": ["media-src"] });
loader.mergeCspPolicies(csp, { "connect-src": ["http://127.0.0.1:*"] });
assert.deepEqual(csp["https://a.example"], ["frame-src", "child-src", "connect-src"]);
assert.deepEqual(csp["https://b.example"], ["media-src"]);
assert.deepEqual(csp["http://127.0.0.1:*"], ["connect-src"]);

assert.equal(loader.normalizeIpcPrefix("VencordPluginNative_ScreenShareEnhanced_", "ScreenShare-Enhanced"), "ScreenShareEnhanced");
assert.equal(loader.normalizeIpcPrefix("CinemaCord", "CinemaCord"), "CinemaCord");

const epTmp = fs.mkdtempSync(path.join(os.tmpdir(), "supercord-ep-"));
try {
    fs.writeFileSync(path.join(epTmp, "addon-native.cjs"), "module.exports = {};");
    fs.writeFileSync(path.join(epTmp, "addon-renderer.js"), "console.log(1);");
    const ep = loader.resolveEntrypoints(epTmp, { id: "ScreenShareEnhanced" });
    assert.equal(ep.native, "addon-native.cjs");
    assert.equal(ep.renderer, "addon-renderer.js");
    assert.equal(ep.css, null);
} finally {
    fs.rmSync(epTmp, { recursive: true, force: true });
}

const wrapped = loader.buildRendererPluginWrapper(
    { id: "CinemaCord", manifest: { version: "0.4.0" }, state: { activeVersion: "0.4.0" } },
    "console.log('ok');"
);
assert.ok(wrapped.includes("Skipping duplicate plugin id:"));
assert.ok(wrapped.includes("catch (err)"));

assert.ok(fs.statSync(path.join(root, "manager", "renderer.js")).size > 1000);
assert.ok(fs.statSync(path.join(root, "manager", "renderer.css")).size > 500);
assert.ok(fs.statSync(path.join(root, "manager", "preload.js")).size > 200);
assert.ok(fs.statSync(path.join(root, "manager", "zip.cjs")).size > 1000);

// 7. Section 5 shielding tests (legacy stub rejection + ASAR shim integrity)
const stubDir = fs.mkdtempSync(path.join(os.tmpdir(), "supercord-shield-"));
try {
    const fakeVencordDist = path.join(stubDir, "Vencord", "dist");
    fs.mkdirSync(fakeVencordDist, { recursive: true });
    const legacyStub = path.join(fakeVencordDist, "patcher.js");
    fs.writeFileSync(legacyStub, "function migrateLegacyToAsar() { throw new Error('legacy'); }");
    assert.equal(loader.isUsablePatcher(legacyStub), false, "Must reject migrateLegacyToAsar stub");

    const goodPatcher = path.join(fakeVencordDist, "desktop", "patcher.js");
    fs.mkdirSync(path.dirname(goodPatcher), { recursive: true });
    fs.writeFileSync(goodPatcher, "console.log('real vencord');");
    assert.equal(loader.isUsablePatcher(goodPatcher), true, "Must accept real patcher");

    const oldCcLoader = path.join(stubDir, "CinemaCord", "addon-dist", "chain-loader.js");
    fs.mkdirSync(path.dirname(oldCcLoader), { recursive: true });
    fs.writeFileSync(oldCcLoader, "// old cinemacord chain loader");
    assert.equal(loader.isUsablePatcher(oldCcLoader), false, "Must reject old CinemaCord chain-loader");

    const asarBuf = loader.buildInjectorAsarBuffer("C:\\Users\\Test\\AppData\\Local\\SuperCord\\supercord-loader.js");
    assert.equal(asarBuf.readUInt32LE(0), 4, "ASAR pickle size prefix must be 4");
    const jsonSize = asarBuf.readUInt32LE(12);
    const hdr = JSON.parse(asarBuf.subarray(16, 16 + jsonSize).toString("utf8"));
    assert.ok(hdr.files["package.json"] && hdr.files["index.js"], "ASAR header must list package.json and index.js");

    const testAsarPath = path.join(stubDir, "app.asar");
    fs.writeFileSync(testAsarPath, asarBuf);
    assert.equal(loader.isSuperCordShimAsar(testAsarPath), true, "Must detect SuperCord shim ASAR");
} finally {
    fs.rmSync(stubDir, { recursive: true, force: true });
}

// 8. External plugin auto-detection & GitHub Pages URL tests
assert.equal(manager.normalizePluginKey("ScreenShare-Enhanced"), "screenshareenhanced");
assert.equal(manager.normalizePluginKey("ScreenShare Enhanced"), "screenshareenhanced");
assert.equal(
    manager.resolvePagesUrl({ name: "CinemaCord", homepage: "https://mvp-savyn.github.io/CinemaCord/", has_pages: true }, "MVP-Savyn"),
    "https://mvp-savyn.github.io/CinemaCord/"
);
assert.equal(
    manager.resolvePagesUrl({ name: "ScreenShare-Enhanced", homepage: "", has_pages: true }, "MVP-Savyn"),
    "https://mvp-savyn.github.io/ScreenShare-Enhanced/"
);

const extBase = fs.mkdtempSync(path.join(os.tmpdir(), "supercord-ext-"));
try {
    const fakeDataDir = path.join(extBase, "SuperCord");
    fs.mkdirSync(path.join(extBase, "DiscordP2P", "bundles", "addon-dist"), { recursive: true });
    fs.writeFileSync(path.join(extBase, "DiscordP2P", "bundles", "addon-dist", "chain-loader.js"), "// p2p");
    fs.mkdirSync(path.join(extBase, "ScreenShareEnhanced", "addon-dist"), { recursive: true });
    fs.writeFileSync(path.join(extBase, "ScreenShareEnhanced", "addon-dist", "chain-loader.js"), "// ss");
    fs.writeFileSync(path.join(extBase, "ScreenShareEnhanced", "addon-dist", "manifest.json"), JSON.stringify({
        id: "ScreenShareEnhanced",
        name: "ScreenShare Enhanced",
        version: "0.1.0"
    }));

    const externals = manager.detectExternalPlugins(fakeDataDir);
    assert.equal(externals.length, 2);

    const extMerged = manager.mergeStateWithCatalog(
        { safeModeCount: 0, plugins: {} },
        {
            updatedAt: 1,
            fromCache: true,
            items: [
                { id: "DiscordP2P", name: "DiscordP2P", fullName: "MVP-Savyn/DiscordP2P", latestVersion: "2.7.0", url: "https://github.com/MVP-Savyn/DiscordP2P" },
                { id: "ScreenShare-Enhanced", name: "ScreenShare-Enhanced", fullName: "MVP-Savyn/ScreenShare-Enhanced", latestVersion: "1.1.0", url: "https://github.com/MVP-Savyn/ScreenShare-Enhanced" }
            ]
        },
        false,
        "0.1.0",
        [],
        false,
        externals
    );
    assert.equal(extMerged.installedCount, 2, "Both DiscordP2P and ScreenShare-Enhanced must be detected as installed");
    assert.equal(extMerged.plugins[0].installed, true);
    assert.equal(extMerged.plugins[0].pagesUrl, "https://mvp-savyn.github.io/DiscordP2P/");
    assert.equal(extMerged.plugins[1].installed, true);
    assert.equal(extMerged.plugins[1].installedVersion, "0.1.0");
    assert.equal(extMerged.plugins[1].hasUpdate, true);
    assert.equal(extMerged.plugins[1].pagesUrl, "https://mvp-savyn.github.io/ScreenShare-Enhanced/");
} finally {
    fs.rmSync(extBase, { recursive: true, force: true });
}

// 9. Window transparency & startup guard tests
assert.equal(loader.clampOpacity(0.1), 0.35);
assert.equal(loader.clampOpacity(1.5), 1);
assert.equal(loader.clampOpacity("0.88"), 0.88);
assert.equal(loader.clampBgOpacity(-0.2), 0);
assert.equal(loader.clampBgOpacity(1.4), 1);
assert.equal(loader.clampBgOpacity("0.42"), 0.42);
assert.equal(loader.clampBlurPx(-5), 0);
assert.equal(loader.clampBlurPx(99), 40);
assert.equal(loader.clampBlurPx("18.6"), 19);

// Legacy mode migration -> new schema
assert.deepEqual(loader.normalizeWindowConfig({ mode: "ACRYLIC", opacity: 0.8 }), {
    realTransparency: true,
    bgOpacity: 0.38,
    perPanelOpacity: false,
    blurEnabled: true,
    blurPx: 14,
    clearVisionStyle: false,
    preventStartMinimized: true,
    homeIconEnabled: false,
    homeIconStyle: "water",
    homeIconAnimate: false
});
assert.deepEqual(loader.normalizeWindowConfig({ mode: "bogus", preventStartMinimized: false }), {
    realTransparency: false,
    bgOpacity: 0.38,
    perPanelOpacity: false,
    blurEnabled: false,
    blurPx: 14,
    clearVisionStyle: false,
    preventStartMinimized: false,
    homeIconEnabled: false,
    homeIconStyle: "water",
    homeIconAnimate: false
});
assert.deepEqual(loader.normalizeWindowConfig({ realTransparency: true, bgOpacity: 0.25, perPanelOpacity: true, blurEnabled: true, blurPx: 22, clearVisionStyle: true, homeIconEnabled: true, homeIconStyle: "darkmagic", homeIconAnimate: true }), {
    realTransparency: true,
    bgOpacity: 0.25,
    perPanelOpacity: true,
    blurEnabled: true,
    blurPx: 22,
    clearVisionStyle: true,
    preventStartMinimized: true,
    homeIconEnabled: true,
    homeIconStyle: "darkmagic",
    homeIconAnimate: true
});
assert.equal(loader.normalizeWindowConfig({ homeIconStyle: "invalid" }).homeIconStyle, "water");

const winOptsAcrylic = { transparent: true, backgroundColor: "#121214" };
loader.applyWindowTransparencyOptions(winOptsAcrylic, { realTransparency: true, blurEnabled: true, bgOpacity: 0.35 }, "win32");
assert.equal(winOptsAcrylic.transparent, false, "Must disable broken legacy transparent:true");
assert.equal(winOptsAcrylic.backgroundMaterial, "acrylic", "Must set backgroundMaterial at creation so Chromium enables DirectComposition alpha");
assert.equal(winOptsAcrylic.backgroundColor, "#00000000");
assert.equal(winOptsAcrylic.thickFrame, true);
assert.equal(winOptsAcrylic.hasShadow, true);

const winOptsNoBlur = { transparent: true, backgroundMaterial: "acrylic" };
loader.applyWindowTransparencyOptions(winOptsNoBlur, { realTransparency: true, blurEnabled: false, bgOpacity: 0.35 }, "win32");
assert.equal(winOptsNoBlur.transparent, false);
assert.equal(winOptsNoBlur.backgroundMaterial, "acrylic", "Must keep backgroundMaterial at creation so Chromium enables alpha");

const winOptsMac = { transparent: true };
loader.applyWindowTransparencyOptions(winOptsMac, { realTransparency: true, blurEnabled: true }, "darwin");
assert.equal(winOptsMac.transparent, false);
assert.equal(winOptsMac.vibrancy, "under-window");
assert.equal(winOptsMac.visualEffectState, "active");

const winOptsOff = { transparent: true };
loader.applyWindowTransparencyOptions(winOptsOff, { realTransparency: false }, "win32");
assert.equal(winOptsOff.transparent, true, "Off mode must leave window options untouched");

const dsFix = loader.sanitizeDiscordSettingsObj({
    IS_MINIMIZED: true,
    START_MINIMIZED: true,
    IS_MAXIMIZED: true,
    WINDOW_BOUNDS: { x: -21, y: 35, width: 1920, height: 1050 }
});
assert.equal(dsFix.changed, true);
assert.equal(dsFix.settings.IS_MINIMIZED, false);
assert.equal(dsFix.settings.START_MINIMIZED, false);
assert.equal(dsFix.settings.WINDOW_BOUNDS.x, 0);
assert.equal(dsFix.settings.WINDOW_BOUNDS.y, 35);

const vcTmp = fs.mkdtempSync(path.join(os.tmpdir(), "supercord-vc-"));
try {
    const vcSettingsPath = path.join(vcTmp, "Vencord", "settings", "settings.json");
    fs.mkdirSync(path.dirname(vcSettingsPath), { recursive: true });
    fs.writeFileSync(vcSettingsPath, JSON.stringify({ transparent: true, windowsMaterial: "acrylic", themeLinks: [] }));
    const changed = manager.disableVencordNativeTransparency(vcTmp);
    assert.equal(changed, true);
    const updated = JSON.parse(fs.readFileSync(vcSettingsPath, "utf8"));
    assert.equal(updated.transparent, false);
    assert.equal(updated.windowsMaterial, "none");
} finally {
    fs.rmSync(vcTmp, { recursive: true, force: true });
}

// Test installBrowserWindowHook handles getter-only require.cache[electron].exports
{
    const origResolve = Module._resolveFilename;
    const fakeElectronKey = "__fake_electron_module__";
    Module._resolveFilename = function (request) {
        if (request === "electron") return fakeElectronKey;
        return origResolve.apply(this, arguments);
    };
    const prevEntry = require.cache[fakeElectronKey];
    class FakeBW {
        constructor(opts) { this.opts = opts; }
        on() {}
        once() {}
        isDestroyed() { return false; }
        isMinimized() { return false; }
        isMaximized() { return false; }
        isVisible() { return true; }
        minimize() {}
        show() {}
        showInactive() {}
        restore() {}
        maximize() {}
        setOpacity() {}
        setBackgroundMaterial() {}
    }
    const fakeElectron = { BrowserWindow: FakeBW };
    const getterEntry = {};
    Object.defineProperty(getterEntry, "exports", {
        configurable: true,
        enumerable: true,
        get() { return fakeElectron; }
    });
    require.cache[fakeElectronKey] = getterEntry;
    delete globalThis.__SUPERCORD_BW_HOOKED__;
    try {
        const hooked = loader.installBrowserWindowHook({ mode: "acrylic", opacity: 0.92, preventStartMinimized: true }, {});
        assert.equal(hooked, true, "installBrowserWindowHook must succeed even when cache.exports is getter-only");
        assert.notEqual(require.cache[fakeElectronKey].exports.BrowserWindow, FakeBW, "BrowserWindow must be wrapped");
        const testWin = new (require.cache[fakeElectronKey].exports.BrowserWindow)({
            title: "Discord",
            transparent: true,
            webPreferences: { preload: "preload.js" }
        });
        assert.equal(testWin.opts.transparent, false, "Wrapped BrowserWindow must force transparent=false");
        assert.equal(testWin.opts.backgroundMaterial, "acrylic", "Wrapped BrowserWindow must enable DirectComposition alpha at creation before win-backdrop.exe runs");
        assert.equal(testWin.opts.backgroundColor, "#00000000");
    } finally {
        delete globalThis.__SUPERCORD_BW_HOOKED__;
        Module._resolveFilename = origResolve;
        if (prevEntry) require.cache[fakeElectronKey] = prevEntry;
        else delete require.cache[fakeElectronKey];
    }
}

// 10. Static regression guards for transparency & focus stability
{
    const loaderSrc = fs.readFileSync(path.join(root, "supercord-loader.js"), "utf8");
    const mainSrc = fs.readFileSync(path.join(root, "manager", "main.cjs"), "utf8");
    const cssSrc = fs.readFileSync(path.join(root, "manager", "renderer.css"), "utf8");
    const renSrc = fs.readFileSync(path.join(root, "manager", "renderer.js"), "utf8");

    assert.equal(loaderSrc.includes("reapplyMaterial"), false, "Must not re-apply Electron DWM material after window creation");
    assert.equal(loaderSrc.includes("this.setBackgroundMaterial("), false, "Must never call setBackgroundMaterial after window creation");
    assert.ok(loaderSrc.includes("win-backdrop.exe"), "Must wire Win32 WCA win-backdrop.exe helper");
    assert.ok(loaderSrc.includes("applyWin32AcrylicBackdrop"), "Must define and call applyWin32AcrylicBackdrop");
    assert.ok(fs.statSync(path.join(root, "manager", "win-backdrop.cs")).size > 1000, "win-backdrop.cs must exist");
    assert.ok(fs.statSync(path.join(root, "manager", "win-backdrop.exe")).size > 2000, "win-backdrop.exe must exist");
    assert.equal(mainSrc.includes("function applyLiveWindowConfig"), false, "Dead applyLiveWindowConfig must be removed");
    assert.ok(renSrc.includes("--background-gradient-lower: transparent !important;"), "Must clear Discord Visual Refresh gradient tokens in renderer.js");
    assert.ok(renSrc.includes("--background-gradient-highest: transparent !important;"), "Must clear Discord Visual Refresh panels gradient token in renderer.js");
    assert.ok(renSrc.includes('[class*="sidebar_"]::after'), "Must clear Discord sidebar ::after pseudo-element in renderer.js");
    assert.equal(cssSrc.includes("html.supercord-glass-mode"), false, "renderer.css must not duplicate html.supercord-glass-mode block");
    assert.equal(renSrc.includes("window.confirm("), false, "renderer.js must use in-app confirmation modal instead of window.confirm");
    assert.ok(renSrc.includes("UPDATE_CHECK_INTERVAL_MS"), "renderer.js must schedule periodic update checks");
    assert.ok(renSrc.includes("getPluginPreview"), "renderer.js must probe demo.webm lazily on modal open");
    assert.ok(renSrc.includes("getAvatar"), "renderer.js must load cached GitHub avatar");
    assert.ok(renSrc.includes("supercord-card-more"), "renderer.js must render transparent 'view all plugins' card when > 3 plugins");
    assert.equal(mainSrc.includes("resolvePreviewMedia(fullName, repo.default_branch"), false, "discoverPlugins must not HEAD-probe demo.webm up front");
    assert.ok(renSrc.includes("supercord-glass-overrides"), "Must keep glass overrides stylesheet after ClearVision-v7");
    assert.ok(renSrc.includes("observeHeadForGlassCascade"), "Must observe document.head so lazy stylesheets never override glass CSS");
    assert.ok(renSrc.includes("--modal-background: rgba(0, 0, 0, 0.42) !important;"), "Must override Discord modal background token");
    assert.ok(renSrc.includes("if (!bootRealTransparency || !clearVisionCssCache) return;"), "syncClearVisionStylesheet must guard on bootRealTransparency");
    assert.ok(renSrc.includes("scStructKey"), "Settings page must update in-place without wiping slider drags");
}

// 10b. MotionWM portable TOML detection & native renderer patch
{
    const sampleHybrid = "[layout]\r\nfocus_follows_cursor = true\r\n\r\n[motion]\r\nenabled = true\r\n# renderer = \"legacy\"\r\nrenderer = \"hybrid\"\r\ncompositor_slides = true\r\n";
    const patchedHybrid = manager.patchMotionWmConfigToml(sampleHybrid);
    assert.equal(patchedHybrid.changed, true);
    assert.equal(patchedHybrid.previousRenderer, "hybrid");
    assert.ok(patchedHybrid.content.includes('renderer = "native"'));
    assert.ok(patchedHybrid.content.includes("\r\n"), "Must preserve CRLF line endings");
    assert.equal(manager.parseMotionWmRenderer(patchedHybrid.content), "native");
    assert.equal(manager.patchMotionWmConfigToml(patchedHybrid.content).changed, false);

    const sampleCommented = "[motion]\nenabled = true\n# renderer = \"hybrid\"\n";
    const patchedCommented = manager.patchMotionWmConfigToml(sampleCommented);
    assert.equal(patchedCommented.changed, true);
    assert.equal(manager.parseMotionWmRenderer(patchedCommented.content), "native");

    const sampleMissingSection = "[layout]\nstyle = \"hyprland\"\n";
    const patchedMissing = manager.patchMotionWmConfigToml(sampleMissingSection);
    assert.equal(patchedMissing.changed, true);
    assert.equal(manager.parseMotionWmRenderer(patchedMissing.content), "native");

    const tmpCfgBase = fs.mkdtempSync(path.join(os.tmpdir(), "sc-mwm-test-"));
    try {
        assert.deepEqual(manager.readMotionWmStatus(tmpCfgBase), { detected: false, renderer: null, isFixed: false });
        if (process.platform === "win32") {
            const mwmDir = path.join(tmpCfgBase, "MotionWM");
            fs.mkdirSync(mwmDir, { recursive: true });
            const cfgFile = path.join(mwmDir, "config.toml");
            fs.writeFileSync(cfgFile, sampleHybrid, "utf8");
            assert.deepEqual(manager.readMotionWmStatus(tmpCfgBase), { detected: true, renderer: "hybrid", isFixed: false });
            const fixedRes = await manager.applyMotionWmNativeRenderer(tmpCfgBase, () => {}, { skipReload: true });
            assert.equal(fixedRes.ok, true);
            assert.equal(fixedRes.changed, true);
            assert.equal(fixedRes.status.isFixed, true);
            assert.equal(fs.existsSync(`${cfgFile}.supercord.bak`), true, "Must create backup once");
        }
    } finally {
        fs.rmSync(tmpCfgBase, { recursive: true, force: true });
    }
}

// 10c. Cross-platform transparency options & packaging checks
{
    const winOpts = loader.applyWindowTransparencyOptions({ transparent: true }, { realTransparency: true }, "win32");
    assert.equal(winOpts.transparent, false);
    assert.equal(winOpts.backgroundMaterial, "acrylic");
    assert.equal(winOpts.backgroundColor, "#00000000");

    const macOpts = loader.applyWindowTransparencyOptions({ transparent: true }, { realTransparency: true }, "darwin");
    assert.equal(macOpts.transparent, false);
    assert.equal(macOpts.vibrancy, "under-window");
    assert.equal(macOpts.visualEffectState, "active");
    assert.equal(macOpts.backgroundColor, "#00000000");

    const linuxOpts = loader.applyWindowTransparencyOptions({ transparent: false }, { realTransparency: true }, "linux");
    assert.equal(linuxOpts.transparent, true);
    assert.equal(linuxOpts.backgroundColor, "#00000000");
    assert.equal(linuxOpts.backgroundMaterial, undefined);

    const ps1Src = fs.readFileSync(path.join(root, "installer", "windows", "install-supercord.ps1"), "utf8");
    assert.ok(ps1Src.includes("manager\\win-backdrop.exe"), "Windows installer must verify win-backdrop.exe");

    const macBuildSrc = fs.readFileSync(path.join(root, "installer", "macos", "build-macos-pkg.sh"), "utf8");
    assert.ok(macBuildSrc.includes("win-backdrop.exe"), "macOS pkg build must strip Windows-only win-backdrop helper");

    const linuxBuildSrc = fs.readFileSync(path.join(root, "installer", "linux", "build-linux-pkgs.sh"), "utf8");
    assert.ok(linuxBuildSrc.includes("win-backdrop.exe"), "Linux pkg build must strip Windows-only win-backdrop helper");

    const renSrc = fs.readFileSync(path.join(root, "manager", "renderer.js"), "utf8");
    assert.ok(renSrc.includes("winRealTransDescMac") && renSrc.includes("winRealTransDescLinux"), "Must have platform-aware transparency descriptions");
    assert.ok(renSrc.includes("isWindowsPlatform"), "Must gate MotionWM row to Windows only");
}

// 10d. Security, leak, and release-consistency regression checks
{
    assert.equal(manager.parseTagFromLocation("https://github.com/a/b/releases/tag/v1.2.3"), "v1.2.3");
    assert.equal(manager.parseTagFromLocation("https://github.com/a/b/releases/tag/..%2FOtherPlugin%2F1.0.0"), null);
    assert.equal(manager.parseTagFromLocation("https://github.com/a/b/releases/tag/.."), null);

    const dottedToml = 'motion.renderer = "hybrid"\n';
    const dottedPatched = manager.patchMotionWmConfigToml(dottedToml);
    assert.equal(dottedPatched.changed, true);
    assert.ok(dottedPatched.content.includes('motion.renderer = "native"'));
    assert.ok(!dottedPatched.content.includes("[motion]"), "Must not append duplicate [motion] section for dotted key");

    const inlineToml = 'motion = { renderer = "hybrid", gaps = 8 }\n';
    const inlinePatched = manager.patchMotionWmConfigToml(inlineToml);
    assert.equal(inlinePatched.changed, true);
    assert.ok(inlinePatched.content.includes('renderer = "native"'));
    assert.ok(!inlinePatched.content.includes("[motion]"), "Must not append duplicate [motion] section for inline table");

    assert.equal(loader.normalizeWindowConfig({ bgOpacity: "" }).bgOpacity, 0.38);
    assert.equal(loader.normalizeWindowConfig({ bgOpacity: null }).bgOpacity, 0.38);
    assert.equal(loader.normalizeWindowConfig({ bgOpacity: false }).bgOpacity, 0.38);

    const pkgVer = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8")).version;
    const mainSrc = fs.readFileSync(path.join(root, "manager", "main.cjs"), "utf8");
    const issSrc = fs.readFileSync(path.join(root, "installer", "SuperCord.iss"), "utf8");
    const renSrc = fs.readFileSync(path.join(root, "manager", "renderer.js"), "utf8");
    const cssSrc2 = fs.readFileSync(path.join(root, "manager", "renderer.css"), "utf8");
    assert.ok(mainSrc.includes(`SuperCord-Manager/${pkgVer}`), "USER_AGENT must match package.json version");
    assert.ok(issSrc.includes(`#define MyAppVersion "${pkgVer}"`), "SuperCord.iss version must match package.json");
    assert.ok(renSrc.includes(`version: "${pkgVer}"`), "renderer.js fallback version must match package.json");
    assert.ok(!renSrc.includes('role="dialog"]:has(#supercord-settings-nav-item)'), "Redundant :has(#supercord-settings-nav-item) selector must stay removed from renderer.js");
    assert.ok(!cssSrc2.includes(":has(#supercord-settings-nav-item)"), "Redundant :has(#supercord-settings-nav-item) must stay removed from renderer.css");
    assert.ok(renSrc.includes('has([class*="joinButton_"]) > svg'), "Must hide fixed-height SVG backdrop in empty voice channels");
    assert.ok(!renSrc.includes("function createLangSwitcher("), "Dead createLangSwitcher must stay removed");
    assert.ok(renSrc.includes('mwmInfo.className = "supercord-dc-row-text"'), "MotionWM row must use supercord-dc-row-text");
    assert.ok(renSrc.includes('const isWindowsPlatform = uiState.platform === "win32"'), "MotionWM row must strictly check win32");

    // Deterministic sort & manifest i18n sanitization checks
    const sorted = manager.sortPluginList([
        { id: "Zeta", name: "Zeta", installed: false },
        { id: "Beta", name: "Beta", installed: true },
        { id: "Alpha", name: "Alpha", installed: false },
        { id: "Gamma", name: "Alpha2", installed: true }
    ]);
    assert.deepEqual(sorted.map(p => p.id), ["Gamma", "Beta", "Alpha", "Zeta"]);

    const cleanI18n = manager.sanitizePluginI18n({
        es: { short: "  Hola  ", advantages: [" Uno ", "", 123], disclaimer: " Aviso " },
        "bad key!": { short: "nope" },
        en: { summary: "Hello", advantages: [] },
        pt: "not-an-object"
    });
    assert.deepEqual(cleanI18n, {
        es: { short: "Hola", advantages: ["Uno"], disclaimer: "Aviso" },
        en: { summary: "Hello" }
    });

    // mergeStateWithCatalog prefers local manifest.i18n over catalog description
    const i18nTmp = fs.mkdtempSync(path.join(os.tmpdir(), "sc-i18n-"));
    try {
        const pDir = path.join(i18nTmp, "CustomPlugin", "1.0.0");
        fs.mkdirSync(pDir, { recursive: true });
        fs.writeFileSync(path.join(pDir, "manifest.json"), JSON.stringify({
            id: "CustomPlugin",
            name: "CustomPlugin",
            version: "1.0.0",
            description: "Manifest desc",
            i18n: { es: { short: "Desde manifiesto", advantages: ["Rapido"] } }
        }));
        const mergedI18n = manager.mergeStateWithCatalog(
            { plugins: { CustomPlugin: { activeVersion: "1.0.0", enabled: true } } },
            { items: [{ id: "CustomPlugin", name: "CustomPlugin", fullName: "MVP-Savyn/CustomPlugin", description: "Repo desc" }] },
            false,
            pkgVer,
            ["CustomPlugin"],
            false,
            [],
            i18nTmp
        );
        assert.equal(mergedI18n.plugins[0].i18n?.es?.short, "Desde manifiesto");
        assert.equal(mergedI18n.plugins[0].description, "Manifest desc");
    } finally {
        fs.rmSync(i18nTmp, { recursive: true, force: true });
    }

    // SuperCord_TogglePlugin returns external:true for legacy external plugins
    const togTmp = fs.mkdtempSync(path.join(os.tmpdir(), "sc-tog-"));
    try {
        const fakeData = path.join(togTmp, "SuperCord");
        const p2pDist = path.join(togTmp, "DiscordP2P", "bundles", "addon-dist");
        fs.mkdirSync(fakeData, { recursive: true });
        fs.mkdirSync(p2pDist, { recursive: true });
        fs.writeFileSync(path.join(p2pDist, "chain-loader.js"), "// p2p");
        const handlers = new Map();
        const mockIpc = {
            removeHandler: (ch) => handlers.delete(ch),
            handle: (ch, fn) => handlers.set(ch, fn)
        };
        manager.registerSuperCordIpc({
            ipcMain: mockIpc,
            app: null,
            dataDir: fakeData,
            configBaseDir: path.join(togTmp, "cfg"),
            pluginsDir: path.join(fakeData, "plugins"),
            statePath: path.join(fakeData, "state.json"),
            catalogCachePath: path.join(fakeData, "catalog-cache.json"),
            version: pkgVer
        });
        const togRes = await handlers.get("SuperCord_TogglePlugin")(null, "DiscordP2P", false);
        assert.equal(togRes.ok, false);
        assert.equal(togRes.external, true);
        assert.equal(handlers.has("SuperCord_GetPluginPreview"), true);
        assert.equal(handlers.has("SuperCord_GetAvatar"), true);
        assert.equal(handlers.has("SuperCord_MarkWelcomeShown"), true);

        const welcomeRes = await handlers.get("SuperCord_MarkWelcomeShown")();
        assert.equal(welcomeRes.ok, true);
        const stateAfterWelcome = JSON.parse(fs.readFileSync(path.join(fakeData, "state.json"), "utf8"));
        assert.equal(stateAfterWelcome.welcomeShown, true);
        assert.equal(stateAfterWelcome.welcomeVersion, 1);
    } finally {
        fs.rmSync(togTmp, { recursive: true, force: true });
    }

    // First-install welcome screen offline bundle & guards
    const loaderSrcWelcome = fs.readFileSync(path.join(root, "supercord-loader.js"), "utf8");
    assert.ok(fs.statSync(path.join(root, "manager", "welcome", "welcome-bundle.js")).size > 100_000, "Offline welcome-bundle.js must exist");
    assert.ok(loaderSrcWelcome.includes("if (!hasSeenCurrentWelcome(state))"), "supercord-loader.js must only inject welcome bundle when welcome revision is unseen");
    assert.ok(loaderSrcWelcome.includes("const WELCOME_REVISION = 1;"), "supercord-loader.js must define WELCOME_REVISION");
    assert.ok(renSrc.includes("markWelcomeShown"), "renderer.js must persist welcomeShown via IPC");
    assert.ok(renSrc.includes("dialog.showModal()"), "renderer.js must open welcome overlay with native dialog.showModal()");
    assert.ok(renSrc.includes("createPluginIconBadge"), "renderer.js must render plugin icons generically");
    assert.ok(renSrc.includes("attachCardTilt3D"), "renderer.js must apply 3D hover tilt to plugin cards");
    assert.ok(renSrc.includes("syncHomeIcon"), "renderer.js must support custom Discord home icon");
    assert.equal(renSrc.includes("cdn.jsdelivr.net"), false, "renderer.js must not load Three.js from external CDN");
}

// 11. Installer artifacts exist
assert.ok(fs.statSync(path.join(root, "installer", "SuperCord.iss")).size > 1000);
assert.ok(fs.statSync(path.join(root, "installer", "windows", "install-supercord.ps1")).size > 5000);
assert.ok(fs.statSync(path.join(root, "installer", "macos", "postinstall")).size > 2000);
assert.ok(fs.statSync(path.join(root, "installer", "macos", "build-macos-pkg.sh")).size > 400);
assert.ok(fs.statSync(path.join(root, "installer", "linux", "install.sh")).size > 2000);

console.log("SUPERCORD_PHASE3_AND_PHASE4_SMOKE_TEST=OK");
console.log("DATA_DIR=" + loader.SUPERCORD_DATA_DIR);
