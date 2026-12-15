// After the build: writes the install manifest and the offline service worker (which keeps the files a visitor uses).
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { config } from '../src/config.js';

const SKIP = new Set(['sw.js', '_headers', 'robots.txt', 'sitemap.xml', 'ads.txt', '.well-known/security.txt']);
// Share pictures are for social sites, not for offline use.
const isShare = (f) => f.startsWith('/og/');
// Text recognition files are large and only fetched when that tool is used, so they are not kept for offline use.
const isOcr = (f) => f.startsWith('/ocr/');

export function buildManifest(name) {
  return {
    name,
    short_name: name.length > 12 ? name.slice(0, 12) : name,
    description: 'Free tools for PDFs, photos and documents that run in your browser. Your files never leave your device.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#f9faf7',
    theme_color: '#2e63e6',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };
}

// files: the few site paths kept at install (the page shell). version: any text that changes when the site changes.
// Everything else is kept only after a visitor uses it, so a new release never makes returning visitors download the whole site again.
export function buildServiceWorker(files, version) {
  return `// Offline copy of the site. Files are kept on this device only.
const PAGES = 'pages-${version}';
const ASSETS = 'assets-v1';
const FILES = ${JSON.stringify(files)};
const MAX_ASSETS = 400;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(PAGES).then((cache) => cache.addAll(FILES)).catch(() => {}).then(() => self.skipWaiting()));
});

// Old page copies and the old full-site copy are removed. Kept tool files stay, so a tab opened before a release still works.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== PAGES && key !== ASSETS).map((key) => caches.delete(key)))).then(() => self.clients.claim()),
  );
});

function pageFor(path) {
  if (path === '/' || path === '') return '/index.html';
  return /\\.[a-z0-9]+$/i.test(path) ? path : path.replace(/\\/$/, '') + '.html';
}

async function trim(cache) {
  const keys = await cache.keys();
  for (const key of keys.slice(0, Math.max(0, keys.length - MAX_ASSETS))) await cache.delete(key);
}

// Built files never change their name's content, so a kept copy is used first. A new one is kept after it loads.
async function fromAssets(request) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone()).then(() => trim(cache)).catch(() => {});
  return response;
}

// Pages and other files: the network first, the kept copy only when offline.
async function fromNetwork(request, fallback) {
  const cache = await caches.open(PAGES);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone()).catch(() => {});
    return response;
  } catch (error) {
    const hit = (await cache.match(request)) || (fallback && (await cache.match(fallback))) || (await caches.match(request));
    if (hit) return hit;
    if (request.mode === 'navigate') {
      const missing = await cache.match('/404.html');
      if (missing) return missing;
    }
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/ocr/') || url.pathname.startsWith('/og/')) return;
  if (request.mode === 'navigate') {
    event.respondWith(fromNetwork(request, pageFor(url.pathname)));
    return;
  }
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(fromAssets(request));
    return;
  }
  event.respondWith(fromNetwork(request));
});
`;
}

function listFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? listFiles(full) : [full];
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
  const files = listFiles(dist).map((f) => `/${relative(dist, f).split('\\').join('/')}`).filter((f) => !SKIP.has(f.slice(1)) && !isShare(f) && !isOcr(f)).sort();
  const hash = createHash('sha256');
  for (const f of files) hash.update(f).update(String(statSync(join(dist, f)).size));
  // Only the page shell is kept at install: the home page and the not-found page.
  const shell = ['/index.html', '/404.html', '/manifest.webmanifest'];
  writeFileSync(join(dist, 'manifest.webmanifest'), JSON.stringify(buildManifest(config.siteName), null, 2));
  writeFileSync(join(dist, 'sw.js'), buildServiceWorker(shell, hash.digest('hex').slice(0, 12)));
  console.log(`Wrote the offline service worker (keeps ${shell.length} shell files, the rest only when used) and the install manifest`);
}
