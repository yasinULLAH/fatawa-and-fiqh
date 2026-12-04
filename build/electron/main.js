'use strict';

/**
 * Maktabatullah — Windows portable desktop shell.
 *
 * The web app is served from a tiny loopback-only HTTP server instead of
 * file://, because the app loads data.AM with XMLHttpRequest and uses a
 * service worker. Both need a real origin (http://127.0.0.1 is a secure
 * context), which makes the packaged EXE behave exactly like the website —
 * fully offline, no internet required.
 *
 * Optional PDFs: place a folder named "PDF" next to the portable EXE. Any
 * request for /PDF/<file>.pdf is served from that folder, so the app's default
 * "../PDF/" path just works. Nothing leaves the machine.
 */

const { app, BrowserWindow, Menu, shell } = require('electron');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const APP_TITLE = 'Maktabatullah — Fatawa & Fiqh';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.am': 'text/plain; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

let mainWindow = null;
let httpServer = null;

function firstExistingDir(candidates) {
  for (const candidate of candidates) {
    if (!candidate) continue;
    try {
      if (fs.statSync(candidate).isDirectory()) return candidate;
    } catch (_) {
      /* keep looking */
    }
  }
  return null;
}

function getWebRoot() {
  const packaged = path.join(process.resourcesPath, 'web');
  if (fs.existsSync(path.join(packaged, 'index.html'))) return packaged;
  // Development fallback: `npm start` after staging assets next to main.js.
  return path.join(__dirname, 'www');
}

function getPdfRoot() {
  return firstExistingDir([
    process.env.FATAWA_PDF_DIR,
    process.env.PORTABLE_EXECUTABLE_DIR
      ? path.join(process.env.PORTABLE_EXECUTABLE_DIR, 'PDF')
      : null,
    path.join(path.dirname(process.execPath), 'PDF'),
    path.join(process.resourcesPath, 'PDF')
  ]);
}

function safeJoin(rootDir, requestPath) {
  const root = path.resolve(rootDir);
  const target = path.resolve(root, '.' + (requestPath.startsWith('/') ? requestPath : '/' + requestPath));
  if (target !== root && !target.startsWith(root + path.sep)) return null;
  return target;
}

function sendNotFound(res) {
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end('404 — file not found');
}

function serveFile(req, res, filePath) {
  let stat;
  try {
    stat = fs.statSync(filePath);
  } catch (_) {
    sendNotFound(res);
    return;
  }

  if (stat.isDirectory()) {
    serveFile(req, res, path.join(filePath, 'index.html'));
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const headers = {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'Cache-Control': 'no-store',
    'Accept-Ranges': 'bytes'
  };

  const range = req.headers.range;
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (match) {
      let start = match[1] ? parseInt(match[1], 10) : 0;
      let end = match[2] ? parseInt(match[2], 10) : stat.size - 1;
      if (!match[1] && match[2]) {
        start = Math.max(0, stat.size - parseInt(match[2], 10));
        end = stat.size - 1;
      }
      if (start >= stat.size || end < start) {
        res.writeHead(416, { 'Content-Range': 'bytes */' + stat.size });
        res.end();
        return;
      }
      end = Math.min(end, stat.size - 1);
      headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + stat.size;
      headers['Content-Length'] = end - start + 1;
      res.writeHead(206, headers);
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }
  }

  headers['Content-Length'] = stat.size;
  res.writeHead(200, headers);
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  fs.createReadStream(filePath).pipe(res);
}

function startServer(webRoot, pdfRoot) {
  const server = http.createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      res.end('Method Not Allowed');
      return;
    }

    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
    } catch (_) {
      res.writeHead(400);
      res.end('Bad Request');
      return;
    }

    let baseDir = webRoot;
    let relativePath = pathname;

    if (/^\/pdf(\/|$)/i.test(pathname) && pdfRoot) {
      baseDir = pdfRoot;
      relativePath = pathname.replace(/^\/pdf/i, '') || '/';
    }

    if (relativePath === '/' || relativePath === '') relativePath = '/index.html';

    const target = safeJoin(baseDir, relativePath);
    if (!target) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    serveFile(req, res, target);
  });

  return new Promise((resolve, reject) => {
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

async function createMainWindow() {
  const webRoot = getWebRoot();
  if (!fs.existsSync(path.join(webRoot, 'index.html'))) {
    throw new Error('Packaged web assets not found at: ' + webRoot);
  }

  const pdfRoot = getPdfRoot();
  const started = await startServer(webRoot, pdfRoot);
  httpServer = started.server;
  const origin = 'http://127.0.0.1:' + started.port;

  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    show: false,
    fullscreen: true,
    autoHideMenuBar: true,
    backgroundColor: '#065f38',
    title: APP_TITLE,
    icon: path.join(webRoot, 'icon-512.png'),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  Menu.setApplicationMenu(null);
  mainWindow.setMenuBarVisibility(false);

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith(origin + '/')) {
      return { action: 'allow' };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11') {
      mainWindow.setFullScreen(!mainWindow.isFullScreen());
      event.preventDefault();
    } else if (input.key === 'Escape' && mainWindow.isFullScreen()) {
      mainWindow.setFullScreen(false);
      event.preventDefault();
    }
  });

  mainWindow.once('ready-to-show', () => mainWindow.show());
  mainWindow.on('closed', () => {
    mainWindow = null;
    if (httpServer) {
      httpServer.close();
      httpServer = null;
    }
  });

  await mainWindow.loadURL(origin + '/index.html');
}

const gotSingleInstanceLock = app.requestSingleInstanceLock();

if (!gotSingleInstanceLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(createMainWindow).catch((error) => {
    console.error(error);
    app.quit();
  });

  app.on('window-all-closed', () => {
    app.quit();
  });
}
