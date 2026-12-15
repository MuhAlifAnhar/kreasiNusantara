# Product Requirements Document (PRD) — Terbaru
## KREASI NUSANTARA — Local Creative Economy Marketplace & Discovery Platform

---

## 1. Ringkasan Eksekutif
**KREASI NUSANTARA** adalah platform digital berbasis web (*frontend-only* SPA) yang mempromosikan, memperkenalkan, dan menghubungkan produk ekonomi kreatif lokal (UMKM, pengrajin, seniman, dan kreator) di Makassar dan Sulawesi Selatan dengan calon pembeli.

Platform ini dikembangkan untuk kompetisi **Workshop Vibe Coding Ekonomi Kreatif (Ekraf)** dengan menggabungkan empat kekuatan utama:
1. **DISCOVERY** — Memudahkan masyarakat menemukan produk lokal.
2. **CULTURE** — Memperkenalkan cerita dan identitas budaya di balik karya.
3. **CONNECTION** — Menghubungkan pembeli dengan kreator lokal.
4. **INSIGHT** — Menyajikan informasi dan visualisasi potensi ekonomi kreatif.

---

## 2. Arsitektur & Teknologi
- **Frontend Framework**: React.js (Vite) + JavaScript (ES6+)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM (`HashRouter` untuk kompatibilitas GitHub Pages & Vercel)
- **Ikonografi**: Lucide React
- **Peta Interaktif**: Leaflet + OpenStreetMap
- **Penyimpanan Data**: `LocalStorage` (satu lapisan data terpadu di `AppContext` tanpa backend/database eksternal)
- **Aset & Branding**: Logo resmi di `public/images/logo.png` (Navbar, Footer, Admin Sidebar, Login, Favicon)

---

## 3. Spesifikasi Fitur Lengkap

### A. Halaman Publik & Discovery
1. **Beranda (`/`)**: Hero editorial dengan kolase 4 foto produk dinamis dari katalog, 4 pilar kategori (*Kuliner, Fesyen, Kriya, Seni*), produk unggulan, kreator lokal, preview peta UMKM, statistik dampak, dan CTA.
2. **Jelajahi Produk (`/explore`)**: Katalog 24+ produk dengan pencarian real-time, filter kategori, lokasi (5 wilayah), rentang harga, sorting, *load more*, dan *empty state*.
3. **Detail Produk (`/product/:id`)**: Galeri foto, *Cerita di Balik Karya*, tautan **Kenali Cerita Budayanya**, tombol **Tambah ke Keranjang**, **Bandingkan**, **WhatsApp**, **Favorit**, **Bagikan**, serta section **Ulasan Pembeli**.
4. **Direktori & Detail Kreator (`/creators`, `/creator/:id`)**: Pencarian & filter kreator, tombol **Follow / Following**, profil lengkap usaha, serta daftar produk.
5. **Peta Persebaran UMKM (`/map`)**: Peta interaktif Leaflet + OpenStreetMap dengan marker kustom, popup info, filter kategori, dan sinkronisasi klik daftar usaha.
6. **Rekomendasi Pintar (`/recommendations`)**: Rekomendasi personal berbasis skor interaksi `LocalStorage`, pilihan editor, produk populer, terbaru, dan filter lokasi.
7. **Tentang Kami (`/about`)**: Visi, misi, dan pilar inovasi platform.

### B. 10 Fitur Lanjutan (Advanced Features)
1. **Product Comparison (`/compare`)**: Membandingkan hingga 3 produk berdampingan (harga, lokasi, pelaku usaha, deskripsi, cerita) dengan badge di Navbar.
2. **AI-Like Product Finder (`/product-finder`)**: Kuis interaktif 5 tahap dengan algoritma scoring berbasis JavaScript dan persentase kecocokan.
3. **Jejak Budaya (`/cultural-stories`, `/cultural-stories/:id`)**: Cerita budaya mendalam (filosofi, bahan, proses, tradisi) yang terhubung ke produk & kreator terkait.
4. **Product Reviews & Ratings**: Ulasan pembeli 1–5 bintang pada detail produk (memisahkan *Ulasan Demo* dan *Ulasan Pengguna*).
5. **Follow Kreator Favorit (`/following`)**: Mengikuti kreator lokal, melihat karya terbaru mereka, dan menerima notifikasi produk baru.
6. **Jelajah Rute Kreatif (`/creative-route`)**: Perencana rute kunjungan UMKM di peta Leaflet, tautan navigasi Google Maps, serta simpan/muat rute di `LocalStorage`.
7. **Personal User Dashboard (`/account`)**: *My Creative Journey* (ringkasan aktivitas, Wishlist, *Recently Viewed*, riwayat pesanan, dan edit nama profil lokal).
8. **Gamifikasi Local Explorer Challenge (`/local-explorer`)**: Sistem poin anti-duplikasi, level pengguna, lencana pencapaian, dan riwayat poin.
9. **Curated Collections (`/collections`, `/collections/:slug`)**: Koleksi tematik produk lokal (*Oleh-Oleh Khas Makassar, Pesona Tenun, Kerajinan Tangan, Karya Seni*).
10. **Creative Economy Insights (`/admin/insights`)**: Analitik distribusi produk per kategori, UMKM per wilayah, dan aktivitas pengguna pada browser.

### C. Keranjang, Checkout & Riwayat Pesanan
- **Keranjang Belanja (`/cart`)**: Tambah/kurang jumlah, hapus item, hitung subtotal & total, dan *empty state*.
- **Checkout (`/checkout`)**: Formulir pembeli & alamat, ringkasan pesanan + biaya pengiriman simulasi, pilihan metode pembayaran simulasi (*Transfer Bank, QRIS, COD*), dan validasi form.
- **Konfirmasi Pesanan (`/order-success/:orderId`)** & **Riwayat Pesanan (`/my-orders`)**: Tersinkronisasi langsung dengan status pesanan dari Admin.

### D. Admin Dashboard (`/admin/*`)
Akses melalui tombol **Admin** pada Navbar (`/admin/login`):
- **MAIN**: Dashboard Overview (`/admin/dashboard`), Insight Ekraf (`/admin/insights`)
- **CATALOG**: Manajemen Produk (`/admin/products`), Kreator (`/admin/creators`), Kategori (`/admin/categories`), Koleksi (`/admin/collections`)
- **CONTENT**: Manajemen Artikel (`/admin/articles`), Cerita Budaya (`/admin/stories`)
- **COMMUNITY**: Manajemen Ulasan (`/admin/reviews`)
- **TRANSACTION**: Manajemen Pesanan (`/admin/orders`)

---

## 4. Identitas Visual
- **Palet Warna**: Deep Forest Green (`#123B2A`), Warm Cream (`#F7F4EC`), Terracotta (`#C66B45`), Charcoal (`#242722`), Muted Gold (`#C9A96E`).
- **Tipografi**: *Playfair Display* (Display) & *Plus Jakarta Sans* (Interface).

---

## 5. Batasan Sistem (Frontend-Only)
- Seluruh data CRUD, keranjang, checkout, ulasan, dan autentikasi admin berjalan di sisi browser menggunakan `LocalStorage` tanpa backend/database eksternal.
- Autentikasi admin bersifat demonstrasi dan tidak ditujukan untuk lingkungan produksi.
