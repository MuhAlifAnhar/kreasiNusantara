import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
  X,
  Star,
} from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { useApp } from '../../context/AppContext';
import { REGIONS } from '../../data/categories';
import { formatRupiah, handleImageError } from '../../utils/formatters';

const EMPTY_FORM = {
  name: '',
  price: '',
  category: 'Kuliner',
  description: '',
  story: '',
  image: '',
  creatorId: '',
  location: 'Ujung Pandang, Makassar',
  whatsapp: '6281241001101',
  isFeatured: false,
};

export default function AdminProducts() {
  const {
    products,
    creators,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useApp();

  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('Semua');
  const [filterLoc, setFilterLoc] = useState('Semua Lokasi');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.creatorName.toLowerCase().includes(search.toLowerCase());
      const matchCat = filterCat === 'Semua' || p.category === filterCat;
      const matchLoc = filterLoc === 'Semua Lokasi' || p.location === filterLoc;
      return matchSearch && matchCat && matchLoc;
    });
  }, [products, search, filterCat, filterLoc]);

  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      category: categories[0]?.name || 'Kuliner',
      creatorId: creators[0]?.id || '',
    });
    setFormError('');
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      price: String(product.price),
      category: product.category,
      description: product.description,
      story: product.story || '',
      image: product.image,
      creatorId: product.creatorId,
      location: product.location,
      whatsapp: product.whatsapp,
      isFeatured: Boolean(product.isFeatured),
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.description.trim() || !form.image.trim()) {
      setFormError('Nama produk, deskripsi, dan URL foto wajib diisi.');
      return;
    }
    const numericPrice = Number(form.price);
    if (!numericPrice || numericPrice <= 0) {
      setFormError('Harga harus berupa angka lebih dari 0.');
      return;
    }
    if (!/^https?:\/\/.+/.test(form.image.trim())) {
      setFormError('URL foto harus diawali http:// atau https://');
      return;
    }
    const cleanWa = form.whatsapp.replace(/[^0-9]/g, '');
    if (cleanWa.length < 10) {
      setFormError('Nomor WhatsApp tidak valid (minimal 10 digit).');
      return;
    }

    const selectedCreator = creators.find((c) => c.id === form.creatorId);
    const payload = {
      ...form,
      name: form.name.trim(),
      price: numericPrice,
      whatsapp: cleanWa,
      creatorName: selectedCreator ? selectedCreator.name : 'UMKM Lokal',
      coordinates: selectedCreator ? selectedCreator.coordinates : [-5.1477, 119.4327],
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }
    setModalOpen(false);
  };

  return (
    <AdminLayout
      title="Kelola Produk"
      subtitle={`Total ${products.length} produk terdaftar di katalog publik`}
      actions={
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#123B2A] px-4 py-2 text-xs font-semibold text-[#F7F4EC] transition hover:bg-[#1B523B]"
        >
          <Plus className="h-4 w-4 text-[#C9A96E]" />
          <span>Tambah Produk</span>
        </button>
      }
    >
      <div className="space-y-6 animate-fade-in">
        {/* Filter Bar */}
        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#242722]/10 bg-white p-4 sm:grid-cols-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#242722]/45" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari produk atau usaha..."
              className="w-full rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 py-2 pl-10 pr-3 text-sm focus:border-[#123B2A] focus:bg-white focus:outline-none"
            />
          </div>
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
            className="rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 px-3 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
          >
            <option value="Semua">Semua Kategori</option>
            {categories.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            value={filterLoc}
            onChange={(e) => setFilterLoc(e.target.value)}
            className="rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 px-3 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
          >
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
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
                  <th className="px-5 py-3.5">Produk</th>
                  <th className="px-5 py-3.5">Kategori</th>
                  <th className="px-5 py-3.5">Pelaku Usaha</th>
                  <th className="px-5 py-3.5">Harga</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#242722]/10">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-[#F7F4EC]/40">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          onError={handleImageError}
                          className="h-11 w-11 shrink-0 rounded-xl object-cover bg-[#EDE7D9]"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="font-semibold text-[#123B2A] truncate max-w-[220px]">
                              {p.name}
                            </p>
                            {p.isFeatured && (
                              <Star className="h-3.5 w-3.5 shrink-0 fill-[#C9A96E] text-[#C9A96E]" />
                            )}
                          </div>
                          <p className="text-xs text-[#242722]/60">{p.location}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="rounded-full bg-[#123B2A]/10 px-2.5 py-1 text-xs font-semibold text-[#123B2A]">
                        {p.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs font-medium text-[#242722]/80">
                      {p.creatorName}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-[#123B2A]">
                      {formatRupiah(p.price)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          to={`/product/${p.id}`}
                          className="rounded-lg p-2 text-[#242722]/60 hover:bg-[#F7F4EC] hover:text-[#123B2A]"
                          title="Lihat di Publik"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => openEdit(p)}
                          className="rounded-lg p-2 text-[#242722]/60 hover:bg-[#F7F4EC] hover:text-[#123B2A]"
                          title="Edit Produk"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(p)}
                          className="rounded-lg p-2 text-[#242722]/60 hover:bg-[#C66B45]/10 hover:text-[#C66B45]"
                          title="Hapus Produk"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-12 text-center text-sm text-[#242722]/60">
                      Tidak ada produk yang sesuai filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#242722]/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-[#242722]/10 pb-4">
              <h2 className="font-display text-2xl font-bold text-[#123B2A]">
                {editingId ? 'Edit Produk' : 'Tambah Produk Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-[#242722]/50 hover:bg-[#F7F4EC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {formError && (
              <div className="mt-4 rounded-xl bg-[#C66B45]/10 px-4 py-2.5 text-xs font-medium text-[#A85532]">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-[#242722]/75">
                    Nama Produk *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#242722]/75">
                    Harga (Rp) *
                  </label>
                  <input
                    type="number"
                    required
                    min="1000"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-[#242722]/75">
                    Kategori *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#242722]/75">
                    Pelaku Usaha *
                  </label>
                  <select
                    value={form.creatorId}
                    onChange={(e) => setForm({ ...form, creatorId: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  >
                    {creators.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-[#242722]/75">
                    Lokasi *
                  </label>
                  <select
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  >
                    {REGIONS.filter((r) => r !== 'Semua Lokasi').map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#242722]/75">
                    Nomor WhatsApp (628...) *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.whatsapp}
                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#242722]/75">
                  URL Foto Produk *
                </label>
                <input
                  type="url"
                  required
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                />
                {form.image && (
                  <img
                    src={form.image}
                    alt="Preview"
                    onError={handleImageError}
                    className="mt-2 h-28 w-40 rounded-xl object-cover border border-[#242722]/10"
                  />
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-[#242722]/75">
                  Deskripsi Produk *
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#242722]/75">
                  Cerita di Balik Karya
                </label>
                <textarea
                  rows={2}
                  value={form.story}
                  onChange={(e) => setForm({ ...form, story: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2.5 text-sm font-medium text-[#242722]">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                  className="h-4 w-4 rounded accent-[#123B2A]"
                />
                <span>Tampilkan sebagai Produk Unggulan</span>
              </label>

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
                  {editingId ? 'Simpan Perubahan' : 'Tambah Produk'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Produk?"
        message={`Produk "${deleteTarget?.name}" akan dihapus dari katalog publik dan daftar favorit.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          deleteProduct(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </AdminLayout>
  );
}
