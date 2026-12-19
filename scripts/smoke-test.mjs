import assert from "node:assert/strict";
import fs from "node:fs";
import Module from "node:module";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, "..");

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

// 2. Asset candidates (including hyphen-compacted ScreenShare-Enhanced -> ScreenShareEnhanced)
const ssCandidates = manager.buildPlatformAssetCandidates("ScreenShare-Enhanced", "v1.1.0", "MVP-Savyn/ScreenShare-Enhanced");
const ssNames = ssCandidates.map(c => c.name);
if (process.platform === "win32") {
    assert.ok(ssNames.includes("ScreenShareEnhanced-win-x64.zip"), `Expected ScreenShareEnhanced-win-x64.zip in ${ssNames.join(",")}`);
}

const pickedApi = manager.selectBestAssetFromApi([
    { name: "DiscordP2P-Vencord-Bundle.zip", browser_download_url: "https://example.com/bundle.zip" },
    { name: "DiscordP2P-Addon.zip", browser_download_url: "https://example.com/addon.zip" }
]);
assert.equal(pickedApi.name, "DiscordP2P-Addon.zip");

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
            session: { defaultSession: { webRequest: { onHeadersReceived: () => {} } } }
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

// 9. Installer artifacts exist
assert.ok(fs.statSync(path.join(root, "installer", "SuperCord.iss")).size > 1000);
assert.ok(fs.statSync(path.join(root, "installer", "windows", "install-supercord.ps1")).size > 5000);
assert.ok(fs.statSync(path.join(root, "installer", "macos", "postinstall")).size > 2000);
assert.ok(fs.statSync(path.join(root, "installer", "macos", "build-macos-pkg.sh")).size > 400);
assert.ok(fs.statSync(path.join(root, "installer", "linux", "install.sh")).size > 2000);

console.log("SUPERCORD_PHASE3_AND_PHASE4_SMOKE_TEST=OK");
console.log("DATA_DIR=" + loader.SUPERCORD_DATA_DIR);
