GLOWBEAUTY STORE - DIGITAL STORE & ORDER MANAGEMENT

CARA MENJALANKAN
1. Extract file ZIP.
2. Buka folder glowbeauty_store.
3. Klik dua kali index.html atau buka melalui browser.
4. Pastikan koneksi internet aktif untuk memuat gambar, Google Fonts, dan jQuery CDN.

HALAMAN
- index.html       : Beranda
- katalog.html     : Katalog, pencarian, filter, dan pengurutan produk
- keranjang.html   : Keranjang belanja dan form pemesanan

STRUKTUR
- css/style.css    : Seluruh styling dan responsive layout
- js/products.js   : Data produk berbentuk object, format rupiah, LocalStorage
- js/main.js       : Render produk, pencarian, filter, sorting, event listener
- js/cart.js       : Keranjang, kuantitas, validasi checkout, penyimpanan pesanan

FITUR PEMBELAJARAN YANG DIIMPLEMENTASIKAN
- HTML5 Semantic Elements: header, nav, main, section, article, aside, footer.
- CSS responsive menggunakan media query.
- JavaScript function: formatRupiah(), getCart(), renderProducts(), renderCart(), dll.
- Selection: if/else dan filter kondisi.
- Looping: map(), forEach(), reduce().
- Object: setiap produk dan data pesanan berupa object.
- DOM: getElementById(), querySelectorAll(), innerHTML, textContent.
- EventListener: click, input, change, submit.
- jQuery: toggle menu mobile dan animasi scroll ke form checkout.
- Validasi form: nama, nomor WhatsApp, alamat, dan metode pembayaran.
- LocalStorage: menyimpan keranjang dan pesanan terakhir.

CATATAN
Project ini adalah front-end simulasi. Belum terhubung ke database, payment gateway, atau layanan pengiriman.
jQuery dan Google Fonts menggunakan CDN sehingga memerlukan koneksi internet.

UPDATE LOGIN: login.html untuk login, register.html untuk daftar, js/login.js untuk validasi autentikasi, js/auth.js untuk proteksi halaman dan logout. Akun demo tersimpan di LocalStorage. Ini bukan autentikasi aman untuk produksi; gunakan backend dan hashing password untuk website sungguhan.
