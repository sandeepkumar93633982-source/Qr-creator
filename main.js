const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const QRCode = require('qrcode');

ipcMain.handle('qr', (_e, text) => QRCode.toDataURL(String(text), { width: 1024, margin: 4 }));

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 480, height: 680, autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js') }
  });
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
});
app.on('window-all-closed', () => app.quit());
