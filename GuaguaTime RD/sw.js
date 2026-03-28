/* sw.js — Service Worker para caché offline (PWA ligera) */
const CACHE  = 'guaguatime-v2';
const ASSETS = [
  './', './index.html',
  './css/main.css',
  './js/data.js', './js/i18n.js', './js/storage.js',
  './js/router.js', './js/map.js', './js/ui.js', './js/app.js',
  './data/sectors.json', './data/connections.json',
  './data/conditions.json', './data/i18n.json',
  './manifest.json'
];

self.addEventListener('install',  e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch',     e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));
