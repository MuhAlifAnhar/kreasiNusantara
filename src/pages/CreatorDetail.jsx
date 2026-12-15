import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Globe,
  Instagram,
  MapPin,
  MessageCircle,
  UserPlus,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/products/ProductCard';
import { buildWhatsAppUrl, handleImageError } from '../utils/formatters';

export default function CreatorDetail() {
  const { id } = useParams();
  const { creators, products, followedCreators, toggleFollowCreator } = useApp();
  const creator = creators.find((c) => c.id === id);
  const isFollowing = followedCreators.includes(id);

  if (!creator) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-[#123B2A]">
          Kreator Tidak Ditemukan
        </h1>
        <Link
          to="/creators"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-5 py-2.5 text-sm font-semibold text-[#F7F4EC]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Direktori</span>
        </Link>
      </div>
    );
  }

  const creatorProducts = products.filter((p) => p.creatorId === creator.id);
  const whatsappUrl = buildWhatsAppUrl(
    creator.whatsapp,
    `Halo ${creator.name}, saya mengenal usaha Anda melalui platform Kreasi Nusantara.`
  );

  return (
    <div className="animate-fade-in">
      {/* Cover Banner */}
      <div className="relative h-56 w-full bg-[#123B2A] sm:h-72">
        <img
          src={creator.coverImage}
          alt={creator.name}
          onError={handleImageError}
          className="h-full w-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#123B2A]/85 via-[#123B2A]/30 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        {/* Profile Header Card */}
        <div className="relative -mt-20 rounded-3xl border border-[#242722]/10 bg-white p-6 shadow-lg sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <img
                src={creator.avatar}
                alt={creator.owner}
                onError={handleImageError}
                className="h-24 w-24 rounded-2xl border-4 border-[#F7F4EC] object-cover shadow-md sm:h-28 sm:w-28"
              />
              <div>
                <span className="inline-block rounded-full bg-[#123B2A] px-3 py-1 text-xs font-semibold text-[#F7F4EC]">
                  {creator.category}
                </span>
                <h1 className="mt-2 font-display text-2xl font-bold text-[#123B2A] sm:text-3xl">
                  {creator.name}
                </h1>
                <p className="text-sm font-medium text-[#C66B45]">
                  Dikelola oleh {creator.owner}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#242722]/70">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#C66B45]" />
                    {creator.address}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#C9A96E]" />
                    Berdiri sejak {creator.established}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => toggleFollowCreator(creator.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition ${
                  isFollowing
                    ? 'border-[#C9A96E] bg-[#C9A96E] text-[#123B2A]'
                    : 'border-[#123B2A] bg-white text-[#123B2A] hover:bg-[#123B2A] hover:text-[#F7F4EC]'
                }`}
              >
                {isFollowing ? (
                  <>
                    <UserCheck className="h-4 w-4" />
                    <span>Following</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="h-4 w-4" />
                    <span>Follow</span>
                  </>
                )}
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-5 py-3 text-sm font-semibold text-[#F7F4EC] transition hover:bg-[#1B523B]"
              >
                <MessageCircle className="h-4 w-4 text-[#C9A96E]" />
                <span>Hubungi WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#242722]/10 pt-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-3">
              <h2 className="font-display text-lg font-bold text-[#123B2A]">
                Tentang Usaha &amp; Perjalanan Karya
              </h2>
              <p className="text-sm leading-relaxed text-[#242722]/85">
                {creator.description}
              </p>
              <p className="text-sm leading-relaxed text-[#242722]/75">
                {creator.story}
              </p>
            </div>

            <div className="rounded-2xl bg-[#F7F4EC] p-5 space-y-3">
              <h3 className="font-display text-base font-bold text-[#123B2A]">
                Kanal Resmi
              </h3>
              <div className="space-y-2 text-sm text-[#242722]/80">
                <div className="flex items-center gap-2">
                  <Instagram className="h-4 w-4 text-[#C66B45]" />
                  <span>{creator.social.instagram}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-[#123B2A]" />
                  <span className="truncate">{creator.social.website}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Creator Products */}
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold text-[#123B2A]">
            Produk dari {creator.name} ({creatorProducts.length})
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {creatorProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
