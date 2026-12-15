import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Pencil, Trash2, Eye, X } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { useApp } from '../../context/AppContext';
import { REGIONS } from '../../data/categories';
import { handleImageError } from '../../utils/formatters';

const EMPTY_FORM = {
  name: '',
  owner: '',
  category: 'Kuliner',
  location: 'Ujung Pandang, Makassar',
  address: '',
  established: String(new Date().getFullYear()),
  description: '',
  story: '',
  avatar: '',
  coverImage: '',
  whatsapp: '6281241001101',
  instagram: '@',
  lat: '-5.1477',
  lng: '119.4327',
};

export default function AdminCreators() {
  const { creators, categories, addCreator, updateCreator, deleteCreator } = useApp();

  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('Semua');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    return creators.filter((c) => {
      const matchSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.owner.toLowerCase().includes(search.toLowerCase());
      const matchCat = filterCat === 'Semua' || c.category === filterCat;
      return matchSearch && matchCat;
    });
  }, [creators, search, filterCat]);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, category: categories[0]?.name || 'Kuliner' });
    setModalOpen(true);
  };

  const openEdit = (c) => {
    setEditingId(c.id);
    setForm({
      name: c.name,
      owner: c.owner,
      category: c.category,
      location: c.location,
      address: c.address || '',
      established: String(c.established),
      description: c.description,
      story: c.story || '',
      avatar: c.avatar,
      coverImage: c.coverImage,
      whatsapp: c.whatsapp,
      instagram: c.social?.instagram || '',
      lat: String(c.coordinates?.[0] ?? -5.1477),
      lng: String(c.coordinates?.[1] ?? 119.4327),
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      coordinates: [parseFloat(form.lat) || -5.1477, parseFloat(form.lng) || 119.4327],
    };
    if (editingId) {
      updateCreator(editingId, payload);
    } else {
      addCreator(payload);
    }
    setModalOpen(false);
  };

  return (
    <AdminLayout
      title="Kelola Pelaku Usaha"
      subtitle={`Total ${creators.length} UMKM & kreator lokal terdaftar`}
      actions={
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#123B2A] px-4 py-2 text-xs font-semibold text-[#F7F4EC] transition hover:bg-[#1B523B]"
        >
          <Plus className="h-4 w-4 text-[#C9A96E]" />
          <span>Tambah Usaha</span>
        </button>
      }
    >
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col gap-3 rounded-2xl border border-[#242722]/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#242722]/45" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama usaha atau pemilik..."
              className="w-full rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 py-2 pl-10 pr-3 text-sm focus:border-[#123B2A] focus:bg-white focus:outline-none"
            />
          </div>
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
            className="rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
          >
            <option value="Semua">Semua Kategori</option>
            {categories.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#242722]/10 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#242722]/10 bg-[#F7F4EC]/80 text-xs font-semibold uppercase tracking-wider text-[#242722]/70">
                <tr>
                  <th className="px-5 py-3.5">Pelaku Usaha</th>
                  <th className="px-5 py-3.5">Kategori</th>
                  <th className="px-5 py-3.5">Lokasi</th>
                  <th className="px-5 py-3.5">Berdiri</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#242722]/10">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-[#F7F4EC]/40">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={c.avatar}
                          alt={c.owner}
                          onError={handleImageError}
                          className="h-10 w-10 rounded-xl object-cover"
                        />
                        <div>
                          <p className="font-semibold text-[#123B2A]">{c.name}</p>
                          <p className="text-xs text-[#242722]/60">{c.owner}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="rounded-full bg-[#123B2A]/10 px-2.5 py-1 text-xs font-semibold text-[#123B2A]">
                        {c.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#242722]/75">{c.location}</td>
                    <td className="px-5 py-3.5 text-xs font-medium">{c.established}</td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          to={`/creator/${c.id}`}
                          className="rounded-lg p-2 text-[#242722]/60 hover:bg-[#F7F4EC] hover:text-[#123B2A]"
                          title="Lihat Profil"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => openEdit(c)}
                          className="rounded-lg p-2 text-[#242722]/60 hover:bg-[#F7F4EC] hover:text-[#123B2A]"
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(c)}
                          className="rounded-lg p-2 text-[#242722]/60 hover:bg-[#C66B45]/10 hover:text-[#C66B45]"
                          title="Hapus"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#242722]/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-[#242722]/10 pb-4">
              <h2 className="font-display text-2xl font-bold text-[#123B2A]">
                {editingId ? 'Edit Pelaku Usaha' : 'Tambah Pelaku Usaha'}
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
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-[#242722]/75">Nama Usaha *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#242722]/75">Nama Pemilik *</label>
                  <input
                    type="text"
                    required
                    value={form.owner}
                    onChange={(e) => setForm({ ...form, owner: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-[#242722]/75">Kategori *</label>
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
                  <label className="text-xs font-semibold text-[#242722]/75">Lokasi *</label>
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
                  <label className="text-xs font-semibold text-[#242722]/75">Tahun Berdiri</label>
                  <input
                    type="number"
                    value={form.established}
                    onChange={(e) => setForm({ ...form, established: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-[#242722]/75">URL Foto Profil *</label>
                  <input
                    type="url"
                    required
                    value={form.avatar}
                    onChange={(e) => setForm({ ...form, avatar: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#242722]/75">URL Cover Usaha *</label>
                  <input
                    type="url"
                    required
                    value={form.coverImage}
                    onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-[#242722]/75">WhatsApp *</label>
                  <input
                    type="text"
                    required
                    value={form.whatsapp}
                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#242722]/75">Latitude</label>
                  <input
                    type="text"
                    value={form.lat}
                    onChange={(e) => setForm({ ...form, lat: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#242722]/75">Longitude</label>
                  <input
                    type="text"
                    value={form.lng}
                    onChange={(e) => setForm({ ...form, lng: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#242722]/75">Deskripsi Usaha *</label>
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
                  {editingId ? 'Simpan Perubahan' : 'Tambah Usaha'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Pelaku Usaha?"
        message={`Profil "${deleteTarget?.name}" akan dihapus dari direktori dan peta persebaran.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          deleteCreator(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </AdminLayout>
  );
}
