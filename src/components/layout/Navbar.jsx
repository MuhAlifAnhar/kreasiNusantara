import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Menu,
  X,
  Heart,
  Sparkles,
  Compass,
  ShoppingBag,
  ClipboardList,
  Scale,
  User,
  ChevronDown,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NAV_LINKS = [
  { to: '/', label: 'Beranda' },
  { to: '/explore', label: 'Produk' },
  { to: '/creators', label: 'Kreator' },
  { to: '/cultural-stories', label: 'Jejak Budaya' },
  { to: '/map', label: 'Peta UMKM' },
];

const EXPLORE_MENU = [
  { to: '/collections', label: 'Koleksi Pilihan' },
  { to: '/product-finder', label: 'Product Finder' },
  { to: '/creative-route', label: 'Jelajah Rute Kreatif' },
  { to: '/recommendations', label: 'Rekomendasi Pintar' },
  { to: '/following', label: 'Kreator Diikuti' },
  { to: '/local-explorer', label: 'Local Explorer' },
  { to: '/about', label: 'Tentang Kami' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const { favorites, cartCount, comparison } = useApp();

  return (
    <header className="sticky top-0 z-40 border-b border-[#242722]/10 bg-[#F7F4EC]/85 shadow-xs backdrop-blur-lg transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Kreasi Nusantara Beranda"
        >
          <img
            src="./images/logo.png"
            alt="Logo Kreasi Nusantara"
            className="h-9 w-9 rounded-lg object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight text-[#123B2A]">
              KREASI NUSANTARA
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#C66B45]">
              Ekraf Sulawesi Selatan
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi Utama">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#123B2A]/10 text-[#123B2A] font-semibold'
                    : 'text-[#242722]/80 hover:bg-[#123B2A]/5 hover:text-[#123B2A]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          {/* Dropdown Eksplorasi */}
          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen(!moreOpen)}
              className="flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-[#242722]/80 hover:bg-[#123B2A]/5 hover:text-[#123B2A]"
            >
              <span>Eksplorasi</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {moreOpen && (
              <div className="absolute left-0 top-full w-52 rounded-2xl border border-[#242722]/10 bg-white p-2 shadow-xl">
                {EXPLORE_MENU.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMoreOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-3 py-2 text-xs font-medium transition ${
                        isActive
                          ? 'bg-[#123B2A] text-[#F7F4EC]'
                          : 'text-[#242722] hover:bg-[#F7F4EC]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <Link
            to="/compare"
            className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#242722]/15 bg-white/80 text-[#242722] transition hover:border-[#123B2A] hover:text-[#123B2A]"
            title="Bandingkan Produk"
            aria-label="Bandingkan Produk"
          >
            <Scale className="h-4 w-4 text-[#123B2A]" />
            {comparison.length > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C9A96E] px-1 text-[10px] font-bold text-[#123B2A]">
                {comparison.length}
              </span>
            )}
          </Link>

          <Link
            to="/account"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#242722]/15 bg-white/80 text-[#242722] transition hover:border-[#123B2A] hover:text-[#123B2A]"
            title="Akun Saya"
            aria-label="Akun Saya"
          >
            <User className="h-4 w-4 text-[#123B2A]" />
          </Link>

          <Link
            to="/recommendations"
            className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#242722]/15 bg-white/80 text-[#242722] transition hover:border-[#C66B45] hover:text-[#C66B45]"
            title="Favorit & Rekomendasi"
            aria-label="Favorit & Rekomendasi"
          >
            <Heart className="h-4 w-4 text-[#C66B45]" />
            {favorites.length > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C66B45] px-1 text-[10px] font-bold text-white">
                {favorites.length}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#242722]/15 bg-white/80 text-[#242722] transition hover:border-[#123B2A] hover:text-[#123B2A]"
            title="Keranjang Belanja"
            aria-label="Keranjang Belanja"
          >
            <ShoppingBag className="h-4 w-4 text-[#123B2A]" />
            {cartCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#123B2A] px-1 text-[10px] font-bold text-[#F7F4EC]">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            to="/admin"
            className="ml-1 inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#123B2A] px-4 text-xs font-semibold text-[#F7F4EC] shadow-xs transition hover:bg-[#1B523B]"
          >
            <User className="h-3.5 w-3.5 text-[#C9A96E]" />
            <span>Admin</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to="/cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#242722]/15 bg-white/70 text-[#242722]"
            aria-label="Keranjang"
          >
            <ShoppingBag className="h-4 w-4 text-[#123B2A]" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#123B2A] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            to="/recommendations"
            className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#242722]/15 bg-white/70 text-[#242722]"
            aria-label="Favorit"
          >
            <Heart className="h-4 w-4 text-[#C66B45]" />
            {favorites.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C66B45] px-1 text-[10px] font-bold text-white">
                {favorites.length}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#242722]/15 bg-white/70 text-[#242722]"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#242722]/10 bg-[#F7F4EC] px-4 py-4 lg:hidden animate-fade-in">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#123B2A] text-[#F7F4EC]'
                      : 'text-[#242722] hover:bg-[#123B2A]/10'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/my-orders"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#242722] hover:bg-[#123B2A]/10"
            >
              Riwayat Pesanan
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-[#123B2A] px-4 py-2.5 text-sm font-semibold text-[#F7F4EC]"
            >
              <User className="h-4 w-4 text-[#C9A96E]" />
              <span>Admin</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
