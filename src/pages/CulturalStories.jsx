import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { handleImageError } from '../utils/formatters';

export default function CulturalStories() {
  const { culturalStories, categories } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('Semua');

  const filtered = useMemo(() => {
    return culturalStories.filter((s) => {
      const matchSearch =
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.region.toLowerCase().includes(search.toLowerCase());
      const matchCat = selectedCat === 'Semua' || s.category === selectedCat;
      return matchSearch && matchCat;
    });
  }, [culturalStories, search, selectedCat]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-in">
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
          Jejak Budaya
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
          Cerita di Balik Setiap Karya
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#242722]/75 sm:text-base">
          Pelajari asal-usul, filosofi motif, bahan alami, dan tradisi luhur
          yang melatari lahirnya karya ekonomi kreatif Sulawesi Selatan.
        </p>
      </div>

      {/* Filter */}
      <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#242722]/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#242722]/45" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari cerita budaya atau wilayah..."
            className="w-full rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 py-2 pl-10 pr-4 text-sm focus:border-[#123B2A] focus:bg-white focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {['Semua', ...categories.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                selectedCat === cat
                  ? 'bg-[#123B2A] text-[#F7F4EC]'
                  : 'bg-[#F7F4EC] text-[#242722] hover:bg-[#EDE7D9]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        {filtered.map((story) => (
          <article
            key={story.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-[#242722]/10 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-[#EDE7D9]">
              <img
                src={story.coverImage}
                alt={story.title}
                onError={handleImageError}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-[#123B2A]/90 px-3 py-1 text-xs font-semibold text-[#F7F4EC]">
                {story.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="inline-flex items-center gap-1 text-xs font-medium text-[#C66B45]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{story.region}</span>
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#123B2A]">
                  {story.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#242722]/75">
                  {story.summary}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#242722]/10">
                <Link
                  to={`/cultural-stories/${story.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#123B2A] hover:text-[#C66B45]"
                >
                  <span>Baca Cerita Budaya</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
