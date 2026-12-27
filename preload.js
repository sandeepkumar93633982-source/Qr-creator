const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('qr', { make: text => ipcRenderer.invoke('qr', text) });
