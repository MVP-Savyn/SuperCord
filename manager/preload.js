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
