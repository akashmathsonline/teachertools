/* ============================================
   TEACHER'S TOOLS — Service Worker (Network-First)
   ============================================ */

const CACHE_NAME = 'teacher-tools-v3';
const urlsToCache = [
  '/',
  '/index.html',
  '/assets/css/style.css?v=3',
  '/assets/js/akm-shell.js?v=3',
  '/assets/js/app.js',
  '/data/tools.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.map((name) => (name !== CACHE_NAME ? caches.delete(name) : null))
      )
    )
  );
  self.clients.claim();
});

// Network-first so CSS/HTML/JS updates appear immediately
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((networkRes) => {
        if (networkRes && networkRes.status === 200) {
          const clone = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return networkRes;
      })
      .catch(() => caches.match(event.request))
  );
});
