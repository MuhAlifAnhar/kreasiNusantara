import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Sparkles, Award, Flame, Clock, MapPin } from 'lucide-react';
import { REGIONS } from '../data/categories';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/products/ProductCard';

export default function Recommendations() {
  const { products, favorites, categoryScores, locationScores } = useApp();
  const [selectedRegion, setSelectedRegion] = useState('Semua Lokasi');

  const favoriteProducts = useMemo(
    () => products.filter((p) => favorites.includes(p.id)),
    [products, favorites]
  );

  // Determine top preferred category from LocalStorage scores
  const topCategory = useMemo(() => {
    const entries = Object.entries(categoryScores);
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0] && entries[0][1] > 0 ? entries[0][0] : null;
  }, [categoryScores]);

  // Smart personalized recommendations
  const personalizedProducts = useMemo(() => {
    return [...products]
      .map((product) => {
        const catScore = categoryScores[product.category] || 0;
        const locScore = locationScores[product.location] || 0;
        const favBoost = favorites.includes(product.id) ? -2 : 0; // prioritize new discoveries
        const score = catScore * 2 + locScore + favBoost + (product.isEditorPick ? 1 : 0);
        return { product, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((item) => item.product);
  }, [products, categoryScores, locationScores, favorites]);

  const editorPicks = useMemo(
    () => products.filter((p) => p.isEditorPick).slice(0, 4),
    [products]
  );

  const popularProducts = useMemo(
    () => products.filter((p) => p.isPopular).slice(0, 4),
    [products]
  );

  const newestProducts = useMemo(
    () =>
      [...products]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 4),
    [products]
  );

  const locationProducts = useMemo(() => {
    if (selectedRegion === 'Semua Lokasi') return products.slice(0, 4);
    return products.filter((p) => p.location === selectedRegion).slice(0, 4);
  }, [products, selectedRegion]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16 animate-fade-in">
      {/* Header */}
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
          Kurasi Pintar &amp; Favorit
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
          Rekomendasi Untuk Anda
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#242722]/75 sm:text-base">
          Sistem rekomendasi kami menyesuaikan pilihan produk berdasarkan kategori
          yang sering Anda lihat dan simpan ke daftar favorit.
        </p>
      </div>

      {/* 1. Saved Favorites */}
      <section className="rounded-3xl border border-[#C9A96E]/40 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Heart className="h-5 w-5 text-[#C66B45] fill-current" />
            <h2 className="font-display text-2xl font-bold text-[#123B2A]">
              Produk Favorit Tersimpan ({favoriteProducts.length})
            </h2>
          </div>
          <Link
            to="/explore"
            className="text-xs font-semibold text-[#C66B45] hover:underline"
          >
            Jelajahi Produk Lainnya &rarr;
          </Link>
        </div>

        {favoriteProducts.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm text-[#242722]/70">
            Anda belum menyimpan produk favorit. Klik ikon hati pada produk mana
            saja untuk menyimpannya di sini.
          </p>
        )}
      </section>

      {/* 2. Personalized based on LocalStorage */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-[#C66B45]" />
            <h2 className="font-display text-2xl font-bold text-[#123B2A]">
              {topCategory
                ? `Karena Anda Menyukai Kategori ${topCategory}`
                : 'Rekomendasi Personal Untukmu'}
            </h2>
          </div>
          <span className="rounded-full bg-[#123B2A]/10 px-3 py-1 text-xs font-medium text-[#123B2A]">
            Berbasis Interaksi Anda
          </span>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {personalizedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 3. Editor's Picks */}
      <section>
        <div className="flex items-center gap-2.5">
          <Award className="h-5 w-5 text-[#C9A96E]" />
          <h2 className="font-display text-2xl font-bold text-[#123B2A]">
            Produk Pilihan Editor
          </h2>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {editorPicks.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Popular & Newest */}
      <section className="grid grid-cols-1 gap-12 lg:grid-cols-1">
        <div>
          <div className="flex items-center gap-2.5">
            <Flame className="h-5 w-5 text-[#C66B45]" />
            <h2 className="font-display text-2xl font-bold text-[#123B2A]">
              Produk Populer
            </h2>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2.5">
            <Clock className="h-5 w-5 text-[#123B2A]" />
            <h2 className="font-display text-2xl font-bold text-[#123B2A]">
              Produk Terbaru
            </h2>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newestProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. By Location */}
      <section>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <MapPin className="h-5 w-5 text-[#C66B45]" />
            <h2 className="font-display text-2xl font-bold text-[#123B2A]">
              Rekomendasi Berdasarkan Lokasi
            </h2>
          </div>

          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            aria-label="Pilih Lokasi"
            className="rounded-xl border border-[#242722]/15 bg-white px-4 py-2 text-sm text-[#242722] focus:border-[#123B2A] focus:outline-none"
          >
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {locationProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
