import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, PackageOpen } from 'lucide-react';
import { REGIONS } from '../data/categories';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/products/ProductCard';

const PRICE_RANGES = [
  { id: 'all', label: 'Semua Harga', min: 0, max: Infinity },
  { id: 'under-100', label: 'Di bawah Rp 100.000', min: 0, max: 100000 },
  { id: '100-350', label: 'Rp 100.000 - Rp 350.000', min: 100000, max: 350000 },
  { id: 'above-350', label: 'Di atas Rp 350.000', min: 350000, max: Infinity },
];

export default function Explore() {
  const { products, categories } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'Semua';

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedLocation, setSelectedLocation] = useState('Semua Lokasi');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === priceRange) || PRICE_RANGES[0];

    return products.filter((product) => {
      const matchSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.creatorName.toLowerCase().includes(search.toLowerCase()) ||
        product.location.toLowerCase().includes(search.toLowerCase());

      const matchCategory =
        selectedCategory === 'Semua' || product.category === selectedCategory;

      const matchLocation =
        selectedLocation === 'Semua Lokasi' || product.location === selectedLocation;

      const matchPrice = product.price >= range.min && product.price <= range.max;

      return matchSearch && matchCategory && matchLocation && matchPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [products, search, selectedCategory, selectedLocation, priceRange, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const resetFilters = () => {
    setSearch('');
    setSelectedCategory('Semua');
    setSelectedLocation('Semua Lokasi');
    setPriceRange('all');
    setSortBy('newest');
    setSearchParams({});
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-in">
      {/* Header */}
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
          Katalog Ekonomi Kreatif
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
          Jelajahi Produk Lokal
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#242722]/75 sm:text-base">
          Temukan karya terbaik dari 12 pelaku UMKM di Makassar dan Sulawesi
          Selatan. Gunakan pencarian dan filter untuk menemukan produk pilihan Anda.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="mt-8 rounded-2xl border border-[#242722]/10 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {/* Search */}
          <div className="relative lg:col-span-4">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#242722]/45" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama produk, usaha, atau lokasi..."
              className="w-full rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 py-2.5 pl-10 pr-4 text-sm text-[#242722] placeholder:text-[#242722]/45 focus:border-[#123B2A] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Category */}
          <div className="lg:col-span-2">
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                if (e.target.value === 'Semua') {
                  searchParams.delete('category');
                  setSearchParams(searchParams);
                } else {
                  setSearchParams({ category: e.target.value });
                }
              }}
              aria-label="Filter Kategori"
              className="w-full rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 px-3.5 py-2.5 text-sm text-[#242722] focus:border-[#123B2A] focus:bg-white focus:outline-none"
            >
              <option value="Semua">Semua Kategori</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div className="lg:col-span-2">
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              aria-label="Filter Lokasi"
              className="w-full rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 px-3.5 py-2.5 text-sm text-[#242722] focus:border-[#123B2A] focus:bg-white focus:outline-none"
            >
              {REGIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div className="lg:col-span-2">
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              aria-label="Filter Harga"
              className="w-full rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 px-3.5 py-2.5 text-sm text-[#242722] focus:border-[#123B2A] focus:bg-white focus:outline-none"
            >
              {PRICE_RANGES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="lg:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Urutkan Produk"
              className="w-full rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 px-3.5 py-2.5 text-sm text-[#242722] focus:border-[#123B2A] focus:bg-white focus:outline-none"
            >
              <option value="newest">Terbaru</option>
              <option value="price-asc">Harga: Terendah</option>
              <option value="price-desc">Harga: Tertinggi</option>
            </select>
          </div>
        </div>

        {/* Active filter info */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#242722]/10 pt-3 text-xs text-[#242722]/70">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#123B2A]" />
            <span>
              Menampilkan <strong>{visibleProducts.length}</strong> dari{' '}
              <strong>{filteredProducts.length}</strong> produk
            </span>
          </div>

          {(search ||
            selectedCategory !== 'Semua' ||
            selectedLocation !== 'Semua Lokasi' ||
            priceRange !== 'all') && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 font-semibold text-[#C66B45] hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              <span>Reset Filter</span>
            </button>
          )}
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {visibleProducts.length > 0 ? (
        <>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 8)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#123B2A] bg-white px-6 py-3 text-sm font-semibold text-[#123B2A] transition hover:bg-[#123B2A] hover:text-[#F7F4EC]"
              >
                Muat Lebih Banyak ({filteredProducts.length - visibleCount} lagi)
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#242722]/20 bg-white/70 px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EDE7D9] text-[#123B2A]">
            <PackageOpen className="h-7 w-7" />
          </div>
          <h3 className="mt-4 font-display text-xl font-bold text-[#242722]">
            Produk Tidak Ditemukan
          </h3>
          <p className="mt-2 max-w-md text-sm text-[#242722]/70">
            Maaf, tidak ada produk yang sesuai dengan kata kunci atau filter yang
            Anda pilih. Coba ubah kriteria pencarian Anda.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 rounded-xl bg-[#123B2A] px-5 py-2.5 text-sm font-semibold text-[#F7F4EC] transition hover:bg-[#1B523B]"
          >
            Tampilkan Semua Produk
          </button>
        </div>
      )}
    </div>
  );
}
