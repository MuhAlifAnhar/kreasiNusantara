import { useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { useApp } from '../../context/AppContext';
import { handleImageError } from '../../utils/formatters';

const EMPTY_FORM = {
  name: '',
  tagline: '',
  description: '',
  image: '',
  accent: '#123B2A',
};

export default function AdminCategories() {
  const { categories, products, addCategory, updateCategory, deleteCategory } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditingId(cat.id);
    setForm({
      name: cat.name,
      tagline: cat.tagline,
      description: cat.description,
      image: cat.image,
      accent: cat.accent || '#123B2A',
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateCategory(editingId, form);
    } else {
      addCategory(form);
    }
    setModalOpen(false);
  };

  return (
    <AdminLayout
      title="Kelola Kategori"
      subtitle="Kategori utama ekonomi kreatif yang tampil di halaman publik"
      actions={
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#123B2A] px-4 py-2 text-xs font-semibold text-[#F7F4EC] transition hover:bg-[#1B523B]"
        >
          <Plus className="h-4 w-4 text-[#C9A96E]" />
          <span>Tambah Kategori</span>
        </button>
      }
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 animate-fade-in">
        {categories.map((cat) => {
          const count = products.filter((p) => p.category === cat.name).length;
          return (
            <div
              key={cat.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#242722]/10 bg-white shadow-xs"
            >
              <div className="relative h-36 bg-[#123B2A]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  onError={handleImageError}
                  className="h-full w-full object-cover opacity-85"
                />
                <span className="absolute right-3 top-3 rounded-full bg-[#F7F4EC] px-2.5 py-1 text-[11px] font-bold text-[#123B2A]">
                  {count} Produk
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C66B45]">
                    {cat.tagline}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#123B2A]">
                    {cat.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#242722]/75">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-end gap-2 border-t border-[#242722]/10 pt-3">
                  <button
                    type="button"
                    onClick={() => openEdit(cat)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#F7F4EC] px-3 py-1.5 text-xs font-semibold text-[#123B2A] hover:bg-[#123B2A] hover:text-white"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(cat)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#C66B45]/10 px-3 py-1.5 text-xs font-semibold text-[#C66B45] hover:bg-[#C66B45] hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#242722]/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-[#242722]/10 pb-4">
              <h2 className="font-display text-2xl font-bold text-[#123B2A]">
                {editingId ? 'Edit Kategori' : 'Tambah Kategori'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-[#242722]/50 hover:bg-[#F7F4EC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#242722]/75">Nama Kategori *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#242722]/75">Tagline *</label>
                <input
                  type="text"
                  required
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#242722]/75">URL Gambar *</label>
                <input
                  type="url"
                  required
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#242722]/75">Deskripsi *</label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-3 border-t border-[#242722]/10 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-[#242722]/15 px-4 py-2.5 text-sm font-semibold text-[#242722]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#123B2A] px-5 py-2.5 text-sm font-semibold text-[#F7F4EC] hover:bg-[#1B523B]"
                >
                  {editingId ? 'Simpan Perubahan' : 'Tambah Kategori'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Kategori?"
        message={`Kategori "${deleteTarget?.name}" akan dihapus jika tidak sedang digunakan oleh produk mana pun.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          deleteCategory(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </AdminLayout>
  );
}
