'use strict';

/**
 * Servidor estático de Adaggio para OpenCDN.
 *
 * OpenCDN (server.cjs) detecta este archivo, arranca un proceso Node propio y
 * le pasa PORT, HOST, CLIENT=adaggio y BASE_PATH=/adaggio. Todo request a
 * /adaggio/* se proxea acá con la ruta completa (ej: /adaggio/css/style.css).
 *
 * No hace falta Apache ni Nginx: el contenedor ya corre Node 24 y este proceso
 * sólo sirve los archivos de esta carpeta.
 */

const http = require('node:http');
const fs = require('node:fs');
const fsp = fs.promises;
const path = require('node:path');
const { URL } = require('node:url');

const PORT = Number(process.env.PORT || 4101);
const HOST = process.env.HOST || '127.0.0.1';
const BASE = `/${String(process.env.BASE_PATH || '/adaggio').replace(/^\/+|\/+$/g, '')}`;
const ROOT = __dirname;
const ROOT_REAL = fs.realpathSync(ROOT);

const MIME = new Map(Object.entries({
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.eot': 'application/vnd.ms-fontobject',
  '.wasm': 'application/wasm',
  '.pdf': 'application/pdf',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.zip': 'application/zip',
}));

function log(message) {
  console.log(`${new Date().toISOString()} [adaggio] ${message}`);
}

function send(res, status, body, headers = {}) {
  const data = Buffer.from(body);
  res.writeHead(status, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': data.length,
    'Cache-Control': 'no-store',
    ...headers,
  });
  if (res.req.method === 'HEAD') res.end();
  else res.end(data);
}

function isInside(base, candidate) {
  const rel = path.relative(base, candidate);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}

async function realFile(candidate) {
  try {
    const real = await fsp.realpath(candidate);
    if (!isInside(ROOT_REAL, real)) return null;
    const stat = await fsp.stat(real);
    return { real, stat };
  } catch {
    return null;
  }
}

async function sendFile(req, res, file) {
  const ext = path.extname(file.real).toLowerCase();
  const cacheControl = ext === '.html' || ext === '.htm'
    ? 'no-cache'
    : 'public, max-age=3600';
  const lastModified = file.stat.mtime.toUTCString();

  // Revalidación barata: si el navegador ya tiene la versión vigente, 304.
  const since = Date.parse(req.headers['if-modified-since']);
  if (!Number.isNaN(since) && Math.floor(file.stat.mtimeMs / 1000) * 1000 <= since) {
    res.writeHead(304, { 'Cache-Control': cacheControl, 'Last-Modified': lastModified });
    res.end();
    return;
  }

  res.writeHead(200, {
    'Content-Type': MIME.get(ext) || 'application/octet-stream',
    'Content-Length': file.stat.size,
    'Cache-Control': cacheControl,
    'Last-Modified': lastModified,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  });

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  fs.createReadStream(file.real).on('error', () => res.destroy()).pipe(res);
}

async function servePath(req, res, relative) {
  const target = relative.endsWith('/')
    ? path.join(ROOT, relative, 'index.html')
    : path.join(ROOT, relative);

  const direct = await realFile(target);
  if (direct && direct.stat.isFile()) {
    await sendFile(req, res, direct);
    return true;
  }

  if (direct && direct.stat.isDirectory()) {
    const index = await realFile(path.join(direct.real, 'index.html'));
    if (index && index.stat.isFile()) {
      await sendFile(req, res, index);
      return true;
    }
  }

  // Fallback SPA sólo para rutas sin extensión (no para assets inexistentes).
  if (!path.extname(relative)) {
    const index = await realFile(path.join(ROOT, 'index.html'));
    if (index && index.stat.isFile()) {
      await sendFile(req, res, index);
      return true;
    }
  }

  return false;
}

const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    send(res, 405, 'Method not allowed\n', { Allow: 'GET, HEAD' });
    return;
  }

  let url;
  let pathname;
  try {
    url = new URL(req.url || '/', 'http://opencdn.site');
    pathname = decodeURIComponent(url.pathname);
  } catch {
    send(res, 400, 'Bad request\n');
    return;
  }

  if (pathname.includes('\0')) {
    send(res, 400, 'Bad request\n');
    return;
  }
  pathname = path.posix.normalize(pathname.replace(/\\/g, '/'));

  if (pathname === BASE) {
    res.writeHead(308, { Location: `${BASE}/${url.search}`, 'Cache-Control': 'no-store' });
    res.end();
    return;
  }

  if (!pathname.startsWith(`${BASE}/`)) {
    send(res, 404, 'Not found\n');
    return;
  }

  const relative = pathname.slice(BASE.length);
  const segments = relative.split('/').filter(Boolean);
  if (segments.some((part) => part.startsWith('.') || part === 'server.js')) {
    send(res, 404, 'Not found\n');
    return;
  }

  const served = await servePath(req, res, relative);
  if (!served) send(res, 404, 'Not found\n');
});

server.on('clientError', (_error, socket) => {
  if (socket.writable) socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
});

server.listen(PORT, HOST, () => {
  log(`servidor estático en http://${HOST}:${PORT} base=${BASE} root=${ROOT}`);
});

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => {
    log(`recibido ${signal}`);
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 5000).unref();
  });
}
