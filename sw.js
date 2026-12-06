// Service Worker for offline support
const CACHE_NAME = 'flashcard-v2-v5';
const urlsToCache = [
  '/',
  '/index.html',
  '/style.css',
  '/src/main.js',
  '/src/state.js',
  '/src/scheduler.js',
  '/src/api.js',
  '/src/tts.js',
  '/src/ui.js',
  '/src/events.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
  self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached or fetch
        return response || fetch(event.request).then((fetchResponse) => {
          // Cache new requests
          if (fetchResponse.ok) {
            const responseClone = fetchResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return fetchResponse;
        });
      })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) return caches.delete(name);
        })
      );
    })
  );
  self.clients.claim();
});