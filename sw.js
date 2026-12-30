const CACHE_NAME = 'flower-dashboard-v23';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/app.css?v=23',
  './js/offline-queue.js?v=23',
  './js/core.js?v=23',
  './js/tab-overview.js?v=23',
  './js/tab-finance.js?v=23',
  './js/tab-health.js?v=23',
  './js/tab-autobot.js?v=23',
  './js/app.js?v=23',
  './js/fx-engine.js?v=23',
  './icon-192.png',
  './icon-512.png',
];

const CDN_HOSTS = new Set([
  'cdn.tailwindcss.com',
  'cdn.jsdelivr.net',
  'unpkg.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
]);

function isCacheableResponse(res) {
  if (!res) return false;
  // Opaque responses happen on cross-origin font/script requests without CORS headers
  if (res.type === 'opaque') return true;
  return res.ok && res.status === 200;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      // Non-atomic install so one flaky asset never blocks the entire Service Worker
      Promise.allSettled(
        SHELL_ASSETS.map((asset) =>
          fetch(asset, { cache: 'no-cache' })
            .then((res) => (isCacheableResponse(res) ? cache.put(asset, res.clone()) : null))
            .catch(() => null)
        )
      )
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() =>
        self.clients.matchAll({ type: 'window' }).then((clients) => {
          clients.forEach((client) => client.postMessage({ type: 'SW_UPDATED', cache: CACHE_NAME }));
        })
      )
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }

  // Never cache Apps Script or non-allowlisted external hosts
  const isSameOrigin = url.origin === self.location.origin;
  const isAllowedCdn = CDN_HOSTS.has(url.hostname);
  if (!isSameOrigin && !isAllowedCdn) return;

  // Network-first for HTML navigation so GitHub Pages updates appear immediately, fallback to cache offline
  if (isSameOrigin && (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/'))) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (isCacheableResponse(res)) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // Stale-while-revalidate for same-origin static assets & CDN libraries (Tailwind, Chart.js, Lucide, Fonts)
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (isCacheableResponse(res)) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached || Response.error());

      return cached || networkFetch;
    })
  );
});
