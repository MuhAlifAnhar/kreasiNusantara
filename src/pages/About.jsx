import { Link } from 'react-router-dom';
import { Compass, HeartHandshake, Sparkles, Globe2, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="border-b border-[#242722]/10 bg-[#123B2A] py-16 text-[#F7F4EC] sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">
            Tentang Kreasi Nusantara
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
            Menghubungkan Warisan Budaya dengan Ekonomi Digital Masa Kini
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-[#F7F4EC]/80 sm:text-base">
            KREASI NUSANTARA adalah platform kurasi dan penemuan ekonomi kreatif
            lokal yang lahir dari semangat untuk mengangkat martabat karya
            UMKM, pengrajin, dan seniman Sulawesi Selatan agar dikenal lebih luas.
          </p>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-[#242722]/10 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#123B2A]/10 text-[#123B2A]">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-[#123B2A]">
              Visi Kami
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#242722]/80 sm:text-base">
              Menjadi etalase digital terdepan bagi ekonomi kreatif daerah di
              Indonesia, di mana setiap produk lokal dihargai bukan hanya karena
              fungsinya, tetapi juga cerita, ketekunan, dan nilai budayanya.
            </p>
          </div>

          <div className="rounded-3xl border border-[#242722]/10 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C66B45]/10 text-[#C66B45]">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-[#123B2A]">
              Misi Kami
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#242722]/80 sm:text-base">
              <li>• Memperluas visibilitas pelaku UMKM dan kreator lokal secara digital.</li>
              <li>• Menghadirkan narasi budaya (“Cerita di Balik Karya”) pada setiap produk.</li>
              <li>• Mempermudah koneksi langsung antara pembeli dan pengrajin via WhatsApp.</li>
              <li>• Memetakan persebaran sentra ekonomi kreatif agar mudah ditemukan.</li>
            </ul>
          </div>
        </div>

        {/* 5 Nilai Inovasi */}
        <div className="mt-16">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C66B45]">
              Pilar Inovasi
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#123B2A]">
              Mengapa Kreasi Nusantara Berbeda?
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Globe2,
                title: 'Local Discovery',
                desc: 'Membantu masyarakat menemukan produk kreatif unggulan berdasarkan kecamatan dan wilayah di Sulawesi Selatan.',
              },
              {
                icon: Sparkles,
                title: 'Cultural Storytelling',
                desc: 'Setiap produk dilengkapi kisah proses pembuatan dan filosofi budaya agar pembeli memahami nilai sejati karya lokal.',
              },
              {
                icon: HeartHandshake,
                title: 'Local Economic Support',
                desc: 'Mendorong transaksi langsung ke pelaku usaha tanpa perantara berlebih, sehingga manfaat ekonomi dirasakan penuh oleh kreator.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#242722]/10 bg-white p-6"
              >
                <item.icon className="h-6 w-6 text-[#C66B45]" />
                <h3 className="mt-4 font-display text-xl font-bold text-[#123B2A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#242722]/75">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-xl bg-[#123B2A] px-7 py-3.5 text-sm font-semibold text-[#F7F4EC] transition hover:bg-[#1B523B]"
          >
            <span>Mulai Jelajahi Karya Lokal</span>
            <ArrowRight className="h-4 w-4 text-[#C9A96E]" />
          </Link>
        </div>
      </section>
    </div>
  );
}
