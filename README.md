# KREASI NUSANTARA
**Local Creative Economy Marketplace & Discovery Platform**

Platform digital kurasi dan penemuan ekonomi kreatif lokal yang menghubungkan pelaku UMKM, pengrajin, seniman, dan kreator lokal di Makassar serta Sulawesi Selatan dengan calon pembeli.

Dibuat untuk kompetisi **Workshop Vibe Coding Ekonomi Kreatif (Ekraf)**.

## Teknologi
- **React.js + Vite** (Frontend SPA tanpa backend)
- **Tailwind CSS** (Desain editorial responsif)
- **React Router DOM** (`HashRouter` untuk kompatibilitas GitHub Pages & Vercel)
- **Lucide React** (Ikonografi)
- **Leaflet + OpenStreetMap** (Peta interaktif persebaran UMKM)
- **LocalStorage** (Penyimpanan favorit & preferensi rekomendasi)

## Fitur Utama
1. **Home / Landing Page**: Hero editorial, 4 kategori utama, produk unggulan, kreator lokal, preview peta, dan statistik dampak.
2. **Jelajahi Produk**: Katalog 24 produk UMKM dengan pencarian, filter kategori, lokasi, rentang harga, sorting, dan load more.
3. **Detail Produk**: Galeri foto, *Cerita di Balik Karya*, profil kreator, tombol WhatsApp langsung, favorit, dan bagikan.
4. **Direktori & Profil Kreator**: 12 profil pelaku usaha lengkap dengan cerita, lokasi, dan daftar produknya.
5. **Peta Persebaran UMKM**: Peta interaktif Leaflet dengan marker yang dapat diklik, popup info, filter kategori, dan sinkronisasi daftar usaha.
6. **Rekomendasi Pintar**: Rekomendasi personal berbasis interaksi & favorit yang tersimpan di `LocalStorage`.

## Instalasi & Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Untuk membuat build produksi:

```bash
npm run build
```

## Deployment

### GitHub Pages
Konfigurasi `base: './'` pada `vite.config.js` dan `HashRouter` pada `src/App.jsx` memastikan seluruh aset dan routing berjalan lancar di GitHub Pages.
1. Jalankan `npm run build`.
2. Push folder `dist` ke branch `gh-pages` atau aktifkan GitHub Actions untuk mem-publish folder `dist`.

### Vercel
File `vercel.json` sudah disiapkan. Hubungkan repositori ke Vercel, pilih framework **Vite**, dengan build command `npm run build` dan output directory `dist`.
