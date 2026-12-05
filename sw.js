/* Slime Town service worker — cache-first */
const CACHE = 'slime-town-v1';
const ASSETS = [
  "./.nojekyll",
  "./assets/baloo-2-latin-600-normal-B4tNaogw.woff",
  "./assets/baloo-2-latin-600-normal-tIfxVoAe.woff2",
  "./assets/baloo-2-latin-700-normal-CqTg7A15.woff2",
  "./assets/baloo-2-latin-700-normal-Ld3Zm3l2.woff",
  "./assets/index-BgANctg0.js",
  "./assets/index-Bt4kd35b.css",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./sw.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS.filter((u) => u !== './sw.js'))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      if (req.mode === 'navigate') {
        const fallback = await cache.match('./index.html');
        if (fallback) return fallback;
      }
      throw err;
    }
  })());
});
