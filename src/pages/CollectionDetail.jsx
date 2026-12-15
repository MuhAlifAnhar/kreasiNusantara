import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/products/ProductCard';
import { handleImageError } from '../utils/formatters';

export default function CollectionDetail() {
  const { slug } = useParams();
  const { collections, products } = useApp();
  const collection = collections.find((c) => c.slug === slug);

  if (!collection) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-[#123B2A]">
          Koleksi Tidak Ditemukan
        </h1>
        <Link
          to="/collections"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-5 py-2.5 text-sm font-semibold text-[#F7F4EC]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Koleksi</span>
        </Link>
      </div>
    );
  }

  const items = products.filter((p) => collection.productIds?.includes(p.id));

  return (
    <div className="animate-fade-in">
      <div className="relative h-64 bg-[#123B2A] sm:h-80">
        <img
          src={collection.coverImage}
          alt={collection.name}
          onError={handleImageError}
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#123B2A] via-[#123B2A]/40 to-transparent">
          <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8 text-[#F7F4EC]">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C9A96E]">
              {collection.theme}
            </span>
            <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
              {collection.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#F7F4EC]/85">
              {collection.description}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
