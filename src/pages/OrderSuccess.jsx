import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Home, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatRupiah } from '../utils/formatters';

export default function OrderSuccess() {
  const { orderId } = useParams();
  const { orders } = useApp();
  const order = orders.find((o) => o.id === orderId);

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-[#123B2A]">
          Pesanan Tidak Ditemukan
        </h1>
        <Link
          to="/my-orders"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-6 py-3 text-sm font-semibold text-[#F7F4EC]"
        >
          Lihat Riwayat Pesanan
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 animate-fade-in">
      <div className="rounded-3xl border border-[#242722]/10 bg-white p-8 shadow-sm sm:p-10">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#123B2A]/10 text-[#123B2A]">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <span className="mt-4 inline-block rounded-full bg-[#C9A96E]/25 px-3.5 py-1 text-xs font-bold text-[#123B2A]">
            {order.status}
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#123B2A]">
            Pesanan Berhasil Dibuat!
          </h1>
          <p className="mt-2 text-sm text-[#242722]/75">
            Terima kasih, <strong>{order.customer.name}</strong>. Pesanan Anda
            telah dicatat dalam simulasi frontend.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl bg-[#F7F4EC] p-5 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs text-[#242722]/60">Nomor Pesanan</p>
            <p className="font-bold text-[#123B2A]">{order.id}</p>
          </div>
          <div>
            <p className="text-xs text-[#242722]/60">Tanggal Pemesanan</p>
            <p className="font-semibold text-[#242722]">
              {new Date(order.createdAt).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#242722]/60">Metode Pembayaran</p>
            <p className="font-semibold text-[#242722]">{order.paymentMethod}</p>
          </div>
          <div>
            <p className="text-xs text-[#242722]/60">Alamat Pengiriman</p>
            <p className="font-semibold text-[#242722]">
              {order.customer.address}, {order.customer.region}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="font-display text-lg font-bold text-[#123B2A]">
            Daftar Produk
          </h2>
          <div className="mt-3 divide-y divide-[#242722]/10">
            {order.items.map((item) => (
              <div
                key={item.productId}
                className="flex items-center justify-between py-2.5 text-sm"
              >
                <span>
                  {item.name} <strong>x{item.quantity}</strong>
                </span>
                <span className="font-semibold text-[#123B2A]">
                  {formatRupiah(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-[#242722]/10 pt-3 text-base font-bold text-[#123B2A]">
            <span>Total Pembayaran</span>
            <span className="text-[#C66B45]">{formatRupiah(order.total)}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/my-orders"
            className="inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-5 py-3 text-sm font-semibold text-[#F7F4EC] transition hover:bg-[#1B523B]"
          >
            <span>Lihat Detail Pesanan</span>
            <ArrowRight className="h-4 w-4 text-[#C9A96E]" />
          </Link>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-xl border border-[#242722]/20 bg-white px-5 py-3 text-sm font-semibold text-[#242722] hover:border-[#123B2A]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Lanjutkan Belanja</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-[#242722]/20 bg-white px-5 py-3 text-sm font-semibold text-[#242722] hover:border-[#123B2A]"
          >
            <Home className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
