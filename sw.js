// Saves every game file on the phone, then always plays from there. The build fills in the file list and build name below.
const FILES = ["assets/atlas-DfRGrWRv.png","assets/craft-DOjWzXH2.webp","assets/farm-DdxzNUVE.webp","assets/index-CKm-2ZZi.css","assets/index-CcACdlbn.js","assets/menu-RWW7CvE4.webp","assets/nunito-latin-600-normal-Br8yIETf.woff2","assets/nunito-latin-600-normal-Cd0eNu1l.woff","assets/nunito-latin-800-normal-D-J0wlBY.woff","assets/nunito-latin-800-normal-Dz8SOQK_.woff2","assets/nunito-latin-900-normal-BVB1fGs6.woff2","assets/nunito-latin-900-normal-CVn49sIn.woff","assets/river-yJqxapjY.webp","assets/street-dry-COEbRjxI.webp","assets/street-storm-CveNfIXw.webp","assets/street-sunny-DCTiNytF.webp","icons/apple-touch-icon.png","icons/favicon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","index.html","licences/nunito.txt","licences/phaser.txt","manifest.webmanifest"];
const HOME = 'tall-little-farm|' + self.registration.scope + '|';
const CACHE = HOME + '1.3.0-9c1ac14d49';
const full = f => new URL(f, self.registration.scope).href;
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(full(f), { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(HOME) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  const key = e.request.mode === 'navigate' ? full('index.html') : u.origin + u.pathname;
  e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(r => r || fetch(e.request)));
});
self.addEventListener('message', e => {
  if (e.data?.type === 'update') self.skipWaiting();
  if (e.data?.type === 'check') e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.match(full(f))))).then(rs => e.source.postMessage({ type: 'saved', all: rs.every(Boolean) })));
});
