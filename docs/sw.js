const CACHE = 'bio-path-1798510554021'
const FILES = ["./icon-180.png","./icon-512.png","./index.html","./manifest.webmanifest","./assets/index-B3PCfQN9.css","./assets/index-C0ib7_ZS.js"]
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())))
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return
  e.respondWith(
    e.request.mode === 'navigate'
      ? fetch(e.request).catch(() => caches.match('./index.html'))
      : caches.match(e.request).then((hit) => hit || fetch(e.request)),
  )
})
