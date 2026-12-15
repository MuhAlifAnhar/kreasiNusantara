import { useEffect, useRef, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import { MapPin, Search, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { handleImageError } from '../utils/formatters';

export default function MapPage() {
  const { creators, categories } = useApp();
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [activeCreatorId, setActiveCreatorId] = useState(creators[0]?.id || '');

  const filteredCreators = useMemo(() => {
    return creators.filter((c) => {
      const matchSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.location.toLowerCase().includes(search.toLowerCase());
      const matchCategory =
        selectedCategory === 'Semua' || c.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [creators, search, selectedCategory]);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [-5.1477, 119.4327], // Makassar
      zoom: 12,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Markers when filteredCreators changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers
    Object.values(markersRef.current).forEach((m) => m.remove());
    markersRef.current = {};

    const customIcon = L.divIcon({
      className: 'custom-kn-marker',
      html: `<div style="width:28px;height:28px;border-radius:9999px;background:#123B2A;border:3px solid #C9A96E;box-shadow:0 4px 10px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;"><div style="width:8px;height:8px;border-radius:9999px;background:#F7F4EC;"></div></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      popupAnchor: [0, -14],
    });

    filteredCreators.forEach((creator) => {
      const marker = L.marker(creator.coordinates, { icon: customIcon }).addTo(map);
      const popupHtml = `
        <div style="min-width:210px;font-family:'Plus Jakarta Sans',sans-serif;">
          <img src="${creator.coverImage}" alt="${creator.name}" style="width:100%;height:95px;object-fit:cover;border-radius:8px;margin-bottom:8px;" />
          <span style="display:inline-block;background:#123B2A;color:#F7F4EC;font-size:10px;font-weight:600;padding:2px 8px;border-radius:999px;">${creator.category}</span>
          <h4 style="margin:6px 0 2px;font-size:14px;font-weight:700;color:#123B2A;">${creator.name}</h4>
          <p style="margin:0;font-size:11px;color:#555;">${creator.location}</p>
        </div>
      `;
      marker.bindPopup(popupHtml);
      marker.on('click', () => {
        setActiveCreatorId(creator.id);
      });
      markersRef.current[creator.id] = marker;
    });
  }, [filteredCreators]);

  const handleSelectCreator = (creator) => {
    setActiveCreatorId(creator.id);
    const map = mapInstanceRef.current;
    const marker = markersRef.current[creator.id];
    if (map && marker) {
      map.flyTo(creator.coordinates, 14, { duration: 0.8 });
      marker.openPopup();
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-in">
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
          Pemetaan Spasial UMKM
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
          Peta Persebaran Ekonomi Kreatif
        </h1>
        <p className="mt-2 text-sm text-[#242722]/75 sm:text-base">
          Klik marker pada peta atau pilih pelaku usaha di samping untuk melihat
          lokasi studio dan bengkel karya di Makassar &amp; Sulawesi Selatan.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#242722]/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#242722]/45" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama usaha atau wilayah..."
            className="w-full rounded-xl border border-[#242722]/15 bg-[#F7F4EC]/50 py-2 pl-10 pr-4 text-sm text-[#242722] focus:border-[#123B2A] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {['Semua', ...categories.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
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

      {/* Map + Sidebar List */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Sidebar List */}
        <div className="lg:col-span-4 space-y-3 max-h-[540px] overflow-y-auto pr-1">
          {filteredCreators.map((creator) => {
            const isActive = activeCreatorId === creator.id;
            return (
              <div
                key={creator.id}
                onClick={() => handleSelectCreator(creator)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleSelectCreator(creator)}
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  isActive
                    ? 'border-[#123B2A] bg-white shadow-md'
                    : 'border-[#242722]/10 bg-white/75 hover:bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <img
                    src={creator.avatar}
                    alt={creator.owner}
                    onError={handleImageError}
                    className="h-12 w-12 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C66B45]">
                      {creator.category}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#123B2A] truncate">
                      {creator.name}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-[#242722]/65">
                      <MapPin className="h-3 w-3 shrink-0 text-[#C66B45]" />
                      <span className="truncate">{creator.location}</span>
                    </p>
                  </div>
                  <Link
                    to={`/creator/${creator.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-lg bg-[#F7F4EC] p-2 text-[#123B2A] hover:bg-[#123B2A] hover:text-[#F7F4EC]"
                    title="Lihat Profil Lengkap"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Leaflet Map */}
        <div className="lg:col-span-8">
          <div
            ref={mapContainerRef}
            className="h-[460px] w-full rounded-2xl border border-[#242722]/15 shadow-sm lg:h-[540px]"
          />
        </div>
      </div>
    </div>
  );
}
