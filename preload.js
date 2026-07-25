const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('harleyAPI', {
  getApiKey: () => ipcRenderer.invoke('get-api-key'),
  setApiKey: (key) => ipcRenderer.invoke('set-api-key', key)
});
