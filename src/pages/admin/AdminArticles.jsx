import { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import ConfirmDialog from '../../components/admin/ConfirmDialog';
import { useApp } from '../../context/AppContext';
import { handleImageError } from '../../utils/formatters';

const EMPTY_FORM = {
  title: '',
  category: 'Kuliner',
  coverImage: '',
  summary: '',
  content: '',
  author: 'Redaksi Kreasi Nusantara',
  publishedAt: new Date().toISOString().split('T')[0],
  status: 'Draft',
};

export default function AdminArticles() {
  const { articles, categories, addArticle, updateArticle, deleteArticle } = useApp();
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    if (filterStatus === 'Semua') return articles;
    return articles.filter((a) => a.status === filterStatus);
  }, [articles, filterStatus]);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, category: categories[0]?.name || 'Kuliner' });
    setModalOpen(true);
  };

  const openEdit = (art) => {
    setEditingId(art.id);
    setForm({
      title: art.title,
      category: art.category,
      coverImage: art.coverImage,
      summary: art.summary,
      content: art.content,
      author: art.author,
      publishedAt: art.publishedAt,
      status: art.status,
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateArticle(editingId, form);
    } else {
      addArticle(form);
    }
    setModalOpen(false);
  };

  return (
    <AdminLayout
      title="Kelola Artikel & Cerita"
      subtitle="Hanya artikel berstatus Published yang tampil di halaman publik"
      actions={
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#123B2A] px-4 py-2 text-xs font-semibold text-[#F7F4EC] transition hover:bg-[#1B523B]"
        >
          <Plus className="h-4 w-4 text-[#C9A96E]" />
          <span>Tulis Artikel</span>
        </button>
      }
    >
      <div className="space-y-6 animate-fade-in">
        {/* Status Filter */}
        <div className="flex flex-wrap gap-2">
          {['Semua', 'Published', 'Draft'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStatus(st)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                filterStatus === st
                  ? 'bg-[#123B2A] text-[#F7F4EC]'
                  : 'bg-white text-[#242722] border border-[#242722]/10 hover:bg-[#EDE7D9]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Articles List */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((art) => (
            <article
              key={art.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#242722]/10 bg-white shadow-xs"
            >
              <div className="relative h-44 bg-[#EDE7D9]">
                <img
                  src={art.coverImage}
                  alt={art.title}
                  onError={handleImageError}
                  className="h-full w-full object-cover"
                />
                <span
                  className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold ${
                    art.status === 'Published'
                      ? 'bg-[#123B2A] text-[#F7F4EC]'
                      : 'bg-[#C9A96E] text-[#123B2A]'
                  }`}
                >
                  {art.status}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C66B45]">
                    {art.category} &bull; {art.publishedAt}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#123B2A] line-clamp-2">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#242722]/75">
                    {art.summary}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#242722]/10 pt-3">
                  <span className="text-xs text-[#242722]/60">{art.author}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(art)}
                      className="rounded-lg p-1.5 text-[#242722]/60 hover:bg-[#F7F4EC] hover:text-[#123B2A]"
                      title="Edit Artikel"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(art)}
                      className="rounded-lg p-1.5 text-[#242722]/60 hover:bg-[#C66B45]/10 hover:text-[#C66B45]"
                      title="Hapus Artikel"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#242722]/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-[#242722]/10 pb-4">
              <h2 className="font-display text-2xl font-bold text-[#123B2A]">
                {editingId ? 'Edit Artikel' : 'Tulis Artikel Baru'}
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
                <label className="text-xs font-semibold text-[#242722]/75">Judul Artikel *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                />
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
                  <label className="text-xs font-semibold text-[#242722]/75">Penulis *</label>
                  <input
                    type="text"
                    required
                    value={form.author}
                    onChange={(e) => setForm({ ...form, author: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#242722]/75">Status *</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#242722]/75">URL Gambar Cover *</label>
                <input
                  type="url"
                  required
                  value={form.coverImage}
                  onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#242722]/75">Ringkasan *</label>
                <textarea
                  rows={2}
                  required
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#242722]/15 px-3.5 py-2 text-sm focus:border-[#123B2A] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#242722]/75">Isi Artikel *</label>
                <textarea
                  rows={4}
                  required
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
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
                  {editingId ? 'Simpan Perubahan' : 'Simpan Artikel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Artikel?"
        message={`Artikel "${deleteTarget?.title}" akan dihapus secara permanen dari daftar.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          deleteArticle(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </AdminLayout>
  );
}
