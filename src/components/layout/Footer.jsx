import { Link } from 'react-router-dom';
import { Compass, Instagram, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#242722]/10 bg-[#123B2A] text-[#F7F4EC]">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#C9A96E]/15" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <img
                src="./images/logo.png"
                alt="Logo Kreasi Nusantara"
                className="h-9 w-9 rounded-lg bg-white/95 p-0.5 object-contain"
              />
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-[#F7F4EC]">
                  KREASI NUSANTARA
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9A96E]">
                  Ekraf Sulawesi Selatan
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#F7F4EC]/75">
              Platform kurasi dan penemuan ekonomi kreatif lokal yang menghubungkan
              karya UMKM, pengrajin, dan seniman Makassar serta Sulawesi Selatan
              dengan masyarakat luas.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#F7F4EC]/20 text-[#F7F4EC]/80 transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
                aria-label="Instagram Kreasi Nusantara"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="mailto:halo@kreasinusantara.id"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#F7F4EC]/20 text-[#F7F4EC]/80 transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
                aria-label="Email Kreasi Nusantara"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigasi */}
          <div>
            <h3 className="font-display text-base font-semibold text-[#C9A96E]">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F4EC]/80">
              <li>
                <Link to="/" className="transition hover:text-[#C9A96E]">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/explore" className="transition hover:text-[#C9A96E]">
                  Jelajahi Produk
                </Link>
              </li>
              <li>
                <Link to="/creators" className="transition hover:text-[#C9A96E]">
                  Direktori Kreator
                </Link>
              </li>
              <li>
                <Link to="/map" className="transition hover:text-[#C9A96E]">
                  Peta Persebaran UMKM
                </Link>
              </li>
              <li>
                <Link to="/recommendations" className="transition hover:text-[#C9A96E]">
                  Rekomendasi Untukmu
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-[#C9A96E]">
                  Tentang Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Kategori */}
          <div>
            <h3 className="font-display text-base font-semibold text-[#C9A96E]">
              Kategori Kreatif
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F4EC]/80">
              <li>
                <Link
                  to="/explore?category=Kuliner"
                  className="transition hover:text-[#C9A96E]"
                >
                  Kuliner Nusantara
                </Link>
              </li>
              <li>
                <Link
                  to="/explore?category=Fesyen"
                  className="transition hover:text-[#C9A96E]"
                >
                  Fesyen &amp; Wastra
                </Link>
              </li>
              <li>
                <Link
                  to="/explore?category=Kriya"
                  className="transition hover:text-[#C9A96E]"
                >
                  Kriya &amp; Kerajinan
                </Link>
              </li>
              <li>
                <Link
                  to="/explore?category=Seni"
                  className="transition hover:text-[#C9A96E]"
                >
                  Seni &amp; Budaya Visual
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="font-display text-base font-semibold text-[#C9A96E]">
              Hubungi Kami
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F7F4EC]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A96E]" />
                <span>Kawasan Ekonomi Kreatif, Jl. Somba Opu, Makassar, Sulawesi Selatan</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C9A96E]" />
                <span>+62 812-4100-1101</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C9A96E]" />
                <span>halo@kreasinusantara.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#F7F4EC]/15 pt-8 text-xs text-[#F7F4EC]/65 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} KREASI NUSANTARA. Seluruh hak cipta dilindungi.</p>
          <p>Dikembangkan untuk Workshop Vibe Coding Ekonomi Kreatif (Ekraf).</p>
        </div>
      </div>
    </footer>
  );
}
