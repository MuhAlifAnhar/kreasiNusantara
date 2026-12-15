import { useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { useApp } from '../../context/AppContext';
import { handleImageError } from '../../utils/formatters';

const EMPTY_FORM = {
  name: '',
  theme: '',
  description: '',
  coverImage: '',
  productIds: [],
  status: 'Published',
};

export default function AdminCollections() {
  const {
    collections,
    products,
    addCollection,
    updateCollection,
    deleteCollection,
  } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (col) => {
    setEditingId(col.id);
    setForm({ ...EMPTY_FORM, ...col });
    setModalOpen(true);
  };

  const toggleProductInCollection = (pid) => {
    setForm((prev) => ({
      ...prev,
      productIds: prev.productIds.includes(pid)
        ? prev.productIds.filter((id) => id !== pid)
        : [...prev.productIds, pid],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateCollection(editingId, form);
    } else {
      addCollection(form);
    }
    setModalOpen(false);
  };

  return (
    <AdminLayout
      title="Kelola Koleksi Pilihan"
      subtitle="Kurasi tematik produk yang tampil pada halaman Koleksi"
      actions={
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#123B2A] px-4 py-2 text-xs font-semibold text-[#F7F4EC]"
        >
          <Plus className="h-4 w-4 text-[#C9A96E]" />
          <span>Tambah Koleksi</span>
        </button>
      }
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 animate-fade-in">
        {collections.map((col) => (
          <div
            key={col.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#242722]/10 bg-white"
          >
            <div className="relative h-40 bg-[#EDE7D9]">
              <img
                src={col.coverImage}
                alt={col.name}
                onError={handleImageError}
                className="h-full w-full object-cover"
              />
              <span className="absolute right-3 top-3 rounded-full bg-[#123B2A] px-3 py-1 text-[11px] font-bold text-[#F7F4EC]">
                {col.status}
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C66B45]">
                  {col.theme} &bull; {col.productIds?.length || 0} Produk
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#123B2A]">
                  {col.name}
                </h3>
                <p className="mt-1.5 text-xs text-[#242722]/75">{col.description}</p>
              </div>
              <div className="mt-4 flex justify-end gap-2 border-t border-[#242722]/10 pt-3">
                <button
                  type="button"
                  onClick={() => openEdit(col)}
                  className="rounded-lg p-1.5 text-[#242722]/60 hover:bg-[#F7F4EC] hover:text-[#123B2A]"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(col)}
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
                {editingId ? 'Edit Koleksi' : 'Tambah Koleksi'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="h-5 w-5 text-[#242722]/50" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Nama Koleksi *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Tema *"
                  value={form.theme}
                  onChange={(e) => setForm({ ...form, theme: e.target.value })}
                  className="rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="url"
                  required
                  placeholder="URL Cover Image *"
                  value={form.coverImage}
                  onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                  className="rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm"
                />
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm"
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>
              <textarea
                rows={2}
                required
                placeholder="Deskripsi *"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm"
              />
              <div>
                <p className="text-xs font-semibold text-[#242722]/75 mb-2">
                  Pilih Produk ({form.productIds.length} dipilih):
                </p>
                <div className="max-h-40 overflow-y-auto rounded-xl border border-[#242722]/15 p-3 space-y-1.5">
                  {products.map((p) => (
                    <label key={p.id} className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={form.productIds.includes(p.id)}
                        onChange={() => toggleProductInCollection(p.id)}
                        className="accent-[#123B2A]"
                      />
                      <span>{p.name}</span>
                    </label>
                  ))}
                </div>
              </div>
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
        title="Hapus Koleksi?"
        message={`Koleksi "${deleteTarget?.name}" akan dihapus.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          deleteCollection(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </AdminLayout>
  );
}
