const {app,BrowserWindow,ipcMain,dialog,Menu}=require('electron');
const fs=require('fs'),path=require('path');
app.commandLine.appendSwitch('enable-features','SharedArrayBuffer');
app.commandLine.appendSwitch('js-flags','--max-old-space-size=8192');
function create(){
 Menu.setApplicationMenu(null);
 const w=new BrowserWindow({width:1280,height:860,minWidth:900,minHeight:640,title:'Generador orgánico',backgroundColor:'#f5f7fb',
  webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false,sandbox:false}});
 w.loadFile(path.join(__dirname,'index.html'));
}
ipcMain.handle('save',async(e,name,buf)=>{
 const r=await dialog.showSaveDialog({defaultPath:name,filters:[{name:'STL',extensions:['stl']}]});
 if(r.canceled||!r.filePath)return{canceled:true};
 fs.writeFileSync(r.filePath,Buffer.from(buf));return{path:r.filePath};});
app.whenReady().then(create);
app.on('window-all-closed',()=>app.quit());
