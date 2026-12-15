import { useEffect, useRef, useState, useMemo } from 'react';
import L from 'leaflet';
import {
  MapPin,
  Plus,
  Trash2,
  Bookmark,
  ExternalLink,
  Route as RouteIcon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function CreativeRoute() {
  const { creators, categories, savedRoutes, saveRoute, deleteSavedRoute } = useApp();
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  const [filterCat, setFilterCat] = useState('Semua');
  const [selectedIds, setSelectedIds] = useState([]);
  const [routeName, setRouteName] = useState('');

  const filteredCreators = useMemo(() => {
    if (filterCat === 'Semua') return creators;
    return creators.filter((c) => c.category === filterCat);
  }, [creators, filterCat]);

  const destinations = useMemo(
    () => selectedIds.map((id) => creators.find((c) => c.id === id)).filter(Boolean),
    [selectedIds, creators]
  );

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;
    const map = L.map(mapRef.current, {
      center: [-5.1477, 119.4327],
      zoom: 12,
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);
    mapInstance.current = map;

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;

    map.eachLayer((layer) => {
      if (layer instanceof L.Marker || layer instanceof L.Polyline) {
        map.removeLayer(layer);
      }
    });

    filteredCreators.forEach((c) => {
      const inRoute = selectedIds.includes(c.id);
      const icon = L.divIcon({
        className: 'custom-route-marker',
        html: `<div style="width:26px;height:26px;border-radius:9999px;background:${
          inRoute ? '#C66B45' : '#123B2A'
        };border:3px solid #C9A96E;box-shadow:0 3px 8px rgba(0,0,0,0.3);"></div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 13],
      });
      L.marker(c.coordinates, { icon })
        .addTo(map)
        .bindPopup(`<strong>${c.name}</strong><br/>${c.location}`);
    });

    if (destinations.length >= 2) {
      L.polyline(
        destinations.map((d) => d.coordinates),
        { color: '#C66B45', weight: 3, dashArray: '6, 6' }
      ).addTo(map);
    }
  }, [filteredCreators, selectedIds, destinations]);

  const toggleDestination = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSaveRoute = (e) => {
    e.preventDefault();
    if (!routeName.trim() || destinations.length === 0) return;
    saveRoute({
      name: routeName.trim(),
      creatorIds: selectedIds,
    });
    setRouteName('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10 animate-fade-in">
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
          Jelajah Rute Kreatif
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
          Temukan Cerita di Setiap Perjalanan
        </h1>
        <p className="mt-2 text-sm text-[#242722]/75">
          Pilih beberapa lokasi UMKM untuk menyusun daftar kunjungan kreatif Anda
          di Makassar dan Sulawesi Selatan.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Creator Picker & Route Planner */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#242722]/10 bg-white p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#123B2A]">
                Pilih Destinasi UMKM
              </h2>
              <select
                value={filterCat}
                onChange={(e) => setFilterCat(e.target.value)}
                className="rounded-lg border border-[#242722]/15 px-2.5 py-1 text-xs"
              >
                <option value="Semua">Semua</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="max-h-60 space-y-2 overflow-y-auto pr-1">
              {filteredCreators.map((c) => {
                const added = selectedIds.includes(c.id);
                return (
                  <div
                    key={c.id}
                    className="flex items-center justify-between rounded-xl border border-[#242722]/10 p-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-[#123B2A] truncate">{c.name}</p>
                      <p className="text-xs text-[#242722]/60">{c.location}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleDestination(c.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        added
                          ? 'bg-[#C66B45] text-white'
                          : 'bg-[#F7F4EC] text-[#123B2A] hover:bg-[#123B2A] hover:text-white'
                      }`}
                    >
                      {added ? 'Hapus' : 'Tambah'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Route */}
          <div className="rounded-2xl border border-[#C9A96E]/40 bg-white p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#123B2A]">
                <RouteIcon className="h-4 w-4 text-[#C66B45]" />
                <span>Daftar Perjalanan ({destinations.length})</span>
              </h2>
            </div>

            {destinations.length === 0 ? (
              <p className="text-xs text-[#242722]/65">
                Belum ada destinasi dipilih. Klik &ldquo;Tambah&rdquo; pada daftar di atas.
              </p>
            ) : (
              <div className="space-y-2">
                {destinations.map((d, idx) => (
                  <div
                    key={d.id}
                    className="flex items-center justify-between rounded-xl bg-[#F7F4EC] px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-semibold text-[#123B2A]">
                      {idx + 1}. {d.name}
                    </span>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${d.coordinates[0]},${d.coordinates[1]}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#C66B45] hover:underline"
                    >
                      <span>Maps</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                ))}

                <form onSubmit={handleSaveRoute} className="mt-3 flex gap-2 pt-2">
                  <input
                    type="text"
                    required
                    value={routeName}
                    onChange={(e) => setRouteName(e.target.value)}
                    placeholder="Nama rute (mis: Wisata Kriya Makassar)"
                    className="flex-1 rounded-xl border border-[#242722]/15 px-3 py-2 text-xs focus:border-[#123B2A] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-xl bg-[#123B2A] px-3.5 py-2 text-xs font-semibold text-[#F7F4EC]"
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                    <span>Simpan</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Right: Map */}
        <div className="lg:col-span-7">
          <div
            ref={mapRef}
            className="h-[520px] w-full rounded-2xl border border-[#242722]/15 shadow-sm"
          />
        </div>
      </div>

      {/* Saved Routes */}
      {savedRoutes.length > 0 && (
        <section className="rounded-2xl border border-[#242722]/10 bg-white p-6">
          <h2 className="font-display text-xl font-bold text-[#123B2A]">
            Rute Tersimpan ({savedRoutes.length})
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {savedRoutes.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between rounded-xl border border-[#242722]/10 bg-[#F7F4EC]/60 p-4"
              >
                <div>
                  <p className="font-semibold text-sm text-[#123B2A]">{r.name}</p>
                  <p className="text-xs text-[#242722]/65">
                    {r.creatorIds.length} destinasi
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedIds(r.creatorIds)}
                    className="rounded-lg bg-[#123B2A] px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    Muat
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteSavedRoute(r.id)}
                    className="rounded-lg p-1.5 text-[#C66B45] hover:bg-[#C66B45]/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
