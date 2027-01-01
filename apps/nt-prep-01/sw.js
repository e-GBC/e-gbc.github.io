const CACHE_NAME = 'nt-prep-01-v7';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './maps/map-2-1.png',
  './maps/map-2-2.png',
  './maps/map-2-3.png',
  './img/v2/l1_p10_1_menorah.jpg',
  './img/v2/l1_p10_2_civilwar.jpg',
  './img/v2/l1_p11_1_assimilate.jpg',
  './img/v2/l1_p11_2_rebel.jpg',
  './img/v2/l1_p11_3_torah.jpg',
  './img/v2/l1_p12_pompey_right.jpg',
  './img/v2/l1_p1_cover.jpg',
  './img/v2/l1_p2_1_church.jpg',
  './img/v2/l1_p2_2_ot.jpg',
  './img/v2/l1_p2_3_gentile.jpg',
  './img/v2/l1_p3_1_church_family.jpg',
  './img/v2/l1_p3_2_author_bridge.jpg',
  './img/v2/l1_p5_1_assyria.jpg',
  './img/v2/l1_p5_2_babylon.jpg',
  './img/v2/l1_p5_3_cyrus.jpg',
  './img/v2/l1_p5_4_rebuild.jpg',
  './img/v2/l1_p8_hellenization_right.jpg',
  './img/v2/l1_p9_1_bribe.jpg',
  './img/v2/l1_p9_2_steal.jpg',
  './img/v2/l1_p9_3_rumor.jpg',
  './img/v2/l1_p9_4_riot.jpg',
  './img/v2/l1_p9_5_crackdown.jpg',
  './img/v2/map_1_alexander_card.jpg',
  './img/v2/map_2_divided_card.jpg',
  './img/v2/map_3_hasmonean_card.jpg',
  './img/v2/map_4_roman_card.jpg',
  './img/v2/p13_messiah_contrast.jpg',
  './img/v2/p4_left_false_teacher_scissors.jpg',
  './img/v2/p4_right_canon_elders.jpg',
  './img/v2/p6_second_temple_weeping.jpg'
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
