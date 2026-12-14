const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('native',{save:(name,buf)=>ipcRenderer.invoke('save',name,buf),cores:navigator.hardwareConcurrency});
