/*
 * SuperCord Manager — Renderer Preload Bridge (GPL-3.0)
 * Exposes minimal read/control IPC for the native Plugins section.
 */
"use strict";

const { contextBridge, ipcRenderer } = require("electron");

const api = {
    getState: () => ipcRenderer.invoke("SuperCord_GetState"),
    checkUpdates: (opts) => ipcRenderer.invoke("SuperCord_CheckUpdates", opts || {}),
    installPlugin: (id) => ipcRenderer.invoke("SuperCord_InstallPlugin", id),
    updatePlugin: (id) => ipcRenderer.invoke("SuperCord_UpdatePlugin", id),
    updateAll: () => ipcRenderer.invoke("SuperCord_UpdateAll"),
    setAutoUpdate: (enabled) => ipcRenderer.invoke("SuperCord_SetAutoUpdate", Boolean(enabled)),
    getWindowConfig: () => ipcRenderer.invoke("SuperCord_GetWindowConfig"),
    setWindowConfig: (patch) => ipcRenderer.invoke("SuperCord_SetWindowConfig", patch || {}),
    fixMotionWm: () => ipcRenderer.invoke("SuperCord_FixMotionWm"),
    getClearVisionCss: () => ipcRenderer.invoke("SuperCord_GetClearVisionCss"),
    getPluginPreview: (id) => ipcRenderer.invoke("SuperCord_GetPluginPreview", id),
    getAvatar: () => ipcRenderer.invoke("SuperCord_GetAvatar"),
    markWelcomeShown: () => ipcRenderer.invoke("SuperCord_MarkWelcomeShown"),
    uninstallPlugin: (id) => ipcRenderer.invoke("SuperCord_UninstallPlugin", id),
    togglePlugin: (id, enabled) => ipcRenderer.invoke("SuperCord_TogglePlugin", id, enabled),
    clearSafeMode: () => ipcRenderer.invoke("SuperCord_ClearSafeMode"),
    restartDiscord: () => ipcRenderer.invoke("SuperCord_RestartDiscord"),
    openExternal: (url) => ipcRenderer.invoke("SuperCord_OpenExternal", url)
};

try {
    contextBridge.exposeInMainWorld("SuperCordNative", api);
} catch {
    try {
        window.SuperCordNative = api;
    } catch {}
}
