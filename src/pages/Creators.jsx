import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import CreatorCard from '../components/creators/CreatorCard';

export default function Creators() {
  const { creators, categories } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const filteredCreators = useMemo(() => {
    return creators.filter((c) => {
      const matchSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.owner.toLowerCase().includes(search.toLowerCase()) ||
        c.location.toLowerCase().includes(search.toLowerCase());
      const matchCategory =
        selectedCategory === 'Semua' || c.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [creators, search, selectedCategory]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-in">
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
          Direktori Pelaku Usaha
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
          Kreator &amp; UMKM Lokal
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#242722]/75 sm:text-base">
          Kenali para pengrajin, penenun, petani kopi, dan seniman di balik
          setiap karya autentik Sulawesi Selatan.
        </p>
      </div>

      {/* Filter */}
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#242722]/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#242722]/45" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama usaha, pemilik, atau wilayah..."
            className="w-full rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 py-2.5 pl-10 pr-4 text-sm text-[#242722] focus:border-[#123B2A] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {['Semua', ...categories.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                selectedCategory === cat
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
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredCreators.map((creator) => (
          <CreatorCard key={creator.id} creator={creator} />
        ))}
      </div>
    </div>
  );
}
