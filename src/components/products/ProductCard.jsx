import { Link } from 'react-router-dom';
import { Heart, MapPin, ArrowUpRight, ShoppingBag, Scale } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatRupiah, handleImageError } from '../../utils/formatters';
import Tilt3DCard from '../common/Tilt3DCard';

export default function ProductCard({ product }) {
  const { isFavorite, toggleFavorite, addToCart, comparison, toggleCompare } = useApp();
  const favored = isFavorite(product.id);
  const compared = comparison.includes(product.id);

  return (
    <Tilt3DCard maxTilt={5} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#242722]/10 bg-white shadow-xs transition-shadow duration-300 hover:shadow-2xl">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#EDE7D9]">
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={handleImageError}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Category Badge */}
        <span className="absolute left-3 top-3 rounded-full bg-[#123B2A]/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#F7F4EC] backdrop-blur-sm">
          {product.category}
        </span>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-label={favored ? 'Hapus dari favorit' : 'Tambah ke favorit'}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition ${
            favored
              ? 'border-[#C66B45] bg-[#C66B45] text-white'
              : 'border-white/50 bg-white/85 text-[#242722] hover:bg-white hover:text-[#C66B45]'
          }`}
        >
          <Heart className={`h-4 w-4 ${favored ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-[#242722]/60">
            <MapPin className="h-3.5 w-3.5 text-[#C66B45] shrink-0" />
            <span className="truncate">{product.location}</span>
          </div>

          <Link to={`/product/${product.id}`} className="mt-1.5 block">
            <h3 className="font-display text-lg font-semibold leading-snug text-[#242722] transition-colors group-hover:text-[#123B2A] line-clamp-2">
              {product.name}
            </h3>
          </Link>

          <Link
            to={`/creator/${product.creatorId}`}
            className="mt-1 inline-block text-xs font-medium text-[#C66B45] hover:underline"
          >
            {product.creatorName}
          </Link>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#242722]/10 pt-4">
          <span className="text-base font-bold text-[#123B2A]">
            {formatRupiah(product.price)}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleCompare(product.id)}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                compared
                  ? 'border-[#C9A96E] bg-[#C9A96E] text-[#123B2A]'
                  : 'border-[#242722]/15 bg-white text-[#242722]/70 hover:border-[#123B2A] hover:text-[#123B2A]'
              }`}
              title="Bandingkan Produk"
              aria-label={`Bandingkan ${product.name}`}
            >
              <Scale className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => addToCart(product, 1)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#123B2A] text-[#F7F4EC] transition hover:bg-[#1B523B]"
              title="Tambah ke Keranjang"
              aria-label={`Tambah ${product.name} ke keranjang`}
            >
              <ShoppingBag className="h-3.5 w-3.5" />
            </button>
            <Link
              to={`/product/${product.id}`}
              className="inline-flex items-center gap-1 rounded-lg bg-[#F7F4EC] px-3 py-1.5 text-xs font-semibold text-[#123B2A] transition hover:bg-[#123B2A] hover:text-[#F7F4EC]"
            >
              <span>Detail</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
      </article>
    </Tilt3DCard>
  );
}
