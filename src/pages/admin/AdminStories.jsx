import { useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { useApp } from '../../context/AppContext';
import { handleImageError } from '../../utils/formatters';

const EMPTY_FORM = {
  title: '',
  category: 'Kriya',
  region: 'Makassar',
  coverImage: '',
  origin: '',
  philosophy: '',
  materials: '',
  process: '',
  tradition: '',
  summary: '',
  creatorId: '',
  relatedProductIds: [],
};

export default function AdminStories() {
  const {
    culturalStories,
    categories,
    creators,
    addCulturalStory,
    updateCulturalStory,
    deleteCulturalStory,
  } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      category: categories[0]?.name || 'Kriya',
      creatorId: creators[0]?.id || '',
    });
    setModalOpen(true);
  };

  const openEdit = (s) => {
    setEditingId(s.id);
    setForm({ ...EMPTY_FORM, ...s });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateCulturalStory(editingId, form);
    } else {
      addCulturalStory(form);
    }
    setModalOpen(false);
  };

  return (
    <AdminLayout
      title="Kelola Cerita Budaya"
      subtitle="Kurasi Jejak Budaya di balik produk ekonomi kreatif"
      actions={
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#123B2A] px-4 py-2 text-xs font-semibold text-[#F7F4EC]"
        >
          <Plus className="h-4 w-4 text-[#C9A96E]" />
          <span>Tambah Cerita</span>
        </button>
      }
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 animate-fade-in">
        {culturalStories.map((s) => (
          <div
            key={s.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#242722]/10 bg-white"
          >
            <img
              src={s.coverImage}
              alt={s.title}
              onError={handleImageError}
              className="h-40 w-full object-cover bg-[#EDE7D9]"
            />
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C66B45]">
                  {s.category} &bull; {s.region}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[#123B2A]">
                  {s.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-[#242722]/75">
                  {s.summary}
                </p>
              </div>
              <div className="mt-4 flex justify-end gap-2 border-t border-[#242722]/10 pt-3">
                <button
                  type="button"
                  onClick={() => openEdit(s)}
                  className="rounded-lg p-1.5 text-[#242722]/60 hover:bg-[#F7F4EC] hover:text-[#123B2A]"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(s)}
                  className="rounded-lg p-1.5 text-[#242722]/60 hover:bg-[#C66B45]/10 hover:text-[#C66B45]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#242722]/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-[#242722]/10 pb-4">
              <h2 className="font-display text-2xl font-bold text-[#123B2A]">
                {editingId ? 'Edit Cerita Budaya' : 'Tambah Cerita Budaya'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="h-5 w-5 text-[#242722]/50" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <input
                type="text"
                required
                placeholder="Judul Cerita *"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-4">
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  placeholder="Wilayah *"
                  value={form.region}
                  onChange={(e) => setForm({ ...form, region: e.target.value })}
                  className="rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm"
                />
              </div>
              <input
                type="url"
                required
                placeholder="URL Gambar Cover *"
                value={form.coverImage}
                onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                className="w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm"
              />
              <textarea
                rows={2}
                required
                placeholder="Ringkasan *"
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm"
              />
              <textarea
                rows={2}
                placeholder="Filosofi & Makna Budaya"
                value={form.philosophy}
                onChange={(e) => setForm({ ...form, philosophy: e.target.value })}
                className="w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm"
              />
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-[#242722]/15 px-4 py-2 text-sm font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#123B2A] px-5 py-2 text-sm font-semibold text-[#F7F4EC]"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Cerita Budaya?"
        message={`Cerita "${deleteTarget?.title}" akan dihapus.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          deleteCulturalStory(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </AdminLayout>
  );
}
