const CACHE = 'billeasy-v16';
const FILES = ['./', './index.html', './qrcode.js', './xlsx.full.min.js', './manifest.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  /* the PDF reader and guide files are kept too, but the app still installs if they are missing */
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(path => new Request(path, {cache:'reload'}))).then(() => Promise.all(['./pdf.min.js', './pdf.worker.min.js', './guide-hi.pdf', './guide-en.pdf'].map(f => c.add(f).catch(() => {}))))));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('billeasy-v') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).catch(() => caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch:true })).then(hit => hit || Response.error())));
});
