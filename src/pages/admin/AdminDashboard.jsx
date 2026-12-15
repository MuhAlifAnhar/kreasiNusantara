import { Link } from 'react-router-dom';
import {
  Package,
  Store,
  Layers,
  FileText,
  Plus,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useApp } from '../../context/AppContext';
import { formatRupiah, handleImageError } from '../../utils/formatters';

export default function AdminDashboard() {
  const { products, creators, categories, articles, activityLogs } = useApp();

  const stats = [
    {
      label: 'Total Produk',
      value: products.length,
      icon: Package,
      to: '/admin/products',
      accent: 'bg-[#123B2A]/10 text-[#123B2A]',
    },
    {
      label: 'Pelaku Usaha',
      value: creators.length,
      icon: Store,
      to: '/admin/creators',
      accent: 'bg-[#C66B45]/10 text-[#C66B45]',
    },
    {
      label: 'Kategori Ekraf',
      value: categories.length,
      icon: Layers,
      to: '/admin/categories',
      accent: 'bg-[#C9A96E]/20 text-[#123B2A]',
    },
    {
      label: 'Total Artikel',
      value: articles.length,
      icon: FileText,
      to: '/admin/articles',
      accent: 'bg-[#242722]/10 text-[#242722]',
    },
  ];

  const recentProducts = products.slice(0, 5);
  const recentCreators = creators.slice(0, 4);

  return (
    <AdminLayout
      title="Dashboard Overview"
      subtitle="Ringkasan data ekonomi kreatif & aktivitas pengelolaan konten"
      actions={
        <div className="flex items-center gap-2">
          <Link
            to="/admin/products"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#123B2A] px-3.5 py-2 text-xs font-semibold text-[#F7F4EC] transition hover:bg-[#1B523B]"
          >
            <Plus className="h-3.5 w-3.5 text-[#C9A96E]" />
            <span>Tambah Produk</span>
          </Link>
          <Link
            to="/admin/creators"
            className="hidden items-center gap-1.5 rounded-xl border border-[#242722]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#242722] transition hover:border-[#123B2A] sm:inline-flex"
          >
            <Plus className="h-3.5 w-3.5 text-[#C66B45]" />
            <span>Tambah Usaha</span>
          </Link>
        </div>
      }
    >
      <div className="space-y-8 animate-fade-in">
        {/* Stat Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <Link
              key={s.label}
              to={s.to}
              className="group rounded-2xl border border-[#242722]/10 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.accent}`}
                >
                  <s.icon className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#242722]/40 transition group-hover:text-[#123B2A]" />
              </div>
              <p className="mt-4 font-display text-3xl font-bold text-[#123B2A]">
                {s.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[#242722]/65">
                {s.label}
              </p>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Produk Terbaru */}
          <div className="lg:col-span-7 rounded-2xl border border-[#242722]/10 bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#123B2A]">
                Produk Terbaru
              </h2>
              <Link
                to="/admin/products"
                className="text-xs font-semibold text-[#C66B45] hover:underline"
              >
                Kelola Semua &rarr;
              </Link>
            </div>
            <div className="mt-4 divide-y divide-[#242722]/10">
              {recentProducts.map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={p.image}
                      alt={p.name}
                      onError={handleImageError}
                      className="h-11 w-11 shrink-0 rounded-xl object-cover bg-[#EDE7D9]"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#242722]">
                        {p.name}
                      </p>
                      <p className="text-xs text-[#242722]/60">
                        {p.creatorName} &bull; {p.category}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-[#123B2A]">
                    {formatRupiah(p.price)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Aktivitas & Pelaku Usaha Terbaru */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#242722]/10 bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-[#123B2A]">
                  Pelaku Usaha Terbaru
                </h2>
                <Link
                  to="/admin/creators"
                  className="text-xs font-semibold text-[#C66B45] hover:underline"
                >
                  Lihat Semua &rarr;
                </Link>
              </div>
              <div className="mt-4 space-y-3">
                {recentCreators.map((c) => (
                  <div key={c.id} className="flex items-center gap-3">
                    <img
                      src={c.avatar}
                      alt={c.owner}
                      onError={handleImageError}
                      className="h-10 w-10 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#242722]">
                        {c.name}
                      </p>
                      <p className="text-xs text-[#242722]/60">
                        {c.category} &bull; {c.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#242722]/10 bg-white p-6">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#C66B45]" />
                <h2 className="font-display text-lg font-bold text-[#123B2A]">
                  Aktivitas Pengelolaan
                </h2>
              </div>
              <div className="mt-4 space-y-3 max-h-56 overflow-y-auto pr-1">
                {activityLogs.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-xl bg-[#F7F4EC]/70 px-3.5 py-2.5 text-xs"
                  >
                    <p className="font-semibold text-[#123B2A]">{log.action}</p>
                    <p className="mt-0.5 text-[#242722]/75">{log.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
