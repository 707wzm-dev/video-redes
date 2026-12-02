const CACHE_NAME = 'bobeda-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './img/pavo20pro1.webp',
  './img/pavo20pro2.webp',
  './img/pavo20pro3.webp',
  './img/radiomaster1.webp',
  './img/radiomaster2.webp',
  './img/radiomaster3.webp',
  './img/goggles1.webp',
  './img/goggles2.webp',
  './img/goggles3.webp'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
