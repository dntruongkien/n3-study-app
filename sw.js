const CACHE_NAME = 'n3-pdf-study-v22';
const CORE_ASSETS = [
  './',
  './index.html',
  './practice.html',
  './data_extra_more.js',
  './extension.js',
  './app.js',
  './manifest.json',
  './data_goi_u1.js',
  './data_goi_u2.js',
  './data_goi_u3.js',
  './data_kanji_w1.js',
  './data_kanji_w2.js',
  './data_kanji_w3.js',
  './data_kanji_mnemonics.js',
  './data_kanji_review.js',
  './data_quiz_words.js',
  './data_quiz_words_goi.js',
  './data_bunpou_u1.js',
  './data_bunpou_u2.js',
  './data_bunpou_u3.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith('n3-pdf-study-') && k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (new URL(event.request.url).pathname.includes('/api/')) return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
