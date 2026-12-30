// Kottens bildstöd – the service worker that makes it a real app: it works without a network
// after one visit. It keeps
//   - the app shell (the page, its scripts and styles, the icons), fetched when it installs;
//   - every picture and sound that has been used (not all 1 300 – only what this device showed or played);
//   - the library list and picture data last fetched, for when the network is gone.
// Pages and data are network first (always fresh when online); built files are cache first. A
// picture or a sound comes from the cache at once and is fetched again behind it: a drawing that was
// hard to understand is redrawn, and a word that was hard to hear is read anew, under the same
// address, and must reach those who have the old.
const VERSION = 'v21';
const SHELL = 'bildstod-skal-' + VERSION;
const DATA = 'bildstod-data-' + VERSION;
const MEDIA = 'bildstod-media'; // kept across versions of the app
const ROOT = new URL(self.registration.scope).pathname; // '/' when published
const SHELL_FILES = ['', 'manifest.webmanifest', 'favicon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

const isMedia = (p) => p.startsWith(ROOT + 'bilder/') || p.startsWith(ROOT + 'ljud/');
const isData = (p) => p === ROOT + 'api/bilder' || p === ROOT + 'api/bilder/antal' || p.startsWith(ROOT + 'api/bild/');

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    await cache.addAll(SHELL_FILES.map((f) => ROOT + f));
    // The built scripts and styles have hashed names: read them from the page itself.
    const page = await (await cache.match(ROOT)).text();
    const assets = [...page.matchAll(/(?:src|href)="([^"]*\/assets\/[^"]+)"/g)].map((m) => m[1]);
    await cache.addAll([...new Set(assets)]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keep = new Set([SHELL, DATA, MEDIA]);
    for (const key of await caches.keys()) if (!keep.has(key)) await caches.delete(key);
    // Pictures kept from an earlier drawing round (src/lib/api.js raises f= when many are redrawn):
    // the newest round this device has seen stays, so that its pictures still work offline.
    const media = await caches.open(MEDIA);
    const pictures = (await media.keys()).filter((q) => q.url.includes('/bilder/'));
    const roundOf = (q) => Number(new URL(q.url).searchParams.get('f')) || 0;
    const newest = Math.max(0, ...pictures.map(roundOf));
    for (const q of pictures) if (roundOf(q) < newest) await media.delete(q);
    await self.clients.claim();
  })());
});

// The page tells us what it loaded before this worker was in charge (the first visit), so the
// pictures on the first screen work offline too.
self.addEventListener('message', (event) => {
  const urls = event.data?.type === 'cache' && Array.isArray(event.data.urls) ? event.data.urls : [];
  event.waitUntil((async () => {
    for (const u of urls.slice(0, 400)) {
      let url;
      try { url = new URL(u, self.location.href); } catch { continue; }
      if (url.origin !== self.location.origin) continue;
      const name = isMedia(url.pathname) ? MEDIA : isData(url.pathname) ? DATA : url.pathname.startsWith(ROOT + 'assets/') ? SHELL : null;
      if (!name) continue;
      const cache = await caches.open(name);
      if (await cache.match(url.href)) continue;
      try {
        const res = await fetch(url.href);
        if (res.ok && res.status === 200) await cache.put(url.href, res);
      } catch { /* offline: next time */ }
    }
  })());
});

// Safari plays sound in pieces (Range requests); answer them from the whole file.
async function ranged(res, range) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(range || '');
  if (!m) return res;
  const blob = await res.blob();
  const size = blob.size;
  let a = m[1] ? Number(m[1]) : size - Number(m[2]);
  let b = m[1] && m[2] ? Number(m[2]) : size - 1;
  a = Math.max(0, a); b = Math.min(b, size - 1);
  if (a > b) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  return new Response(blob.slice(a, b + 1), {
    status: 206,
    headers: { 'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${a}-${b}/${size}`, 'Content-Length': String(b - a + 1), 'Accept-Ranges': 'bytes' },
  });
}

async function cacheFirst(request, name) {
  const cache = await caches.open(name);
  const url = request.url;
  const range = request.headers.get('range');
  let res = await cache.match(url);
  if (!res) {
    res = await fetch(url); // always the whole file, also when only a piece was asked for
    if (res.ok && res.status === 200) await cache.put(url, res.clone());
  }
  return range && res.status === 200 ? ranged(res, range) : res;
}

async function cacheThenRefresh(event, name) {
  const cache = await caches.open(name);
  const url = event.request.url;
  const hit = await cache.match(url);
  if (!hit) return cacheFirst(event.request, name);
  // The browser's own cache answers this for a day, so a file is fetched at most once a day.
  event.waitUntil(fetch(url).then((res) => (res.ok && res.status === 200 ? cache.put(url, res) : null)).catch(() => {}));
  const range = event.request.headers.get('range');
  return range ? ranged(hit, range) : hit;
}

async function networkFirst(request, name, fallback) {
  const cache = await caches.open(name);
  try {
    const res = await fetch(request);
    if (res.ok) await cache.put(request.url, res.clone());
    return res;
  } catch (error) {
    const hit = await cache.match(request.url) || (fallback && await caches.match(fallback));
    if (hit) return hit;
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const p = url.pathname;

  if (request.mode === 'navigate') {
    // The start page is the shell; other pages (/bild/<id>) are kept by their own address.
    // Without a network an address never visited gets the shell; the app draws the right screen itself.
    event.respondWith(networkFirst(request, p === ROOT ? SHELL : DATA, ROOT));
  } else if (isMedia(p)) {
    event.respondWith(cacheThenRefresh(event, MEDIA));
  } else if (p.startsWith(ROOT + 'assets/')) {
    event.respondWith(cacheFirst(request, SHELL));
  } else if (isData(p)) {
    event.respondWith(networkFirst(request, DATA));
  } else if (p.startsWith(ROOT + 'api/') || p === ROOT + 'mcp' || p === ROOT + 'sw.js') {
    // Everything else from the server goes straight to the network.
  } else if (SHELL_FILES.some((f) => p === ROOT + f) || p.startsWith(ROOT + 'icons/')) {
    event.respondWith(networkFirst(request, SHELL));
  }
});
