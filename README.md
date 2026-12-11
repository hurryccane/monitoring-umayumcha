# Monitoring Supervisor Umayumcha — cangkang aplikasi (PWA)

Halaman ini membungkus web app Google Apps Script **Monitoring Supervisor** dalam satu bingkai layar penuh,
supaya bisa dipasang di layar utama HP seperti aplikasi (ikon logo Umayumcha, mode standalone,
tanpa banner Google). Data tetap diproses Google Apps Script; repo ini tidak menyimpan data apa pun.

- `index.html` — bingkai aplikasi + layar muat berlogo + pesan offline
- `manifest.webmanifest` — nama, ikon, warna, mode standalone
- `sw.js` — service worker: menyimpan file bingkai agar cepat dibuka

Jika link aplikasi Apps Script (`/exec`) berubah, ganti atribut `data-src` iframe di `index.html`.
