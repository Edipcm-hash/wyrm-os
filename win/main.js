'use strict';

const { app, BrowserWindow, Menu, globalShortcut } = require('electron');
const path = require('path');
const fs = require('fs');

const SMOKE = process.argv.includes('--smoke');
let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1600,
    height: 900,
    minWidth: 960,
    minHeight: 540,
    backgroundColor: '#05070a',
    autoHideMenuBar: true,
    title: 'WYRM OS',
    icon: path.join(__dirname, 'build', 'icon.ico'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: true,
      backgroundThrottling: false
    }
  });

  Menu.setApplicationMenu(null);
  win.setMenuBarVisibility(false);

  const url = path.join(__dirname, 'app', 'index.html');
  win.loadFile(url, { query: SMOKE ? { shot: 'desktop' } : {} });

  globalShortcut.register('F11', () => {
    if (win) win.setFullScreen(!win.isFullScreen());
  });
  globalShortcut.register('CommandOrControl+Shift+I', () => {
    if (win) win.webContents.toggleDevTools();
  });

  win.on('closed', () => { win = null; });

  win.webContents.on('did-fail-load', (_e, code, desc, failing) => {
    console.error('LOAD FAIL', code, desc, failing);
    if (SMOKE) app.exit(2);
  });

  if (SMOKE) {
    win.webContents.on('did-finish-load', () => {
      const consoleErrors = [];
      win.webContents.on('console-message', (_e, level, message) => {
        if (level >= 2) consoleErrors.push(message);
      });
      setTimeout(async () => {
        try {
          const img = await win.webContents.capturePage();
          const out = path.join(app.getPath('userData'), 'smoke.png');
          fs.writeFileSync(out, img.toPNG());
          console.log('SMOKE FILE', out);
          const title = win.getTitle();
          const state = await win.webContents.executeJavaScript('({boot: !!document.getElementById("desktop"), err: window.__err || null})');
          console.log('SMOKE OK', JSON.stringify({ title, state, consoleErrors }));
          app.exit(0);
        } catch (e) {
          console.error('SMOKE FAIL', e.message);
          app.exit(3);
        }
      }, 2500);
    });
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('will-quit', () => globalShortcut.unregisterAll());
