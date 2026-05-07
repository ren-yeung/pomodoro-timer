// 通过 contextBridge 安全暴露 API，避免开启 nodeIntegration
const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {});
