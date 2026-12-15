import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  UserCheck,
  Eye,
  ShoppingBag,
  Award,
  Pencil,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/products/ProductCard';
import { formatRupiah } from '../utils/formatters';

export default function Account() {
  const {
    products,
    favorites,
    followedCreators,
    recentViews,
    clearRecentViews,
    orders,
    userProfile,
    setUserProfile,
    userPoints,
    showToast,
  } = useApp();

  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(userProfile.name);

  const wishlistProducts = products.filter((p) => favorites.includes(p.id));
  const recentProducts = recentViews
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const saveName = (e) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    setUserProfile({ ...userProfile, name: nameInput.trim() });
    setEditingName(false);
    showToast('Nama profil lokal diperbarui');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12 animate-fade-in">
      {/* Header Profile */}
      <div className="flex flex-col gap-6 rounded-3xl border border-[#242722]/10 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
            My Creative Journey
          </span>
          {editingName ? (
            <form onSubmit={saveName} className="mt-2 flex items-center gap-2">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="rounded-xl border border-[#242722]/20 px-3 py-1.5 text-lg font-bold text-[#123B2A]"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#123B2A] px-3 py-1.5 text-xs font-semibold text-white"
              >
                Simpan
              </button>
            </form>
          ) : (
            <div className="mt-1 flex items-center gap-2">
              <h1 className="font-display text-3xl font-bold text-[#123B2A]">
                {userProfile.name}
              </h1>
              <button
                type="button"
                onClick={() => setEditingName(true)}
                className="rounded-lg p-1.5 text-[#242722]/50 hover:bg-[#F7F4EC] hover:text-[#123B2A]"
                title="Ubah Nama"
              >
                <Pencil className="h-4 w-4" />
              </button>
            </div>
          )}
          <p className="mt-1 text-xs text-[#242722]/65">
            Profil lokal tersimpan di browser • {userPoints} Poin Explorer
          </p>
        </div>

        <Link
          to="/local-explorer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-5 py-3 text-xs font-semibold text-[#F7F4EC] hover:bg-[#1B523B]"
        >
          <Award className="h-4 w-4 text-[#C9A96E]" />
          <span>Local Explorer Challenge</span>
        </Link>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: 'Produk Favorit', value: favorites.length, icon: Heart, to: '/recommendations' },
          { label: 'Kreator Diikuti', value: followedCreators.length, icon: UserCheck, to: '/following' },
          { label: 'Produk Dilihat', value: recentProducts.length, icon: Eye, to: '/explore' },
          { label: 'Total Pesanan', value: orders.length, icon: ShoppingBag, to: '/my-orders' },
        ].map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="rounded-2xl border border-[#242722]/10 bg-white p-5 transition hover:shadow-md"
          >
            <s.icon className="h-5 w-5 text-[#C66B45]" />
            <p className="mt-3 font-display text-3xl font-bold text-[#123B2A]">
              {s.value}
            </p>
            <p className="text-xs text-[#242722]/65">{s.label}</p>
          </Link>
        ))}
      </div>

      {/* Wishlist */}
      <section>
        <h2 className="font-display text-2xl font-bold text-[#123B2A]">
          Wishlist Saya ({wishlistProducts.length})
        </h2>
        {wishlistProducts.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wishlistProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-[#242722]/65">
            Belum ada produk favorit.
          </p>
        )}
      </section>

      {/* Recently Viewed */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-[#123B2A]">
            Baru Saja Dilihat ({recentProducts.length})
          </h2>
          {recentProducts.length > 0 && (
            <button
              type="button"
              onClick={clearRecentViews}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#C66B45] hover:underline"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Hapus Riwayat</span>
            </button>
          )}
        </div>
        {recentProducts.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recentProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-[#242722]/65">
            Belum ada riwayat produk yang dilihat.
          </p>
        )}
      </section>

      {/* Recent Orders */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-[#123B2A]">
            Pesanan Terakhir
          </h2>
          <Link to="/my-orders" className="text-xs font-semibold text-[#C66B45] hover:underline">
            Lihat Semua &rarr;
          </Link>
        </div>
        {orders.length > 0 ? (
          <div className="mt-4 space-y-3">
            {orders.slice(0, 3).map((o) => (
              <div
                key={o.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#242722]/10 bg-white p-4 text-sm"
              >
                <div>
                  <p className="font-bold text-[#123B2A]">{o.id}</p>
                  <p className="text-xs text-[#242722]/60">
                    {o.items.length} item &bull; {o.status}
                  </p>
                </div>
                <span className="font-bold text-[#C66B45]">
                  {formatRupiah(o.total)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-[#242722]/65">Belum ada pesanan.</p>
        )}
      </section>
    </div>
  );
}
