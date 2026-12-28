/* App de A1 Broker para inmobiliarias: guarda la página para que abra rápido.
   Siempre busca la versión nueva en internet; si no hay conexión, usa la guardada. */
const CACHE = 'a1-inmo-v12';
const BASE = ['/inmobiliarias/', '/assets/logo-a1-color.png', '/icono-a1.png', '/inmobiliarias/app-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then((res) => {
    if (res.ok) { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: true }).then((m) => m || caches.match('/inmobiliarias/'))));
});
