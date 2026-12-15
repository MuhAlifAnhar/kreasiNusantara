import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  PackageOpen,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatRupiah, handleImageError } from '../utils/formatters';

export default function Cart() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
  } = useApp();

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center animate-fade-in">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EDE7D9] text-[#123B2A]">
          <PackageOpen className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold text-[#123B2A]">
          Keranjang Belanja Kosong
        </h1>
        <p className="mt-2 text-sm text-[#242722]/75">
          Belum ada karya lokal yang dipilih. Jelajahi produk ekonomi kreatif
          untuk mulai berbelanja.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-6 py-3 text-sm font-semibold text-[#F7F4EC] transition hover:bg-[#1B523B]"
          >
            <ShoppingBag className="h-4 w-4 text-[#C9A96E]" />
            <span>Jelajahi Produk</span>
          </Link>
          <Link
            to="/my-orders"
            className="inline-flex items-center gap-2 rounded-xl border border-[#242722]/20 bg-white px-6 py-3 text-sm font-semibold text-[#242722] transition hover:border-[#123B2A]"
          >
            <span>Lihat Riwayat Pesanan</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-in">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
            Keranjang Belanja
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
            Pilihan Karya Anda ({cartCount})
          </h1>
        </div>
        <Link
          to="/my-orders"
          className="text-xs font-semibold text-[#123B2A] hover:text-[#C66B45]"
        >
          Lihat Riwayat Pesanan &rarr;
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => (
            <div
              key={item.productId}
              className="flex flex-col gap-4 rounded-2xl border border-[#242722]/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  onError={handleImageError}
                  className="h-20 w-20 shrink-0 rounded-xl object-cover bg-[#EDE7D9]"
                />
                <div>
                  <Link
                    to={`/product/${item.productId}`}
                    className="font-display text-lg font-bold text-[#123B2A] hover:underline"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-[#242722]/65">
                    {item.creatorName} &bull; {item.location}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#C66B45]">
                    {formatRupiah(item.price)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="flex items-center rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50">
                  <button
                    type="button"
                    onClick={() =>
                      updateCartQuantity(item.productId, item.quantity - 1)
                    }
                    className="p-2 text-[#242722] hover:text-[#123B2A]"
                    aria-label="Kurangi jumlah"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateCartQuantity(item.productId, item.quantity + 1)
                    }
                    className="p-2 text-[#242722] hover:text-[#123B2A]"
                    aria-label="Tambah jumlah"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="text-right min-w-[100px]">
                  <p className="text-[11px] text-[#242722]/55">Subtotal</p>
                  <p className="text-sm font-bold text-[#123B2A]">
                    {formatRupiah(item.price * item.quantity)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.productId)}
                  className="rounded-lg p-2 text-[#242722]/50 hover:bg-[#C66B45]/10 hover:text-[#C66B45]"
                  aria-label="Hapus produk"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 rounded-2xl border border-[#242722]/10 bg-white p-6 shadow-xs">
            <h2 className="font-display text-xl font-bold text-[#123B2A]">
              Ringkasan Belanja
            </h2>
            <div className="mt-4 space-y-3 border-t border-[#242722]/10 pt-4 text-sm">
              <div className="flex justify-between text-[#242722]/75">
                <span>Total Item</span>
                <span>{cartCount} produk</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#123B2A]">
                <span>Total Belanja</span>
                <span>{formatRupiah(cartSubtotal)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#123B2A] px-6 py-3.5 text-sm font-semibold text-[#F7F4EC] shadow-sm transition hover:bg-[#1B523B]"
            >
              <span>Lanjut ke Checkout</span>
              <ArrowRight className="h-4 w-4 text-[#C9A96E]" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
