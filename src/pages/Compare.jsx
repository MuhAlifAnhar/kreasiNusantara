import { Link } from 'react-router-dom';
import {
  Scale,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Plus,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatRupiah, handleImageError } from '../utils/formatters';

export default function Compare() {
  const {
    products,
    comparison,
    toggleCompare,
    clearComparison,
    addToCart,
  } = useApp();

  const comparedProducts = comparison
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  if (comparedProducts.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center animate-fade-in">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EDE7D9] text-[#123B2A]">
          <Scale className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold text-[#123B2A]">
          Belum Ada Produk Dibandingkan
        </h1>
        <p className="mt-2 text-sm text-[#242722]/75">
          Pilih hingga 3 produk dari katalog untuk membandingkan harga, lokasi,
          dan cerita di balik karya secara berdampingan.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-6 py-3 text-sm font-semibold text-[#F7F4EC] hover:bg-[#1B523B]"
        >
          <span>Jelajahi Produk</span>
          <ArrowRight className="h-4 w-4 text-[#C9A96E]" />
        </Link>
      </div>
    );
  }

  const rows = [
    { label: 'Kategori', render: (p) => p.category },
    { label: 'Harga', render: (p) => formatRupiah(p.price), highlight: true },
    { label: 'Pelaku Usaha', render: (p) => p.creatorName },
    { label: 'Lokasi', render: (p) => p.location },
    { label: 'Deskripsi', render: (p) => p.description },
    { label: 'Cerita di Balik Karya', render: (p) => p.story || '-' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-in">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
            Perbandingan Produk ({comparedProducts.length}/3)
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
            Bandingkan Karya Lokal
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {comparedProducts.length < 3 && (
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#123B2A] px-4 py-2 text-xs font-semibold text-[#123B2A] hover:bg-[#123B2A] hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambah Produk</span>
            </Link>
          )}
          <button
            type="button"
            onClick={clearComparison}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C66B45]/10 px-4 py-2 text-xs font-semibold text-[#C66B45] hover:bg-[#C66B45] hover:text-white"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Kosongkan</span>
          </button>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-[#242722]/10 bg-white shadow-xs">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#242722]/10 bg-[#F7F4EC]/60">
              <th className="w-44 p-5 text-xs font-semibold uppercase tracking-wider text-[#242722]/65">
                Atribut
              </th>
              {comparedProducts.map((p) => (
                <th key={p.id} className="p-5 align-top">
                  <div className="space-y-3">
                    <img
                      src={p.image}
                      alt={p.name}
                      onError={handleImageError}
                      className="h-36 w-full rounded-xl object-cover bg-[#EDE7D9]"
                    />
                    <Link
                      to={`/product/${p.id}`}
                      className="block font-display text-base font-bold text-[#123B2A] hover:underline"
                    >
                      {p.name}
                    </Link>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => addToCart(p, 1)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#123B2A] px-3 py-1.5 text-xs font-semibold text-[#F7F4EC] hover:bg-[#1B523B]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>Keranjang</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleCompare(p.id)}
                        className="rounded-lg border border-[#242722]/15 px-2.5 py-1.5 text-xs font-semibold text-[#C66B45] hover:bg-[#C66B45]/10"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#242722]/10">
            {rows.map((row) => (
              <tr key={row.label}>
                <td className="bg-[#F7F4EC]/30 p-5 text-xs font-semibold uppercase tracking-wider text-[#242722]/70 align-top">
                  {row.label}
                </td>
                {comparedProducts.map((p) => (
                  <td
                    key={p.id}
                    className={`p-5 align-top leading-relaxed ${
                      row.highlight
                        ? 'text-base font-bold text-[#C66B45]'
                        : 'text-sm text-[#242722]/85'
                    }`}
                  >
                    {row.render(p)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
