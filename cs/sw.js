/* Service worker cangkang Customer Service Umayumcha (folder cs/).
   Hanya menyimpan file cangkang (halaman ini dan manifest) supaya ikon di layar utama terbuka cepat.
   Data aplikasi tetap diambil langsung dari Google Apps Script (beda origin, tidak disentuh service worker).
   Cache diberi awalan "cs-cangkang-" supaya tidak bercampur dengan cache Monitoring Supervisor di domain yang sama. */
var VERSI = 'cs-cangkang-v1';
var FILE = ['./', './index.html', './manifest.webmanifest'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSI).then(function (c) { return c.addAll(FILE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('cs-cangkang-') === 0 && k !== VERSI; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.indexOf('/cs/') === -1) return;
  if (req.mode === 'navigate') {
    /* halaman: coba jaringan dulu (selalu versi terbaru), kalau offline pakai salinan */
    e.respondWith(fetch(req).then(function (r) {
      var salin = r.clone(); caches.open(VERSI).then(function (c) { c.put('./index.html', salin); });
      return r;
    }).catch(function () { return caches.match('./index.html'); }));
    return;
  }
  /* manifest: dari cache, diperbarui di belakang */
  e.respondWith(caches.match(req).then(function (ada) {
    var baru = fetch(req).then(function (r) { var s = r.clone(); caches.open(VERSI).then(function (c) { c.put(req, s); }); return r; }).catch(function () { return ada; });
    return ada || baru;
  }));
});
