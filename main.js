const { app, BrowserWindow, Menu, shell, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

app.setName('XHH Desk');
if (process.env.XHH_DEBUG) app.commandLine.appendSwitch('remote-debugging-port', '9227');

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', function () {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.show();
    mainWindow.focus();
  });
}

const HOME = 'https://www.xiaoheihe.cn/app/bbs/home';
const SKIN_CSS = fs.readFileSync(path.join(__dirname, 'skin.css'), 'utf8');
const SKIN_JS = fs.readFileSync(path.join(__dirname, 'skin.js'), 'utf8');

const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';

let mainWindow = null;
let loginWindow = null;
let sourceWindow = null;
let sourceTries = 0;
let pendingSearch = '';

ipcMain.on('xhh:source-api', function (event, payload) {
  if (!payload || !payload.kind || !payload.data) return;
  if (payload.kind !== 'feed' && payload.kind !== 'tree' && payload.kind !== 'auth' && payload.kind !== 'search' &&
      payload.kind !== 'profile' && payload.kind !== 'profileEvents') return;
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send('xhh:api', payload);
  }
});

ipcMain.on('xhh:search', function (event, query) {
  var q = String(query || '').trim();
  if (!q) return;
  if (sourceWindow && !sourceWindow.isDestroyed()) {
    sourceWindow.webContents.send('xhh:source-search', q);
  } else {
    pendingSearch = q;
    createSourceWindow();
  }
});

ipcMain.on('xhh:search-reset', function () {
  pendingSearch = '';
  if (sourceWindow && !sourceWindow.isDestroyed()) {
    sourceWindow.webContents.send('xhh:source-home');
  }
});

ipcMain.on('xhh:profile', function (event, uid) {
  var id = String(uid || '').trim();
  if (!id) return;
  if (sourceWindow && !sourceWindow.isDestroyed()) {
    sourceWindow.webContents.send('xhh:source-profile', id);
  }
});

ipcMain.on('xhh:feed-more', function () {
  if (sourceWindow && !sourceWindow.isDestroyed()) {
    sourceWindow.webContents.send('xhh:source-scroll');
    return;
  }
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents
      .executeJavaScript(
        'try{var s=document.querySelector(".hb-cpt__scroll-list.hb-bbs-home");if(s&&s.scrollHeight>s.clientHeight){s.scrollTop=s.scrollHeight;s.dispatchEvent(new Event("scroll",{bubbles:true}));}var se=document.scrollingElement||document.documentElement;if(se){se.scrollTop=se.scrollHeight;se.dispatchEvent(new Event("scroll",{bubbles:true}));}document.body.scrollTop=document.body.scrollHeight;document.body.dispatchEvent(new Event("scroll",{bubbles:true}));window.dispatchEvent(new Event("scroll"));}catch(e){}'
      )
      .catch(function () {});
  }
});

ipcMain.on('xhh:feed-refresh', function () {
  sourceTries = 0;
  if (sourceWindow && !sourceWindow.isDestroyed()) {
    sourceWindow.loadURL(HOME);
  }
});

function createSourceWindow() {
  if (sourceWindow && !sourceWindow.isDestroyed()) return;
  sourceWindow = new BrowserWindow({
    width: 1280,
    height: 900,
    show: false,
    title: 'source',
    backgroundColor: '#151515',
    skipTaskbar: true,
    webPreferences: {
      partition: 'persist:xhh-desk',
      preload: path.join(__dirname, 'source-preload.js'),
      contextIsolation: false,
      sandbox: true,
      spellcheck: false,
      backgroundThrottling: false,
    },
  });
  sourceWindow.webContents.setUserAgent(UA);
  sourceWindow.webContents.setAudioMuted(true);
  sourceWindow.webContents.setWindowOpenHandler(function () {
    return { action: 'deny' };
  });
  sourceWindow.webContents.on('will-navigate', function (event, url) {
    if (!url.startsWith('https://www.xiaoheihe.cn') && !url.startsWith('https://xiaoheihe.cn')) {
      event.preventDefault();
    }
  });
  sourceWindow.webContents.on('did-finish-load', function () {
    setTimeout(ensureSourceHome, 1200);
    if (pendingSearch) {
      var q = pendingSearch;
      pendingSearch = '';
      setTimeout(function () {
        if (sourceWindow && !sourceWindow.isDestroyed()) {
          sourceWindow.webContents.send('xhh:source-search', q);
        }
      }, 900);
    }
  });
  sourceWindow.on('closed', function () {
    sourceWindow = null;
  });
  sourceWindow.loadURL(HOME);
}

function ensureSourceHome() {
  if (!sourceWindow || sourceWindow.isDestroyed()) return;
  var url = sourceWindow.webContents.getURL();
  if (/\/app\/bbs\/home/.test(url)) {
    sourceTries = 0;
    return;
  }
  if (/\/app\/search/.test(url)) {
    sourceTries = 0;
    return;
  }
  if (sourceTries >= 2) return;
  sourceTries++;
  sourceWindow.webContents
    .executeJavaScript(
      'try{var e=document.getElementById("app");var r=e&&e.__vue_app__&&e.__vue_app__.config.globalProperties&&e.__vue_app__.config.globalProperties.$router;if(r)r.push("/app/bbs/home");}catch(e){}'
    )
    .catch(function () {});
  setTimeout(function () {
    if (!sourceWindow || sourceWindow.isDestroyed()) return;
    if (!/\/app\/bbs\/home/.test(sourceWindow.webContents.getURL())) sourceWindow.loadURL(HOME);
  }, 1500);
}

function notifyBlocked(url) {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  var js =
    'window.dispatchEvent(new CustomEvent("xhh-blocked",{detail:{url:' +
    JSON.stringify(String(url || '')) +
    '}}))';
  mainWindow.webContents.executeJavaScript(js).catch(function () {});
}

function openLoginWindow() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (loginWindow && !loginWindow.isDestroyed()) {
    loginWindow.show();
    loginWindow.focus();
    return;
  }
  loginWindow = new BrowserWindow({
    width: 980,
    height: 760,
    parent: mainWindow,
    title: '登录小黑盒',
    backgroundColor: '#151515',
    webPreferences: {
      partition: 'persist:xhh-desk',
      contextIsolation: true,
      sandbox: true,
      spellcheck: false,
    },
  });
  loginWindow.webContents.setUserAgent(UA);
  loginWindow.webContents.setWindowOpenHandler(function (info) {
    shell.openExternal(info.url);
    return { action: 'deny' };
  });
  loginWindow.webContents.on('will-navigate', function (event, url) {
    var ok =
      url.startsWith('https://www.xiaoheihe.cn') ||
      url.startsWith('https://xiaoheihe.cn') ||
      url.startsWith('https://static.max-c.com') ||
      url.startsWith('https://cdn.max-c.com');
    if (!ok) {
      event.preventDefault();
      shell.openExternal(url);
    }
  });
  loginWindow.loadURL('https://www.xiaoheihe.cn/');
  loginWindow.on('closed', function () {
    loginWindow = null;
    if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.reload();
    if (sourceWindow && !sourceWindow.isDestroyed()) sourceWindow.webContents.reload();
  });
}

ipcMain.on('xhh:open-login', openLoginWindow);

function inject(win) {
  if (!win || win.isDestroyed()) return;
  win.webContents.insertCSS(SKIN_CSS).catch(() => {});
  win.webContents.executeJavaScript(SKIN_JS, true).catch(() => {});
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1180,
    minHeight: 720,
    show: false,
    title: 'XHH Desk',
    backgroundColor: '#151515',
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 16, y: 17 },
    webPreferences: {
      partition: 'persist:xhh-desk',
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: false,
      sandbox: true,
      spellcheck: false,
    },
  });

  mainWindow.webContents.setUserAgent(UA);

  mainWindow.webContents.on('dom-ready', () => inject(mainWindow));
  mainWindow.webContents.on('did-finish-load', () => {
    inject(mainWindow);
    setTimeout(() => {
      if (!mainWindow.isDestroyed()) mainWindow.show();
    }, 250);
    setTimeout(() => {
      if (!sourceWindow) createSourceWindow();
    }, 1200);
  });

  mainWindow.on('closed', function () {
    mainWindow = null;
    if (sourceWindow && !sourceWindow.isDestroyed()) {
      sourceWindow.destroy();
      sourceWindow = null;
    }
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://www.xiaoheihe.cn') || url.startsWith('https://xiaoheihe.cn')) {
      if (/\/app\/bbs\/link\//.test(url)) {
        mainWindow.loadURL(url);
      } else {
        notifyBlocked(url);
      }
      return { action: 'deny' };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    const isXhh = url.startsWith('https://www.xiaoheihe.cn') || url.startsWith('https://xiaoheihe.cn');
    const isBbs = isXhh && /\/app\/bbs\//.test(url);
    const isAsset = url.startsWith('https://static.max-c.com') || url.startsWith('https://cdn.max-c.com');
    if (!isBbs && !isAsset) {
      event.preventDefault();
      if (isXhh) notifyBlocked(url);
      else shell.openExternal(url);
    }
  });

  mainWindow.loadURL(HOME);
}

const menu = Menu.buildFromTemplate([
  { role: 'appMenu' },
  { role: 'editMenu' },
  { role: 'viewMenu' },
  { role: 'windowMenu' },
]);
Menu.setApplicationMenu(menu);

app.whenReady().then(createWindow);

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
