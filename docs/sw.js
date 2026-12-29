const CACHE = 'bio-path-1798511582628'
const FILES = ["./icon-180.png","./icon-512.png","./index.html","./manifest.webmanifest","./assets/index-CJsW6u0G.js","./assets/index-CxqKHusg.css","./assets/node.browser-ETRQSJ0y.js","./assets/node.browser-L6rabo6X.js","./assets/node.browser-xeDuzJSh.js","./assets/sdk-ChD2FvTD.js"]
// cache: 'reload' skips the browser's own cache, which can hold an old page for ten minutes.
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))))
// A new version waits here until the Update button asks for it.
self.addEventListener('message', (e) => e.data === 'update' && self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return
  e.respondWith(
    caches.open(CACHE)
      .then((c) => c.match(e.request.mode === 'navigate' ? './index.html' : e.request))
      .then((hit) => hit || fetch(e.request)),
  )
})
