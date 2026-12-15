import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, RotateCcw, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatRupiah, handleImageError } from '../utils/formatters';

const QUESTIONS = [
  {
    key: 'purpose',
    title: 'Apa tujuan pembelian Anda?',
    options: [
      'Oleh-oleh',
      'Hadiah untuk seseorang',
      'Koleksi pribadi',
      'Kebutuhan sehari-hari',
      'Dekorasi rumah',
    ],
  },
  {
    key: 'category',
    title: 'Kategori produk apa yang Anda minati?',
    options: ['Kuliner', 'Fesyen', 'Kriya', 'Seni', 'Bebas'],
  },
  {
    key: 'budget',
    title: 'Berapa kisaran anggaran Anda?',
    options: [
      'Di bawah Rp50.000',
      'Rp50.000–Rp100.000',
      'Rp100.000–Rp250.000',
      'Rp250.000–Rp500.000',
      'Di atas Rp500.000',
      'Bebas',
    ],
  },
  {
    key: 'location',
    title: 'Preferensi wilayah asal karya?',
    options: [
      'Makassar',
      'Wajo (Sengkang)',
      'Tana Toraja',
      'Seluruh Sulawesi Selatan',
    ],
  },
  {
    key: 'style',
    title: 'Gaya produk seperti apa yang Anda sukai?',
    options: [
      'Tradisional',
      'Modern',
      'Handmade',
      'Ramah lingkungan',
      'Produk unik dan eksklusif',
    ],
  },
];

function matchBudget(price, budget) {
  if (budget === 'Bebas') return true;
  if (budget === 'Di bawah Rp50.000') return price < 50000;
  if (budget === 'Rp50.000–Rp100.000') return price >= 50000 && price <= 100000;
  if (budget === 'Rp100.000–Rp250.000') return price > 100000 && price <= 250000;
  if (budget === 'Rp250.000–Rp500.000') return price > 250000 && price <= 500000;
  if (budget === 'Di atas Rp500.000') return price > 500000;
  return true;
}

export default function ProductFinder() {
  const { products, setProductPreferences, awardPoints, addToCart } = useApp();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [completed, setCompleted] = useState(false);

  const currentQ = QUESTIONS[step];

  const handleSelect = (option) => {
    const nextAnswers = { ...answers, [currentQ.key]: option };
    setAnswers(nextAnswers);

    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setProductPreferences(nextAnswers);
      awardPoints('finder-complete', 10, 'Menyelesaikan AI-Like Product Finder');
      setCompleted(true);
    }
  };

  const results = useMemo(() => {
    if (!completed) return [];
    return products
      .map((p) => {
        let score = 0;
        const reasons = [];

        if (answers.category === 'Bebas' || p.category === answers.category) {
          score += 30;
          if (answers.category !== 'Bebas') reasons.push(`Kategori ${p.category}`);
        }
        if (matchBudget(p.price, answers.budget)) {
          score += 25;
          if (answers.budget !== 'Bebas') reasons.push('Sesuai anggaran');
        }
        if (
          answers.location === 'Seluruh Sulawesi Selatan' ||
          p.location.toLowerCase().includes(answers.location.toLowerCase())
        ) {
          score += 20;
          if (answers.location !== 'Seluruh Sulawesi Selatan')
            reasons.push(`Asal ${p.location}`);
        }
        if (p.isFeatured || p.isEditorPick) {
          score += 15;
          reasons.push('Pilihan kurator');
        }
        score += 10;

        return {
          product: p,
          score: Math.min(100, score),
          reasons: reasons.length ? reasons : ['Rekomendasi umum'],
        };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  }, [completed, products, answers]);

  const resetQuiz = () => {
    setStep(0);
    setAnswers({});
    setCompleted(false);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#123B2A]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#123B2A]">
          <Sparkles className="h-3.5 w-3.5 text-[#C66B45]" />
          <span>Smart Product Recommendation</span>
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#123B2A] sm:text-4xl">
          Temukan Karya yang Cocok Untukmu
        </h1>
        <p className="mt-2 text-sm text-[#242722]/75">
          Jawab 5 pertanyaan singkat untuk mendapatkan rekomendasi produk
          ekonomi kreatif yang paling sesuai dengan kebutuhan Anda.
        </p>
      </div>

      {!completed ? (
        <div className="mt-10 rounded-3xl border border-[#242722]/10 bg-white p-6 shadow-sm sm:p-10">
          {/* Progress */}
          <div className="flex items-center justify-between text-xs font-semibold text-[#242722]/60">
            <span>
              Pertanyaan {step + 1} dari {QUESTIONS.length}
            </span>
            <span>{Math.round(((step + 1) / QUESTIONS.length) * 100)}%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EDE7D9]">
            <div
              className="h-full rounded-full bg-[#123B2A] transition-all duration-300"
              style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
            />
          </div>

          <h2 className="mt-8 font-display text-2xl font-bold text-[#123B2A]">
            {currentQ.title}
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {currentQ.options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelect(opt)}
                className="flex items-center justify-between rounded-2xl border border-[#242722]/15 bg-[#F7F4EC]/50 px-5 py-4 text-left text-sm font-semibold text-[#242722] transition hover:border-[#123B2A] hover:bg-[#123B2A] hover:text-[#F7F4EC]"
              >
                <span>{opt}</span>
                <ArrowRight className="h-4 w-4 opacity-60" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-10 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#C9A96E]/40 bg-white p-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C66B45]">
                Hasil Pencocokan
              </p>
              <h2 className="font-display text-xl font-bold text-[#123B2A]">
                {results.length} Produk Paling Cocok Untuk Anda
              </h2>
            </div>
            <button
              type="button"
              onClick={resetQuiz}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#242722]/15 px-4 py-2 text-xs font-semibold text-[#242722] hover:border-[#123B2A]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Ulangi Kuis</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map(({ product, score, reasons }) => (
              <div
                key={product.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#242722]/10 bg-white shadow-xs"
              >
                <div className="relative aspect-[4/3] bg-[#EDE7D9]">
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={handleImageError}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-[#123B2A] px-3 py-1 text-xs font-bold text-[#C9A96E]">
                    {score}% Cocok
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-semibold text-[#C66B45]">
                      {reasons.join(' • ')}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#123B2A]">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#242722]/65">
                      {product.creatorName} &bull; {product.location}
                    </p>
                    <p className="mt-2 text-base font-bold text-[#123B2A]">
                      {formatRupiah(product.price)}
                    </p>
                  </div>
                  <div className="mt-4 flex gap-2 border-t border-[#242722]/10 pt-4">
                    <Link
                      to={`/product/${product.id}`}
                      className="flex-1 rounded-xl bg-[#F7F4EC] py-2 text-center text-xs font-semibold text-[#123B2A] hover:bg-[#123B2A] hover:text-white"
                    >
                      Lihat Produk
                    </Link>
                    <button
                      type="button"
                      onClick={() => addToCart(product, 1)}
                      className="inline-flex items-center justify-center rounded-xl bg-[#123B2A] px-3 py-2 text-xs font-semibold text-[#F7F4EC] hover:bg-[#1B523B]"
                      title="Tambah ke Keranjang"
                    >
                      <ShoppingBag className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
