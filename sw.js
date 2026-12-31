const CACHE = 'mannequin-hb34ed892';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\.pack$/.test(u.pathname)) return;   // 動画のまとめは、要る部分だけを直に取りに行く
  if (/\.(js|bin)$/.test(u.pathname) && !/sw\.js$/.test(u.pathname)) e.respondWith(caches.open(CACHE).then(c => c.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.status === 200) c.put(e.request, n.clone()).catch(() => {}); return n; }))));
  else e.respondWith(fetch(e.request).then(n => { if (n.status === 200) { const cp = n.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)).catch(() => {}); } return n; }).catch(() => caches.match(e.request))); });
