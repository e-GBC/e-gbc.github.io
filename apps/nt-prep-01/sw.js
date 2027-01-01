const CACHE_NAME = 'nt-prep-01-v6';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './maps/map-2-1.png',
  './maps/map-2-2.png',
  './maps/map-2-3.png',
  './img/l1-p1-cover.jpg',
  './img/l1-p2-pastoral-letters.jpg',
  './img/l1-p4-canon-anchor.jpg',
  './img/l1-p5-dream-vs-reality.jpg',
  './img/l1-p7-hellenization.jpg',
  './img/l1-p8-antiochus-crisis.jpg',
  './img/l1-p9-maccabees.jpg',
  './img/l1-p10-three-strategies.jpg',
  './img/l1-p11-pompey.jpg',
  './img/l1-p12-messiah-contrast.jpg'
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
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
