import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/products/ProductCard';
import { handleImageError } from '../utils/formatters';

export default function CulturalStoryDetail() {
  const { id } = useParams();
  const { culturalStories, products, creators, awardPoints } = useApp();
  const story = culturalStories.find((s) => s.id === id);

  useEffect(() => {
    if (story) {
      awardPoints(`story-${story.id}`, 10, `Membaca cerita "${story.title}"`);
    }
  }, [id]);

  if (!story) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-[#123B2A]">
          Cerita Budaya Tidak Ditemukan
        </h1>
        <Link
          to="/cultural-stories"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-5 py-2.5 text-sm font-semibold text-[#F7F4EC]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Jejak Budaya</span>
        </Link>
      </div>
    );
  }

  const relatedProducts = products.filter((p) =>
    story.relatedProductIds?.includes(p.id)
  );
  const creator = creators.find((c) => c.id === story.creatorId);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-in">
      <Link
        to="/cultural-stories"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#123B2A] hover:text-[#C66B45]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Kembali ke Jejak Budaya</span>
      </Link>

      <article className="mt-6 space-y-8">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#123B2A] px-3 py-1 text-xs font-semibold text-[#F7F4EC]">
              {story.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#C66B45]">
              <MapPin className="h-3.5 w-3.5" />
              {story.origin}
            </span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
            {story.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#242722]/80">
            {story.summary}
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#242722]/10 bg-white shadow-sm">
          <img
            src={story.coverImage}
            alt={story.title}
            onError={handleImageError}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#C9A96E]/40 bg-[#EDE7D9]/50 p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#123B2A]">
              <Sparkles className="h-4 w-4 text-[#C66B45]" />
              <span>Filosofi &amp; Makna Budaya</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#242722]/85">
              {story.philosophy}
            </p>
          </div>
          <div className="rounded-2xl border border-[#242722]/10 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#123B2A]">
              Bahan &amp; Proses Pembuatan
            </h2>
            <p className="mt-2 text-xs font-semibold text-[#C66B45]">
              Bahan: {story.materials}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#242722]/80">
              {story.process}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#242722]/10 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-[#123B2A]">
            Tradisi &amp; Pelestarian
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#242722]/80">
            {story.tradition}
          </p>
          {creator && (
            <div className="mt-4 pt-4 border-t border-[#242722]/10 flex items-center justify-between">
              <span className="text-xs text-[#242722]/65">
                Pelaku Usaha Terkait: <strong className="text-[#123B2A]">{creator.name}</strong>
              </span>
              <Link
                to={`/creator/${creator.id}`}
                className="text-xs font-semibold text-[#C66B45] hover:underline"
              >
                Lihat Profil Kreator &rarr;
              </Link>
            </div>
          )}
        </div>
      </article>

      {relatedProducts.length > 0 && (
        <section className="mt-14 border-t border-[#242722]/10 pt-10">
          <h2 className="font-display text-2xl font-bold text-[#123B2A]">
            Produk Terkait Cerita Ini
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
