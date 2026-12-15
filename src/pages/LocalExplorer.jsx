import { Award, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function LocalExplorer() {
  const {
    userPoints,
    userAchievements,
    recentViews,
    favorites,
    followedCreators,
  } = useApp();

  const level =
    userPoints >= 150
      ? 'Local Champion'
      : userPoints >= 80
      ? 'Culture Ambassador'
      : userPoints >= 30
      ? 'Creative Explorer'
      : 'Pendatang Baru';

  const badges = [
    {
      id: 'b1',
      name: 'Local Explorer',
      desc: 'Menjelajahi minimal 5 produk lokal',
      unlocked: recentViews.length >= 5,
      progress: `${Math.min(recentViews.length, 5)}/5`,
    },
    {
      id: 'b2',
      name: 'Culture Seeker',
      desc: 'Membaca cerita budaya Nusantara',
      unlocked: userAchievements.some((a) => a.id.startsWith('story-')),
      progress: userAchievements.some((a) => a.id.startsWith('story-')) ? '1/1' : '0/1',
    },
    {
      id: 'b3',
      name: 'Creative Supporter',
      desc: 'Mengikuti minimal 3 kreator lokal',
      unlocked: followedCreators.length >= 3,
      progress: `${Math.min(followedCreators.length, 3)}/3`,
    },
    {
      id: 'b4',
      name: 'Product Enthusiast',
      desc: 'Menyimpan minimal 5 produk favorit',
      unlocked: favorites.length >= 5,
      progress: `${Math.min(favorites.length, 5)}/5`,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-10 animate-fade-in">
      <div className="rounded-3xl bg-[#123B2A] p-8 text-[#F7F4EC] sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#C9A96E]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Local Explorer Challenge</span>
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              Level: {level}
            </h1>
            <p className="mt-1 text-sm text-[#F7F4EC]/75">
              Kumpulkan poin dengan menjelajahi produk, membaca cerita budaya,
              dan mendukung kreator lokal.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 px-6 py-4 text-center backdrop-blur-xs">
            <p className="text-xs uppercase tracking-wider text-[#C9A96E]">
              Total Poin
            </p>
            <p className="font-display text-4xl font-bold text-white">
              {userPoints}
            </p>
          </div>
        </div>
      </div>

      {/* Badges */}
      <section>
        <h2 className="font-display text-2xl font-bold text-[#123B2A]">
          Lencana Pencapaian
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`flex items-start gap-4 rounded-2xl border p-5 ${
                b.unlocked
                  ? 'border-[#C9A96E] bg-white shadow-xs'
                  : 'border-[#242722]/10 bg-white/60 opacity-75'
              }`}
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  b.unlocked
                    ? 'bg-[#123B2A] text-[#C9A96E]'
                    : 'bg-[#EDE7D9] text-[#242722]/45'
                }`}
              >
                {b.unlocked ? (
                  <Award className="h-5 w-5" />
                ) : (
                  <Lock className="h-5 w-5" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-[#123B2A]">
                    {b.name}
                  </h3>
                  <span className="text-xs font-bold text-[#C66B45]">
                    {b.progress}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#242722]/70">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Activity History */}
      <section className="rounded-2xl border border-[#242722]/10 bg-white p-6">
        <h2 className="font-display text-xl font-bold text-[#123B2A]">
          Riwayat Poin Terbaru
        </h2>
        {userAchievements.length === 0 ? (
          <p className="mt-3 text-sm text-[#242722]/65">
            Belum ada poin tercatat. Mulai jelajahi produk atau baca cerita budaya!
          </p>
        ) : (
          <div className="mt-4 space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {userAchievements.map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between rounded-xl bg-[#F7F4EC]/70 px-4 py-2.5 text-sm"
              >
                <span className="flex items-center gap-2 text-[#242722]">
                  <CheckCircle2 className="h-4 w-4 text-[#123B2A]" />
                  {a.label}
                </span>
                <span className="font-bold text-[#C66B45]">+{a.points} poin</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
