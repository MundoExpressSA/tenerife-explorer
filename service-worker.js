const CACHE = 'tenerife-v2';
const ASSETS = [
  './index.html',
  './css/styles.css',
  './js/data.js',
  './js/translator-data.js',
  './js/components.js',
  './js/app.js',
  './js/pages/home.js',
  './js/pages/places.js',
  './js/pages/restaurants.js',
  './js/pages/events.js',
  './js/pages/translator.js',
  './js/pages/forum.js',
  './js/pages/emergency.js',
  './js/pages/assistant.js',
  './js/pages/itinerary.js',
  './manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE).map(k => caches.delete(k))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).catch(() => new Response('Offline', { status: 503 })))
  );
});
