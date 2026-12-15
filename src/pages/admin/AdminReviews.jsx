import { useState, useMemo } from 'react';
import { Star, Trash2, Eye, EyeOff } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { useApp } from '../../context/AppContext';

export default function AdminReviews() {
  const { reviews, products, updateReviewStatus, deleteReview } = useApp();
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    if (filterStatus === 'Semua') return reviews;
    return reviews.filter((r) => r.status === filterStatus);
  }, [reviews, filterStatus]);

  return (
    <AdminLayout
      title="Manajemen Ulasan"
      subtitle="Moderasi ulasan pembeli yang tampil pada halaman detail produk"
    >
      <div className="space-y-6 animate-fade-in">
        <div className="flex gap-2">
          {['Semua', 'Published', 'Hidden'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStatus(st)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                filterStatus === st
                  ? 'bg-[#123B2A] text-[#F7F4EC]'
                  : 'bg-white border border-[#242722]/10 text-[#242722]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map((rev) => {
            const prod = products.find((p) => p.id === rev.productId);
            return (
              <div
                key={rev.id}
                className="flex flex-col gap-3 rounded-2xl border border-[#242722]/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-[#123B2A]">
                      {rev.author}
                    </span>
                    <span className="text-xs text-[#242722]/50">
                      pada <strong>{prod?.name || rev.productId}</strong>
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        rev.status === 'Published'
                          ? 'bg-[#123B2A]/10 text-[#123B2A]'
                          : 'bg-[#C66B45]/15 text-[#C66B45]'
                      }`}
                    >
                      {rev.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[#C9A96E]">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`h-3.5 w-3.5 ${n <= rev.rating ? 'fill-current' : ''}`}
                      />
                    ))}
                  </div>
                  <p className="text-sm font-medium text-[#242722]">{rev.title}</p>
                  <p className="text-xs text-[#242722]/75">{rev.comment}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      updateReviewStatus(
                        rev.id,
                        rev.status === 'Published' ? 'Hidden' : 'Published'
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-[#242722]/15 px-3 py-1.5 text-xs font-semibold text-[#123B2A] hover:bg-[#F7F4EC]"
                  >
                    {rev.status === 'Published' ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>Sembunyikan</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        <span>Publikasikan</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(rev)}
                    className="rounded-lg p-2 text-[#C66B45] hover:bg-[#C66B45]/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Ulasan?"
        message="Ulasan ini akan dihapus secara permanen."
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          deleteReview(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </AdminLayout>
  );
}
