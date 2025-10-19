self.addEventListener('install', e => {
  e.waitUntil(caches.open('arkf-shell-v1').then(c=>c.addAll([
    '/app.css','/dashboard.html','/transactions.html','/auth-guard.js'
  ])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).catch(()=>caches.match('/dashboard.html'))));
});
