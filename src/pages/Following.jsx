import { Link } from 'react-router-dom';
import { Bell, UserCheck, Store, CheckCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import CreatorCard from '../components/creators/CreatorCard';
import ProductCard from '../components/products/ProductCard';

export default function Following() {
  const {
    creators,
    products,
    followedCreators,
    notifications,
    markNotificationsRead,
  } = useApp();

  const followedList = creators.filter((c) => followedCreators.includes(c.id));
  const latestProducts = products
    .filter((p) => followedCreators.includes(p.creatorId))
    .slice(0, 8);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12 animate-fade-in">
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
          Kreator Pilihan Anda
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
          Kreator yang Diikuti ({followedList.length})
        </h1>
      </div>

      {/* Notifications */}
      {notifications.length > 0 && (
        <section className="rounded-2xl border border-[#C9A96E]/40 bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#123B2A]">
              <Bell className="h-4 w-4 text-[#C66B45]" />
              <span>Notifikasi Produk Baru</span>
            </h2>
            <button
              type="button"
              onClick={markNotificationsRead}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#123B2A] hover:text-[#C66B45]"
            >
              <CheckCheck className="h-4 w-4" />
              <span>Tandai Dibaca</span>
            </button>
          </div>
          <div className="mt-4 space-y-2">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm ${
                  n.read ? 'bg-[#F7F4EC]/60 text-[#242722]/70' : 'bg-[#123B2A]/5 font-medium text-[#123B2A]'
                }`}
              >
                <span>{n.message}</span>
                {n.productId && (
                  <Link
                    to={`/product/${n.productId}`}
                    className="text-xs font-semibold text-[#C66B45] hover:underline"
                  >
                    Lihat &rarr;
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {followedList.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#242722]/20 bg-white/70 px-6 py-16 text-center">
          <UserCheck className="mx-auto h-10 w-10 text-[#123B2A]/40" />
          <h2 className="mt-4 font-display text-xl font-bold text-[#123B2A]">
            Belum Mengikuti Kreator
          </h2>
          <p className="mt-2 text-sm text-[#242722]/70">
            Ikuti pelaku usaha favorit Anda untuk mendapatkan kabar karya terbaru.
          </p>
          <Link
            to="/creators"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-5 py-2.5 text-sm font-semibold text-[#F7F4EC]"
          >
            <Store className="h-4 w-4 text-[#C9A96E]" />
            <span>Jelajahi Kreator</span>
          </Link>
        </div>
      ) : (
        <>
          <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {followedList.map((c) => (
              <CreatorCard key={c.id} creator={c} />
            ))}
          </section>

          {latestProducts.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-bold text-[#123B2A]">
                Karya Terbaru dari Kreator Pilihan
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {latestProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
