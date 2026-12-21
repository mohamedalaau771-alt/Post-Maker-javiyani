// Offline support: keeps the app working without internet.
const CACHE = 'javiyani-v11';   // change the number after updating files
const FILES = ['./', 'index.html', 'frame.png', 'shade.png', 'maumoon.otf', 'mvmag.otf', 'akveli-light.otf', 'akveli-regular.otf', 'akveli-bold.otf', 'manifest.json',
  'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener('fetch', e => {
  if (new URL(e.request.url).origin !== self.location.origin) return; // AI model etc: let the browser handle it
  // network first, so updates show; cache when offline
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request)));
});
