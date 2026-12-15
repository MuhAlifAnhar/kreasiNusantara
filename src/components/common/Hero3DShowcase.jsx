import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { formatRupiah, handleImageError } from '../../utils/formatters';

export default function Hero3DShowcase({ products }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x: y, y: x });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      className="relative perspective-1200 py-4"
    >
      {/* Procedural 3D Nusantara Cultural Ornaments */}
      <div className="pointer-events-none absolute -right-8 -top-6 h-64 w-64 rounded-full border border-[#C9A96E]/35 animate-spin-slow" />
      <div className="pointer-events-none absolute -left-6 bottom-4 h-44 w-44 rounded-full border-2 border-dashed border-[#123B2A]/15 animate-spin-slow" />
      <div className="pointer-events-none absolute right-12 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-[#C9A96E]/15 blur-2xl" />

      {/* 3D Layered Composition */}
      <div
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="preserve-3d grid grid-cols-2 gap-4 sm:gap-5"
      >
        <div className="space-y-4 sm:space-y-5">
          {products[0] && (
            <Link
              to={`/product/${products[0].id}`}
              className="group relative block overflow-hidden rounded-3xl border border-[#242722]/10 bg-white p-2 shadow-xl transition hover:shadow-2xl animate-float-slow"
            >
              <img
                src={products[0].image}
                alt={products[0].name}
                onError={handleImageError}
                className="aspect-[4/5] w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#F7F4EC]/92 p-3 backdrop-blur-md shadow-md">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C66B45]">
                  {products[0].category}
                </span>
                <p className="truncate font-display text-sm font-bold text-[#123B2A]">
                  {products[0].name}
                </p>
                <p className="text-xs font-semibold text-[#242722]/75">
                  {formatRupiah(products[0].price)}
                </p>
              </div>
            </Link>
          )}

          {products[1] && (
            <Link
              to={`/product/${products[1].id}`}
              className="group relative block overflow-hidden rounded-3xl border border-[#242722]/10 bg-white p-2 shadow-lg transition hover:shadow-2xl"
            >
              <img
                src={products[1].image}
                alt={products[1].name}
                onError={handleImageError}
                className="aspect-[4/3] w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          )}
        </div>

        <div className="space-y-4 pt-8 sm:space-y-5 sm:pt-10">
          {products[2] && (
            <Link
              to={`/product/${products[2].id}`}
              className="group relative block overflow-hidden rounded-3xl border border-[#242722]/10 bg-white p-2 shadow-lg transition hover:shadow-2xl animate-float-delayed"
            >
              <img
                src={products[2].image}
                alt={products[2].name}
                onError={handleImageError}
                className="aspect-[4/3] w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-[#123B2A]/90 px-2.5 py-1 text-[10px] font-semibold text-[#C9A96E] backdrop-blur-xs">
                <Sparkles className="h-3 w-3" />
                <span>Kurasi 3D</span>
              </div>
            </Link>
          )}

          {products[3] && (
            <Link
              to={`/product/${products[3].id}`}
              className="group relative block overflow-hidden rounded-3xl border border-[#242722]/10 bg-white p-2 shadow-xl transition hover:shadow-2xl"
            >
              <img
                src={products[3].image}
                alt={products[3].name}
                onError={handleImageError}
                className="aspect-[4/5] w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#123B2A]/92 p-3 text-[#F7F4EC] backdrop-blur-md shadow-md">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A96E]">
                  {products[3].category}
                </span>
                <p className="truncate font-display text-sm font-bold">
                  {products[3].name}
                </p>
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
