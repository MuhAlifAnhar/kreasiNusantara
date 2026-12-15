import { Link } from 'react-router-dom';
import { PackageOpen, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatRupiah, handleImageError } from '../utils/formatters';

const STATUS_BADGE = {
  'Menunggu Konfirmasi': 'bg-[#C9A96E]/25 text-[#123B2A]',
  Diproses: 'bg-amber-100 text-amber-800',
  Dikirim: 'bg-sky-100 text-sky-800',
  Selesai: 'bg-[#123B2A] text-[#F7F4EC]',
  Dibatalkan: 'bg-[#C66B45]/15 text-[#A85532]',
};

export default function MyOrders() {
  const { orders } = useApp();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-in">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
            Riwayat Transaksi
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
            Pesanan Saya ({orders.length})
          </h1>
        </div>
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-4 py-2.5 text-xs font-semibold text-[#F7F4EC]"
        >
          <ShoppingBag className="h-4 w-4 text-[#C9A96E]" />
          <span>Belanja Lagi</span>
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-[#242722]/20 bg-white/70 px-6 py-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDE7D9] text-[#123B2A]">
            <PackageOpen className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-[#123B2A]">
            Belum Ada Pesanan
          </h2>
          <p className="mt-2 text-sm text-[#242722]/70">
            Pesanan yang Anda buat melalui halaman checkout akan tampil di sini.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-[#242722]/10 bg-white p-6 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242722]/10 pb-4">
                <div>
                  <p className="text-xs text-[#242722]/60">
                    {new Date(order.createdAt).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                  <p className="font-display text-lg font-bold text-[#123B2A]">
                    {order.id}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3.5 py-1 text-xs font-bold ${
                    STATUS_BADGE[order.status] || 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {order.items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        onError={handleImageError}
                        className="h-12 w-12 rounded-xl object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#242722]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#242722]/60">
                          {item.quantity} x {formatRupiah(item.price)}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-[#123B2A]">
                      {formatRupiah(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#242722]/10 pt-4 text-sm">
                <span className="text-xs text-[#242722]/70">
                  Metode: <strong>{order.paymentMethod}</strong> &bull;{' '}
                  {order.customer.region}
                </span>
                <span className="text-base font-bold text-[#C66B45]">
                  Total: {formatRupiah(order.total)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
