import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';

export const setSecurityHeaders = (res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  const policy = [
    "default-src 'self'",
    "style-src 'self'",
    "script-src 'self'",
    "img-src 'self' data:",
    "connect-src 'self'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
  ];
  res.setHeader('Content-Security-Policy', policy.join('; '));
};

export const sendJson = (res, status, body) => {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(body));
};

const contentTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};
const assetExtensions = new Set([
  ...Object.keys(contentTypes),
  '.json',
  '.map',
  '.txt',
  '.xml',
  '.jpg',
  '.jpeg',
  '.gif',
  '.webp',
  '.woff',
  '.woff2',
  '.ttf',
]);

export const serveStatic = async (res, pathname, dist, acceptsHtml = false) => {
  const relative = ['/', '/search', '/search/'].includes(pathname)
    ? 'index.html'
    : decodeURIComponent(pathname).slice(1);
  const file = resolve(dist, relative);
  if (!file.startsWith(dist + sep)) {
    return sendJson(res, 404, { error: 'Not found.' });
  }
  let content;
  try {
    content = await readFile(file);
  } catch (error) {
    const missing = ['ENOENT', 'EISDIR', 'ENOTDIR'].includes(error.code);
    const isAsset =
      pathname.startsWith('/assets/') || assetExtensions.has(extname(file));
    if (!missing || !acceptsHtml || isAsset) throw error;
    const html = await readFile(resolve(dist, 'index.html'));
    res.writeHead(404, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end(html);
    return;
  }
  res.writeHead(200, {
    'Content-Type': contentTypes[extname(file)] || 'application/octet-stream',
  });
  res.end(content);
};
