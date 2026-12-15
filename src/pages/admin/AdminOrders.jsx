import { useState, useMemo } from 'react';
import { Search, Eye, Trash2, X, ShoppingBag } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { useApp } from '../../context/AppContext';
import { formatRupiah } from '../../utils/formatters';

const ORDER_STATUSES = [
  'Menunggu Konfirmasi',
  'Diproses',
  'Dikirim',
  'Selesai',
  'Dibatalkan',
];

const STATUS_BADGE = {
  'Menunggu Konfirmasi': 'bg-[#C9A96E]/25 text-[#123B2A]',
  Diproses: 'bg-amber-100 text-amber-800',
  Dikirim: 'bg-sky-100 text-sky-800',
  Selesai: 'bg-[#123B2A] text-[#F7F4EC]',
  Dibatalkan: 'bg-[#C66B45]/15 text-[#A85532]',
};

export default function AdminOrders() {
  const { orders, updateOrderStatus, deleteOrder } = useApp();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [detailOrder, setDetailOrder] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch =
        o.id.toLowerCase().includes(search.toLowerCase()) ||
        o.customer.name.toLowerCase().includes(search.toLowerCase());
      const matchStatus =
        filterStatus === 'Semua' || o.status === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [orders, search, filterStatus]);

  return (
    <AdminLayout
      title="Manajemen Pesanan"
      subtitle={`Total ${orders.length} pesanan masuk dari simulasi checkout`}
    >
      <div className="space-y-6 animate-fade-in">
        {/* Filter Bar */}
        <div className="flex flex-col gap-3 rounded-2xl border border-[#242722]/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#242722]/45" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nomor pesanan atau nama pembeli..."
              className="w-full rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 py-2 pl-10 pr-3 text-sm focus:border-[#123B2A] focus:bg-white focus:outline-none"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
          >
            <option value="Semua">Semua Status</option>
            {ORDER_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-2xl border border-[#242722]/10 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#242722]/10 bg-[#F7F4EC]/80 text-xs font-semibold uppercase tracking-wider text-[#242722]/70">
                <tr>
                  <th className="px-5 py-3.5">No. Pesanan</th>
                  <th className="px-5 py-3.5">Pembeli</th>
                  <th className="px-5 py-3.5">Tanggal</th>
                  <th className="px-5 py-3.5">Total</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#242722]/10">
                {filtered.map((o) => (
                  <tr key={o.id} className="hover:bg-[#F7F4EC]/40">
                    <td className="px-5 py-3.5 font-semibold text-[#123B2A]">
                      {o.id}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-[#242722]">{o.customer.name}</p>
                      <p className="text-xs text-[#242722]/60">{o.customer.whatsapp}</p>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#242722]/70">
                      {new Date(o.createdAt).toLocaleDateString('id-ID')}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-[#C66B45]">
                      {formatRupiah(o.total)}
                    </td>
                    <td className="px-5 py-3.5">
                      <select
                        value={o.status}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                        aria-label={`Ubah status ${o.id}`}
                        className={`rounded-full px-3 py-1 text-xs font-bold focus:outline-none ${
                          STATUS_BADGE[o.status] || 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st} className="bg-white text-[#242722]">
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setDetailOrder(o)}
                          className="rounded-lg p-2 text-[#242722]/60 hover:bg-[#F7F4EC] hover:text-[#123B2A]"
                          title="Detail Pesanan"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(o)}
                          className="rounded-lg p-2 text-[#242722]/60 hover:bg-[#C66B45]/10 hover:text-[#C66B45]"
                          title="Hapus Pesanan"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-14 text-center text-sm text-[#242722]/60">
                      <ShoppingBag className="mx-auto mb-2 h-7 w-7 text-[#242722]/30" />
                      Belum ada pesanan yang sesuai filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {detailOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#242722]/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-[#242722]/10 pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#123B2A]">
                  Detail Pesanan {detailOrder.id}
                </h2>
                <p className="text-xs text-[#242722]/60">
                  {new Date(detailOrder.createdAt).toLocaleString('id-ID')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailOrder(null)}
                className="rounded-lg p-1.5 text-[#242722]/50 hover:bg-[#F7F4EC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm">
              <div className="rounded-2xl bg-[#F7F4EC] p-4 space-y-1">
                <p className="font-bold text-[#123B2A]">{detailOrder.customer.name}</p>
                <p className="text-xs text-[#242722]/75">
                  WA: {detailOrder.customer.whatsapp}{' '}
                  {detailOrder.customer.email && `• ${detailOrder.customer.email}`}
                </p>
                <p className="text-xs text-[#242722]/80">
                  {detailOrder.customer.address}, {detailOrder.customer.region}
                </p>
                {detailOrder.customer.notes && (
                  <p className="text-xs italic text-[#C66B45]">
                    Catatan: “{detailOrder.customer.notes}”
                  </p>
                )}
              </div>

              <div className="divide-y divide-[#242722]/10">
                {detailOrder.items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex items-center justify-between py-2.5"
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

              <div className="border-t border-[#242722]/10 pt-3 space-y-1 text-xs text-[#242722]/75">
                <div className="flex justify-between">
                  <span>Metode Pembayaran</span>
                  <span className="font-semibold">{detailOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span>Biaya Pengiriman</span>
                  <span>{formatRupiah(detailOrder.shippingFee)}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#123B2A] pt-1">
                  <span>Total Transaksi</span>
                  <span className="text-[#C66B45]">
                    {formatRupiah(detailOrder.total)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Pesanan?"
        message={`Pesanan "${deleteTarget?.id}" atas nama ${deleteTarget?.customer?.name} akan dihapus permanen dari LocalStorage.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          deleteOrder(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </AdminLayout>
  );
}
