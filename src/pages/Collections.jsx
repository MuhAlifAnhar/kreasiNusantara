import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { handleImageError } from '../utils/formatters';

export default function Collections() {
  const { collections } = useApp();
  const published = collections.filter((c) => c.status === 'Published');

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-in">
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
          Koleksi Pilihan
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
          Karya Lokal dalam Satu Cerita
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#242722]/75 sm:text-base">
          Kurasi tematik produk ekonomi kreatif Sulawesi Selatan untuk oleh-oleh,
          hadiah, maupun koleksi pribadi.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {published.map((col) => (
          <Link
            key={col.id}
            to={`/collections/${col.slug}`}
            className="group relative overflow-hidden rounded-3xl border border-[#242722]/10 bg-[#123B2A] text-[#F7F4EC] shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="aspect-[16/9] overflow-hidden">
              <img
                src={col.coverImage}
                alt={col.name}
                onError={handleImageError}
                className="h-full w-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#123B2A] via-[#123B2A]/45 to-transparent p-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#C9A96E]">
                  {col.theme}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
                  <Layers className="h-3.5 w-3.5" />
                  {col.productIds?.length || 0} Produk
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">
                {col.name}
              </h2>
              <p className="mt-1.5 line-clamp-2 text-xs text-[#F7F4EC]/85">
                {col.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C9A96E]">
                <span>Lihat Koleksi</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
