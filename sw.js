// İnternet yokken de çalışsın: önce ağdan en yeni sürümü ister, olmazsa kayıtlı kopyayı açar.
const AD = 'killteam-7';
const DOSYALAR = ['./', 'index.html', 'stil.css', 'yazitipi.css', 'veri-genel.js', 'veri-1.js', 'veri-2.js', 'veri-3.js', 'cevrimici.js', 'uygulama.js', 'manifest.json', 'ikon-192.png', 'ikon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(AD).then((c) => c.addAll(DOSYALAR.map((d) => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('killteam-') && x !== AD).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then((r) => { if (r.ok) { const k = r.clone(); caches.open(AD).then((c) => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request).then((r) => r || caches.match(e.request, { ignoreSearch: true })).then((r) => r || caches.match('index.html'))));
});
