import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ShieldCheck,
  CreditCard,
  QrCode,
  Banknote,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { REGIONS } from '../data/categories';
import { formatRupiah, handleImageError } from '../utils/formatters';

const SHIPPING_FEE = 15000;

const PAYMENT_METHODS = [
  { id: 'Transfer Bank', label: 'Transfer Bank (Simulasi)', icon: CreditCard },
  { id: 'QRIS', label: 'QRIS (Simulasi)', icon: QrCode },
  { id: 'COD', label: 'COD / Bayar di Tempat (Simulasi)', icon: Banknote },
];

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, cartSubtotal, createOrder } = useApp();

  const [form, setForm] = useState({
    name: '',
    whatsapp: '',
    email: '',
    address: '',
    region: REGIONS[1],
    notes: '',
    paymentMethod: 'Transfer Bank',
  });
  const [error, setError] = useState('');

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-[#123B2A]">
          Keranjang Kosong
        </h1>
        <p className="mt-2 text-sm text-[#242722]/75">
          Silakan pilih produk terlebih dahulu sebelum melakukan checkout.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-6 py-3 text-sm font-semibold text-[#F7F4EC]"
        >
          Jelajahi Produk
        </Link>
      </div>
    );
  }

  const totalPayment = cartSubtotal + SHIPPING_FEE;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.whatsapp.trim() || !form.address.trim()) {
      setError('Nama lengkap, nomor WhatsApp, dan alamat lengkap wajib diisi.');
      return;
    }
    const cleanWa = form.whatsapp.replace(/[^0-9]/g, '');
    if (cleanWa.length < 10) {
      setError('Nomor WhatsApp tidak valid (minimal 10 digit).');
      return;
    }

    const order = createOrder({
      customer: {
        name: form.name.trim(),
        whatsapp: cleanWa,
        email: form.email.trim(),
        address: form.address.trim(),
        region: form.region,
        notes: form.notes.trim(),
      },
      items: cart,
      subtotal: cartSubtotal,
      shippingFee: SHIPPING_FEE,
      total: totalPayment,
      paymentMethod: form.paymentMethod,
    });

    navigate(`/order-success/${order.id}`, { replace: true });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-in">
      <Link
        to="/cart"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123B2A] hover:text-[#C66B45]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Kembali ke Keranjang</span>
      </Link>

      <div className="mt-4">
        <h1 className="font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
          Checkout Pesanan
        </h1>
        <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#C9A96E]/50 bg-[#EDE7D9]/60 px-3.5 py-2 text-xs text-[#242722]/80">
          <ShieldCheck className="h-4 w-4 text-[#123B2A] shrink-0" />
          <span>
            <strong>Simulasi Checkout Frontend:</strong> Tidak ada transaksi
            pembayaran sungguhan. Data pesanan disimpan sementara di{' '}
            <code>LocalStorage</code>.
          </span>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
      >
        {/* Left: Form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-[#242722]/10 bg-white p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#123B2A]">
              Informasi Pembeli &amp; Pengiriman
            </h2>

            {error && (
              <div className="flex items-center gap-2 rounded-xl bg-[#C66B45]/10 px-4 py-3 text-xs font-medium text-[#A85532]">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-[#242722]/75">
                  Nama Lengkap Pembeli *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Contoh: Andi Besse"
                  className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2.5 text-sm focus:border-[#123B2A] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#242722]/75">
                  Nomor WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  placeholder="081234567890"
                  className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2.5 text-sm focus:border-[#123B2A] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-[#242722]/75">
                  Email (Opsional)
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="nama@email.com"
                  className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2.5 text-sm focus:border-[#123B2A] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#242722]/75">
                  Kecamatan / Kabupaten / Kota *
                </label>
                <select
                  value={form.region}
                  onChange={(e) => setForm({ ...form, region: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2.5 text-sm focus:border-[#123B2A] focus:outline-none"
                >
                  {REGIONS.filter((r) => r !== 'Semua Lokasi').map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#242722]/75">
                Alamat Lengkap *
              </label>
              <textarea
                rows={3}
                required
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Nama jalan, nomor rumah, RT/RW, patokan..."
                className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2.5 text-sm focus:border-[#123B2A] focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#242722]/75">
                Catatan untuk Penjual (Opsional)
              </label>
              <input
                type="text"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Contoh: Tolong kemas rapi untuk kado"
                className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2.5 text-sm focus:border-[#123B2A] focus:outline-none"
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="rounded-2xl border border-[#242722]/10 bg-white p-6">
            <h2 className="font-display text-xl font-bold text-[#123B2A]">
              Metode Pembayaran (Simulasi)
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {PAYMENT_METHODS.map((pm) => {
                const active = form.paymentMethod === pm.id;
                return (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setForm({ ...form, paymentMethod: pm.id })}
                    className={`flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition ${
                      active
                        ? 'border-[#123B2A] bg-[#123B2A]/5'
                        : 'border-[#242722]/15 hover:border-[#123B2A]/40'
                    }`}
                  >
                    <pm.icon
                      className={`h-5 w-5 ${
                        active ? 'text-[#123B2A]' : 'text-[#242722]/55'
                      }`}
                    />
                    <span className="text-xs font-semibold text-[#242722]">
                      {pm.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-[#242722]/10 bg-white p-6 shadow-xs">
            <h2 className="font-display text-xl font-bold text-[#123B2A]">
              Ringkasan Pesanan
            </h2>
            <div className="mt-4 divide-y divide-[#242722]/10 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={item.productId}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={handleImageError}
                      className="h-12 w-12 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#242722]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#242722]/60">
                        {item.quantity} x {formatRupiah(item.price)}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-[#123B2A]">
                    {formatRupiah(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2.5 border-t border-[#242722]/10 pt-4 text-sm">
              <div className="flex justify-between text-[#242722]/75">
                <span>Subtotal Produk</span>
                <span>{formatRupiah(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#242722]/75">
                <span>Biaya Pengiriman (Simulasi)</span>
                <span>{formatRupiah(SHIPPING_FEE)}</span>
              </div>
              <div className="flex justify-between border-t border-[#242722]/10 pt-3 text-base font-bold text-[#123B2A]">
                <span>Total Pembayaran</span>
                <span className="text-[#C66B45]">{formatRupiah(totalPayment)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-[#123B2A] py-3.5 text-sm font-semibold text-[#F7F4EC] shadow-sm transition hover:bg-[#1B523B]"
            >
              Buat Pesanan
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
