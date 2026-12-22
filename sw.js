const CACHE = 'elemental-ward-v2';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './sw.js',
  './icon-512.svg',
  './icon-512.png',
  './icon-512-maskable.png'
];
const AFRAME_URL = 'https://aframe.io/releases/1.6.0/aframe.min.js';

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
    let timeout;
    try {
      const controller = new AbortController();
      timeout = setTimeout(() => controller.abort(), 8000);
      const response = await fetch(AFRAME_URL, { mode: 'no-cors', signal: controller.signal });
      if (response.ok || response.type === 'opaque') await cache.put(AFRAME_URL, response);
    } catch (error) {
      console.warn('A-Frame was not cached; the first load needs a network connection.', error);
    } finally {
      clearTimeout(timeout);
    }
  })());
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (request.url === AFRAME_URL) {
    event.respondWith(caches.match(AFRAME_URL).then((cached) => cached || fetch(request).then((response) => {
      if (response.ok || response.type === 'opaque') {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(AFRAME_URL, copy));
      }
      return response;
    })));
    return;
  }
  if (new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy));
      }
      return response;
    }))
  );
});
