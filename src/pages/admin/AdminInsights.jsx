import { useMemo } from 'react';
import {
  BarChart3,
  Package,
  Store,
  Layers,
  ShoppingBag,
  Heart,
  UserCheck,
} from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useApp } from '../../context/AppContext';

export default function AdminInsights() {
  const {
    products,
    creators,
    categories,
    orders,
    favorites,
    followedCreators,
    categoryScores,
  } = useApp();

  const categoryDist = useMemo(() => {
    return categories.map((cat) => ({
      name: cat.name,
      count: products.filter((p) => p.category === cat.name).length,
    }));
  }, [categories, products]);

  const regionDist = useMemo(() => {
    const map = {};
    creators.forEach((c) => {
      map[c.location] = (map[c.location] || 0) + 1;
    });
    return Object.entries(map).map(([name, count]) => ({ name, count }));
  }, [creators]);

  const maxCatCount = Math.max(1, ...categoryDist.map((c) => c.count));
  const maxRegCount = Math.max(1, ...regionDist.map((r) => r.count));

  const topCategory = useMemo(() => {
    const entries = Object.entries(categoryScores);
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0]?.[0] || '-';
  }, [categoryScores]);

  return (
    <AdminLayout
      title="Creative Economy Insights"
      subtitle="Data simulasi berdasarkan dataset katalog dan aktivitas pada browser ini"
    >
      <div className="space-y-8 animate-fade-in">
        {/* Top Metrics */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: 'Total Produk Katalog', value: products.length, icon: Package },
            { label: 'Pelaku Usaha UMKM', value: creators.length, icon: Store },
            { label: 'Pesanan Simulasi', value: orders.length, icon: ShoppingBag },
            { label: 'Kategori Paling Diminati', value: topCategory, icon: Layers },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-[#242722]/10 bg-white p-5"
            >
              <m.icon className="h-5 w-5 text-[#C66B45]" />
              <p className="mt-3 font-display text-2xl font-bold text-[#123B2A]">
                {m.value}
              </p>
              <p className="text-xs text-[#242722]/65">{m.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Bar Chart: Produk per Kategori */}
          <div className="rounded-2xl border border-[#242722]/10 bg-white p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#123B2A]">
              <BarChart3 className="h-4 w-4 text-[#C66B45]" />
              <span>Distribusi Produk per Kategori</span>
            </h2>
            <div className="mt-6 space-y-4">
              {categoryDist.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{item.name}</span>
                    <span className="text-[#123B2A]">{item.count} produk</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-[#EDE7D9]">
                    <div
                      className="h-full rounded-full bg-[#123B2A]"
                      style={{ width: `${(item.count / maxCatCount) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bar Chart: UMKM per Wilayah */}
          <div className="rounded-2xl border border-[#242722]/10 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#123B2A]">
              Distribusi UMKM per Wilayah
            </h2>
            <div className="mt-6 space-y-4">
              {regionDist.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{item.name}</span>
                    <span className="text-[#C66B45]">{item.count} usaha</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-[#EDE7D9]">
                    <div
                      className="h-full rounded-full bg-[#C66B45]"
                      style={{ width: `${(item.count / maxRegCount) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* User Activity Summary */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl border border-[#242722]/10 bg-white p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C66B45]/10 text-[#C66B45]">
              <Heart className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#123B2A]">
                {favorites.length}
              </p>
              <p className="text-xs text-[#242722]/65">
                Total Produk Difavoritkan (Browser Ini)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-[#242722]/10 bg-white p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#123B2A]/10 text-[#123B2A]">
              <UserCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#123B2A]">
                {followedCreators.length}
              </p>
              <p className="text-xs text-[#242722]/65">
                Total Kreator Diikuti (Browser Ini)
              </p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
