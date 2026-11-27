// Paper Notepad — desktop window around app/index.html
const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

// Running from source (npm start / testing) uses its own separate storage,
// so it can never touch the notes saved by the installed app.
if (!app.isPackaged) app.setPath('userData', path.join(app.getPath('appData'), 'Paper Notepad (dev)'));

// only one copy of the app at a time (a second launch just brings the window forward)
if (!app.requestSingleInstanceLock()) app.quit();

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 480,
    minHeight: 500,
    title: 'Paper Notepad',
    backgroundColor: '#3b3f45',
    icon: path.join(__dirname, 'build', 'icon.png'),
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  // no File/Edit/View menu bar — the notepad has its own menu.
  // (this also frees Ctrl +/- for zooming the paper)
  Menu.setApplicationMenu(null);

  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.once('ready-to-show', () => { win.maximize(); win.show(); });

  // never open other websites inside the app
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', e => e.preventDefault());
}

app.on('second-instance', () => {
  if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
});

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
