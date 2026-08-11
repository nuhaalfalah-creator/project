MEGA KITCHEN SET - WEBSITE PREMIUM
==================================

Versi ini sudah dirapikan agar lebih mudah diedit dan dipelihara.

STRUKTUR FOLDER
---------------
/
|-- index.html                  Halaman utama
|-- kitchen-set.html            Layanan Kitchen Set
|-- interior.html               Layanan interior lainnya
|-- portfolio.html              Portfolio 8 project asli
|-- material.html               Informasi material
|-- cara-pemesanan.html         Proses pemesanan 6 tahap
|-- artikel.html                Daftar artikel
|-- tentang.html                Tentang Mega Kitchen Set
|-- area-layanan.html           Area layanan
|-- kontak.html                 Halaman kontak (tidak ditampilkan di menu utama)
|
|-- artikel/                    Halaman detail artikel
|
|-- assets/
|   |-- css/style.css           Semua CSS website
|   |-- js/main.js              Semua JavaScript website
|   |-- logo.svg                Logo
|   |-- images/                 Foto project
|
|-- favicon.svg
|-- sitemap.xml
|-- robots.txt
|-- .htaccess

BAGIAN YANG PALING SERING DIUBAH
--------------------------------

1. NOMOR WHATSAPP
   Buka: assets/js/main.js
   Cari:
       whatsappNumber: "6285716021098"
   Ganti dengan nomor WhatsApp tujuan menggunakan format internasional
   tanpa tanda + dan tanpa spasi.

2. FOTO PORTFOLIO
   Folder:
       assets/images/
   File project-1.jpg sampai project-8.jpg dapat diganti dengan foto baru.
   Sebaiknya gunakan nama file yang sama agar HTML tidak perlu diubah.

3. LOGO
   Ganti:
       assets/logo.svg

4. WARNA WEBSITE
   Buka:
       assets/css/style.css
   Bagian paling atas berisi CSS variables:
       --ink
       --paper
       --cream
       --gold
       --white
       --muted
       --line
   Mengubah nilai di sana akan mengubah warna utama website.

5. FONT
   Font utama menggunakan Google Fonts:
       DM Sans
       Playfair Display
   Pengaturannya ada di bagian @import pada style.css.

6. GALERI EKSTERNAL
   Menu Galeri mengarah ke:
       https://www.megakitchenset.com/p/gallery.html
   Jika URL berubah, cari URL tersebut pada file HTML lalu ganti.

7. PROSES PEMESANAN
   Buka:
       cara-pemesanan.html
   Enam tahap berada di dalam class:
       process-grid
   Urutannya:
       01 Survey & Pengukuran
       02 Desain & Estimasi Harga
       03 Persetujuan & DP 50%
       04 Pengerjaan / Fabrikasi
       05 Pengiriman & Pemasangan
       06 Serah Terima & Pelunasan

8. ARTIKEL
   Daftar artikel:
       artikel.html
   Detail artikel berada di:
       artikel/

CARA UPLOAD KE HOSTING
----------------------
1. Backup website yang sedang online.
2. Extract ZIP ini di komputer.
3. Upload seluruh isi folder ke public_html.
4. Pastikan index.html berada langsung di public_html.
5. Bersihkan cache browser dengan Ctrl + F5.

CATATAN
-------
- Website menggunakan HTML, CSS, JavaScript dan asset lokal.
- Tidak membutuhkan database untuk halaman statis.
- Tombol WhatsApp menggunakan JavaScript.
- Galeri eksternal dibuka pada tab baru.
- Menu Kontak tidak ditampilkan pada navigasi utama.
