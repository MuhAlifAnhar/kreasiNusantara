import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  MapPin,
  Sparkles,
  Store,
  Package,
  Layers,
  Map as MapIcon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/products/ProductCard';
import CreatorCard from '../components/creators/CreatorCard';
import { handleImageError } from '../utils/formatters';

export default function Home() {
  const { products, creators, categories } = useApp();
  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 8);
  const featuredCreators = creators.slice(0, 4);

  const heroProducts = [
    products.find((p) => p.category === 'Fesyen') || products[0],
    products.find((p) => p.category === 'Kuliner') || products[1],
    products.find((p) => p.category === 'Kriya') || products[2],
    products.find((p) => p.category === 'Seni') || products[3],
  ].filter(Boolean);

  return (
    <div className="animate-fade-in">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#242722]/10 bg-[#F7F4EC] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A96E]/50 bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#123B2A]">
                <Sparkles className="h-3.5 w-3.5 text-[#C66B45]" />
                <span>Ekonomi Kreatif Sulawesi Selatan</span>
              </div>

              <h1 className="font-display text-4xl font-bold leading-[1.15] tracking-tight text-[#123B2A] sm:text-5xl lg:text-[3.35rem]">
                Temukan Cerita, Temukan Karya, Dukung Kreator Lokal.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#242722]/80 sm:text-lg">
                Satu platform untuk menjelajahi keunikan produk ekonomi kreatif
                Indonesia dan mendukung karya anak bangsa dari Makassar hingga
                pelosok Sulawesi Selatan.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-6 py-3.5 text-sm font-semibold text-[#F7F4EC] shadow-md transition hover:bg-[#1B523B]"
                >
                  <span>Jelajahi Produk</span>
                  <ArrowRight className="h-4 w-4 text-[#C9A96E]" />
                </Link>

                <Link
                  to="/creators"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#242722]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#242722] transition hover:border-[#123B2A] hover:text-[#123B2A]"
                >
                  <span>Kenali Kreator Lokal</span>
                </Link>
              </div>
            </div>

            {/* Right Visual Collage */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  {heroProducts[0] && (
                    <Link
                      to={`/product/${heroProducts[0].id}`}
                      className="block overflow-hidden rounded-2xl border border-[#242722]/10 bg-white shadow-md transition hover:shadow-xl"
                    >
                      <img
                        src={heroProducts[0].image}
                        alt={heroProducts[0].name}
                        onError={handleImageError}
                        className="aspect-[4/5] w-full object-cover"
                      />
                    </Link>
                  )}
                  {heroProducts[1] && (
                    <Link
                      to={`/product/${heroProducts[1].id}`}
                      className="block overflow-hidden rounded-2xl border border-[#242722]/10 bg-white shadow-md transition hover:shadow-xl"
                    >
                      <img
                        src={heroProducts[1].image}
                        alt={heroProducts[1].name}
                        onError={handleImageError}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </Link>
                  )}
                </div>

                <div className="space-y-4 pt-8">
                  {heroProducts[2] && (
                    <Link
                      to={`/product/${heroProducts[2].id}`}
                      className="block overflow-hidden rounded-2xl border border-[#242722]/10 bg-white shadow-md transition hover:shadow-xl"
                    >
                      <img
                        src={heroProducts[2].image}
                        alt={heroProducts[2].name}
                        onError={handleImageError}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </Link>
                  )}
                  {heroProducts[3] && (
                    <Link
                      to={`/product/${heroProducts[3].id}`}
                      className="block overflow-hidden rounded-2xl border border-[#242722]/10 bg-white shadow-md transition hover:shadow-xl"
                    >
                      <img
                        src={heroProducts[3].image}
                        alt={heroProducts[3].name}
                        onError={handleImageError}
                        className="aspect-[4/5] w-full object-cover"
                      />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
                Kurasi Utama
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
                Empat Pilar Ekonomi Kreatif
              </h2>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123B2A] hover:text-[#C66B45]"
            >
              <span>Lihat Semua Kategori</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/explore?category=${cat.name}`}
                className="group relative overflow-hidden rounded-2xl border border-[#242722]/10 bg-[#123B2A] text-[#F7F4EC] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    onError={handleImageError}
                    className="h-full w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-60"
                  />
                </div>
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#123B2A] via-[#123B2A]/45 to-transparent p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#C9A96E]">
                    {cat.tagline}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {cat.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#F7F4EC]/85">
                    {cat.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section className="border-y border-[#242722]/10 bg-white/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
                Pilihan Kurator
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
                Produk Unggulan Nusantara
              </h2>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123B2A] hover:text-[#C66B45]"
            >
              <span>Jelajahi 24+ Produk</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. LOCAL CREATORS */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
                Pelaku Usaha Lokal
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
                Di Balik Setiap Karya
              </h2>
            </div>
            <Link
              to="/creators"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123B2A] hover:text-[#C66B45]"
            >
              <span>Lihat Semua Kreator</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCreators.map((creator) => (
              <CreatorCard key={creator.id} creator={creator} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXPLORE BY LOCATION (MAP PREVIEW) */}
      <section className="border-y border-[#242722]/10 bg-[#EDE7D9]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
                <MapPin className="h-3.5 w-3.5" />
                <span>Peta Persebaran UMKM</span>
              </span>
              <h2 className="font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
                Temukan Kreator di Sekitar Anda
              </h2>
              <p className="text-sm leading-relaxed text-[#242722]/80 sm:text-base">
                Jelajahi persebaran pelaku ekonomi kreatif di Makassar, Wajo
                (Sengkang), hingga Tana Toraja melalui peta interaktif. Klik
                lokasi untuk melihat profil usaha dan produk unggulannya.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  'Ujung Pandang',
                  'Mariso',
                  'Panakkukang',
                  'Sengkang (Wajo)',
                  'Tana Toraja',
                ].map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-[#123B2A]/20 bg-white px-3 py-1 text-xs font-medium text-[#123B2A]"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  to="/map"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-6 py-3 text-sm font-semibold text-[#F7F4EC] transition hover:bg-[#1B523B]"
                >
                  <MapIcon className="h-4 w-4 text-[#C9A96E]" />
                  <span>Buka Peta Interaktif</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Link
                to="/map"
                className="group relative block overflow-hidden rounded-2xl border border-[#242722]/15 bg-[#123B2A] shadow-lg"
              >
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
                  alt="Preview Peta Persebaran UMKM Sulawesi Selatan"
                  onError={handleImageError}
                  className="aspect-[16/9] w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-70"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#123B2A]/25">
                  <div className="flex items-center gap-3 rounded-full bg-[#F7F4EC] px-6 py-3 text-sm font-semibold text-[#123B2A] shadow-xl transition group-hover:scale-105">
                    <Compass className="h-5 w-5 text-[#C66B45]" />
                    <span>Eksplorasi 12 Titik UMKM di Peta</span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. IMPACT SECTION */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[
              {
                icon: Store,
                value: `${creators.length}`,
                label: 'Pelaku Usaha Terkurasi',
              },
              {
                icon: Package,
                value: `${products.length}+`,
                label: 'Produk Kreatif Lokal',
              },
              {
                icon: Layers,
                value: `${categories.length}`,
                label: 'Kategori Utama Ekraf',
              },
              {
                icon: MapPin,
                value: '5',
                label: 'Wilayah Sulawesi Selatan',
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#242722]/10 bg-white p-6 text-center shadow-sm"
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#123B2A]/10 text-[#123B2A]">
                  <stat.icon className="h-5 w-5" />
                </div>
                <p className="mt-4 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-[#242722]/70 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#123B2A] px-6 py-14 text-center text-[#F7F4EC] sm:px-12 sm:py-16">
            <div className="mx-auto max-w-2xl space-y-5">
              <span className="inline-block rounded-full border border-[#C9A96E]/40 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#C9A96E]">
                Dukung Ekonomi Kreatif
              </span>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                Karya Lokal Layak Dikenal Lebih Luas.
              </h2>
              <p className="text-sm leading-relaxed text-[#F7F4EC]/80 sm:text-base">
                Setiap pembelian dan apresiasi Anda membantu pengrajin, penenun,
                petani kopi, dan seniman lokal terus berkarya serta melestarikan
                warisan budaya Nusantara.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <Link
                  to="/explore"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C66B45] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#A85532]"
                >
                  <span>Mulai Jelajahi Produk</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#F7F4EC]/25 px-6 py-3.5 text-sm font-semibold text-[#F7F4EC] transition hover:bg-white/10"
                >
                  <span>Pelajari Misi Kami</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
