// Service Worker - 离线缓存
const CACHE_NAME = 'namecard-v1';
const ASSETS = [
  '/namecard-demo/',
  '/namecard-demo/index.html',
  '/namecard-demo/manifest.json',
  '/namecard-demo/icon-192.png',
  '/namecard-demo/icon-512.png'
];

// 安装时预缓存
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

// 激活时清理旧缓存
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// 请求拦截：缓存优先，离线兜底
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
