import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  MapPin,
  MessageCircle,
  Share2,
  Sparkles,
  Store,
  ShoppingBag,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  buildWhatsAppUrl,
  formatRupiah,
  handleImageError,
} from '../utils/formatters';
import ProductCard from '../components/products/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const {
    products,
    creators,
    isFavorite,
    toggleFavorite,
    addToCart,
    trackProductView,
    showToast,
  } = useApp();
  const product = products.find((p) => p.id === id);
  const creator = product
    ? creators.find((c) => c.id === product.creatorId)
    : null;

  const [activeImage, setActiveImage] = useState(product?.image || '');

  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      trackProductView(product);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#123B2A]">
          Produk Tidak Ditemukan
        </h1>
        <p className="mt-3 text-sm text-[#242722]/75">
          Produk yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-5 py-2.5 text-sm font-semibold text-[#F7F4EC]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Katalog</span>
        </Link>
      </div>
    );
  }

  const gallery =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.image];

  const relatedProducts = products.filter(
    (p) => p.creatorId === product.creatorId && p.id !== product.id
  ).slice(0, 4);

  const favored = isFavorite(product.id);
  const whatsappUrl = buildWhatsAppUrl(
    product.whatsapp,
    `Halo ${product.creatorName}, saya tertarik dengan produk "${product.name}" (${formatRupiah(
      product.price
    )}) yang saya temukan di Kreasi Nusantara. Apakah masih tersedia?`
  );

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} — Kreasi Nusantara`,
          text: `Lihat karya lokal "${product.name}" dari ${product.creatorName}`,
          url,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast('Tautan produk berhasil disalin!');
    } catch {
      showToast('Tautan siap dibagikan', 'info');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-in">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-xs text-[#242722]/65">
        <Link to="/" className="hover:text-[#123B2A]">
          Beranda
        </Link>
        <span>/</span>
        <Link to="/explore" className="hover:text-[#123B2A]">
          Jelajahi Produk
        </Link>
        <span>/</span>
        <span className="font-medium text-[#123B2A] truncate">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="overflow-hidden rounded-2xl border border-[#242722]/10 bg-white shadow-sm">
            <img
              src={activeImage || product.image}
              alt={product.name}
              onError={handleImageError}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          {gallery.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                    activeImage === img
                      ? 'border-[#123B2A]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    onError={handleImageError}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#123B2A] px-3 py-1 text-xs font-semibold text-[#F7F4EC]">
                {product.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EDE7D9] px-3 py-1 text-xs font-medium text-[#242722]">
                <MapPin className="h-3.5 w-3.5 text-[#C66B45]" />
                {product.location}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#123B2A] sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-3 text-2xl font-bold text-[#C66B45]">
              {formatRupiah(product.price)}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#242722]/85 sm:text-base">
            {product.description}
          </p>

          {/* Cerita di Balik Karya */}
          <div className="rounded-2xl border border-[#C9A96E]/40 bg-[#EDE7D9]/55 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#123B2A]">
              <Sparkles className="h-4 w-4 text-[#C66B45]" />
              <span>Cerita di Balik Karya</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#242722]/85 italic">
              “{product.story}”
            </p>
          </div>

          {/* Creator Box */}
          {creator && (
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#242722]/10 bg-white p-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={creator.avatar}
                  alt={creator.owner}
                  onError={handleImageError}
                  className="h-12 w-12 rounded-xl object-cover"
                />
                <div>
                  <p className="text-xs text-[#242722]/60">Pelaku Usaha</p>
                  <Link
                    to={`/creator/${creator.id}`}
                    className="font-display text-base font-bold text-[#123B2A] hover:underline"
                  >
                    {creator.name}
                  </Link>
                  <p className="text-xs text-[#242722]/70">{creator.location}</p>
                </div>
              </div>
              <Link
                to={`/creator/${creator.id}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#123B2A]/20 px-3.5 py-2 text-xs font-semibold text-[#123B2A] transition hover:bg-[#123B2A] hover:text-[#F7F4EC]"
              >
                <Store className="h-3.5 w-3.5" />
                <span>Profil Usaha</span>
              </Link>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => addToCart(product, 1)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#123B2A] px-6 py-3.5 text-sm font-semibold text-[#F7F4EC] shadow-sm transition hover:bg-[#1B523B]"
            >
              <ShoppingBag className="h-4 w-4 text-[#C9A96E]" />
              <span>Tambah ke Keranjang</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#123B2A] bg-white px-5 py-3.5 text-sm font-semibold text-[#123B2A] transition hover:bg-[#123B2A] hover:text-[#F7F4EC]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => toggleFavorite(product.id)}
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-sm font-semibold transition ${
                favored
                  ? 'border-[#C66B45] bg-[#C66B45] text-white'
                  : 'border-[#242722]/20 bg-white text-[#242722] hover:border-[#C66B45] hover:text-[#C66B45]'
              }`}
              aria-label="Favoritkan produk"
            >
              <Heart className={`h-4 w-4 ${favored ? 'fill-current' : ''}`} />
              <span>{favored ? 'Disimpan' : 'Favorit'}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#242722]/20 bg-white px-4 py-3.5 text-sm font-semibold text-[#242722] transition hover:border-[#123B2A] hover:text-[#123B2A]"
              aria-label="Bagikan produk"
            >
              <Share2 className="h-4 w-4" />
              <span>Bagikan</span>
            </button>
          </div>
        </div>
      </div>

      {/* Related Products from same creator */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-[#242722]/10 pt-12">
          <h2 className="font-display text-2xl font-bold text-[#123B2A]">
            Karya Lainnya dari {product.creatorName}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
