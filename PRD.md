# Product Requirements Document (PRD)
## KREASI NUSANTARA — Local Creative Economy Marketplace & Discovery Platform

---

## 1. Ringkasan Eksekutif
**KREASI NUSANTARA** adalah platform digital berbasis web (frontend-only SPA) yang dirancang untuk mempromosikan, memperkenalkan, dan menghubungkan produk ekonomi kreatif lokal (UMKM, pengrajin, seniman, dan kreator) di Makassar dan Sulawesi Selatan dengan calon pembeli.

Platform ini dikembangkan untuk kompetisi **Workshop Vibe Coding Ekonomi Kreatif (Ekraf)** dengan fokus pada kualitas UI/UX editorial, *cultural storytelling* (*Cerita di Balik Karya*), pemetaan spasial UMKM, sistem rekomendasi berbasis interaksi pengguna, simulasi keranjang & checkout, serta Admin Dashboard untuk pengelolaan konten.

---

## 2. Tujuan & Nilai Inovasi
1. **Local Discovery**: Memudahkan masyarakat menemukan produk kreatif berdasarkan wilayah/kecamatan di Sulawesi Selatan.
2. **Creator Visibility**: Memberikan etalase digital yang layak bagi pelaku UMKM dan kreator lokal.
3. **Cultural Storytelling**: Menyajikan narasi budaya dan proses pembuatan di balik setiap produk (*Cerita di Balik Karya*).
4. **Smart Recommendation**: Memberikan rekomendasi produk yang relevan berdasarkan riwayat interaksi dan favorit pengguna di `LocalStorage`.
5. **Local Economic Support**: Memfasilitasi koneksi langsung antara pembeli dan pelaku usaha melalui WhatsApp serta simulasi checkout.

---

## 3. Target Pengguna
- **Pengunjung / Calon Pembeli**: Masyarakat umum, wisatawan, dan kolektor yang mencari produk kuliner, fesyen, kriya, dan seni khas Sulawesi Selatan.
- **Pelaku UMKM / Kreator Lokal**: Pengrajin, penenun, petani kopi, pelaku kuliner, dan seniman yang ingin karyanya dikenal lebih luas.
- **Administrator / Kurator**: Pengelola platform yang melakukan kurasi produk, profil usaha, kategori, artikel, dan memantau status pesanan.

---

## 4. Arsitektur & Teknologi
- **Frontend Framework**: React.js (Vite) + JavaScript (ES6+)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM (`HashRouter` untuk kompatibilitas GitHub Pages & Vercel)
- **Ikonografi**: Lucide React
- **Peta Interaktif**: Leaflet + OpenStreetMap
- **Penyimpanan Data**: `LocalStorage` (sinkronisasi data antara halaman publik dan Admin Dashboard tanpa backend/database eksternal)
- **Deployment**: GitHub Pages (`base: './'`) dan Vercel (`vercel.json`)

---

## 5. Spesifikasi Fitur

### A. Halaman Publik (Pengunjung)
1. **Beranda (`/`)**: Hero section editorial, 4 pilar kategori (*Kuliner, Fesyen, Kriya, Seni*), produk unggulan, profil kreator lokal, preview peta persebaran UMKM, statistik dampak, dan CTA.
2. **Jelajahi Produk (`/explore`)**: Katalog 24+ produk dengan pencarian real-time, filter kategori, filter lokasi (5 wilayah), filter rentang harga, sorting (terbaru, harga terendah/tertinggi), *load more*, dan *empty state*.
3. **Detail Produk (`/product/:id`)**: Galeri foto, deskripsi, *Cerita di Balik Karya*, profil pelaku usaha, tombol **Tambah ke Keranjang**, tombol **WhatsApp**, tombol **Favorit**, dan tombol **Bagikan**.
4. **Direktori & Detail Kreator (`/creators`, `/creator/:id`)**: Pencarian dan filter kreator, profil lengkap usaha, alamat, tahun berdiri, kontak WhatsApp, serta daftar karya masing-masing usaha.
5. **Peta Persebaran UMKM (`/map`)**: Peta interaktif Leaflet + OpenStreetMap dengan marker kustom, popup informasi usaha, filter kategori, pencarian, dan sinkronisasi klik daftar usaha.
6. **Rekomendasi Pintar (`/recommendations`)**: Menampilkan produk favorit tersimpan, rekomendasi personal berbasis skor interaksi `LocalStorage`, pilihan editor, produk populer, terbaru, dan filter lokasi.
7. **Tentang Kami (`/about`)**: Visi, misi, dan pilar inovasi platform.

### B. Keranjang, Checkout & Riwayat Pesanan (Simulasi Frontend)
1. **Keranjang Belanja (`/cart`)**: Daftar produk terpilih, ubah jumlah (`+`/`-`), hapus item, hitung subtotal & total, *empty state*, dan tombol lanjut ke checkout.
2. **Checkout (`/checkout`)**: Formulir pembeli & alamat pengiriman, ringkasan pesanan + biaya pengiriman simulasi, pilihan metode pembayaran simulasi (*Transfer Bank, QRIS, COD*), validasi form, dan pembuatan nomor pesanan unik (`KN-YYYYMMDD-XXXX`).
3. **Konfirmasi Pesanan (`/order-success/:orderId`)**: Halaman sukses setelah checkout dengan detail ringkasan dan status `Menunggu Konfirmasi`.
4. **Riwayat Pesanan (`/my-orders`)**: Daftar pesanan yang pernah dibuat pada browser tersebut, tersinkronisasi dengan perubahan status dari Admin.

### C. Admin Dashboard (`/admin/*`)
1. **Admin Login (`/admin/login`)**: Autentikasi simulasi frontend berbasis `LocalStorage` dengan validasi form dan *show/hide password*.
2. **Dashboard Overview (`/admin/dashboard`)**: Kartu statistik (Total Produk, Pelaku Usaha, Kategori, Artikel), produk terbaru, pelaku usaha terbaru, *quick actions*, dan log aktivitas.
3. **Manajemen Produk (`/admin/products`)**: CRUD lengkap (Create, Read, Search, Filter, Update, Delete dengan dialog konfirmasi).
4. **Manajemen Pelaku Usaha (`/admin/creators`)**: CRUD lengkap termasuk koordinat peta dan foto profil/cover.
5. **Manajemen Kategori (`/admin/categories`)**: CRUD kategori dengan proteksi agar kategori yang masih digunakan produk tidak terhapus.
6. **Manajemen Artikel (`/admin/articles`)**: CRUD artikel dengan filter status `Draft` / `Published`.
7. **Manajemen Pesanan (`/admin/orders`)**: Melihat daftar & detail pesanan, mencari & memfilter status, mengubah status (`Menunggu Konfirmasi`, `Diproses`, `Dikirim`, `Selesai`, `Dibatalkan`), serta menghapus pesanan dengan konfirmasi.

---

## 6. Identitas Visual & Desain
- **Palet Warna**:
  - Deep Forest Green: `#123B2A`
  - Warm Cream: `#F7F4EC`
  - Terracotta: `#C66B45`
  - Charcoal: `#242722`
  - Muted Gold: `#C9A96E`
- **Tipografi**:
  - Display: *Playfair Display*
  - Interface: *Plus Jakarta Sans*

---

## 7. Batasan Sistem (Frontend-Only)
- Seluruh operasi CRUD, keranjang, checkout, dan autentikasi admin berjalan di sisi browser menggunakan `LocalStorage`.
- Data perubahan hanya tersimpan pada browser perangkat yang digunakan dan tidak tersinkronisasi lintas perangkat.
- Autentikasi admin bersifat demonstrasi dan tidak ditujukan untuk lingkungan produksi tanpa backend.
