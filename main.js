const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1220,
    height: 840,
    minWidth: 920,
    minHeight: 660,
    center: true,
    backgroundColor: '#09090b',
    autoHideMenuBar: true,
    title: 'Typing Master',
    icon: path.join(__dirname, 'src-tauri', 'icons', 'icon.ico'),
    show: false, // Prevents white flash during startup
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  });

  // Remove default window menu bar for an ultra-clean minimalist look
  Menu.setApplicationMenu(null);

  win.loadFile(path.join(__dirname, 'index.html'));

  // Smoothly show window once ready
  win.once('ready-to-show', () => {
    win.show();
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
