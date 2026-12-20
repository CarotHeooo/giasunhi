/* Service Worker giúp Gia Sư Nhí hoạt động offline sau lần mở đầu tiên trên GitHub Pages */
const CACHE_NAME = 'giasunhi-l3-tin-cn-v14';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './js/storage.js',
  './js/ai-tutor.js',
  './js/app.js',
  './js/data/curriculum.js',
  './js/data/textbooks.js',
  './js/data/textbooks-extra.js',
  './js/data/subjects-p2.js',
  './js/data/world-p3.js',
  './js/data/quiz-bank-dot2.js',
  './assets/mascot-owl.png',
  './assets/world-banner.png',
  './assets/share-cover.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
