const CACHE_NAME = 'n3-pdf-study-v21';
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
  './data_bunpou_u1.js',
  './data_bunpou_u2.js',
  './data_bunpou_u3.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS.map((url) => new Request(url, {cache: 'reload'}))))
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

// The page's own memory cache also honours max-age, so relabel the response too.
function alwaysRevalidate(res) {
  if (res.status !== 200 || res.redirected) return res;
  const headers = new Headers(res.headers);
  headers.set('Cache-Control', 'no-cache');
  return new Response(res.body, {status: res.status, statusText: res.statusText, headers});
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (new URL(event.request.url).pathname.includes('/api/')) return;
  // GitHub Pages lets browsers reuse files for 10 minutes; revalidate our own files so updates show at once.
  const sameOrigin = new URL(event.request.url).origin === self.location.origin;
  event.respondWith(
    (sameOrigin ? fetch(event.request, {cache: 'no-cache'}).then(alwaysRevalidate) : fetch(event.request))
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
