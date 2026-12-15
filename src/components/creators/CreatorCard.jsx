import { Link } from 'react-router-dom';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import { handleImageError } from '../../utils/formatters';
import Tilt3DCard from '../common/Tilt3DCard';

export default function CreatorCard({ creator }) {
  return (
    <Tilt3DCard maxTilt={5} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#242722]/10 bg-white shadow-xs transition-shadow duration-300 hover:shadow-2xl">
      {/* Cover */}
      <div className="relative h-36 overflow-hidden bg-[#123B2A]">
        <img
          src={creator.coverImage}
          alt={creator.name}
          loading="lazy"
          onError={handleImageError}
          className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 rounded-full bg-[#F7F4EC]/95 px-3 py-1 text-[11px] font-semibold text-[#123B2A]">
          {creator.category}
        </span>
      </div>

      {/* Body */}
      <div className="relative flex flex-1 flex-col px-5 pb-5 pt-10">
        {/* Avatar */}
        <div className="absolute -top-8 left-5 h-16 w-16 overflow-hidden rounded-xl border-4 border-white bg-[#EDE7D9] shadow-md">
          <img
            src={creator.avatar}
            alt={creator.owner}
            loading="lazy"
            onError={handleImageError}
            className="h-full w-full object-cover"
          />
        </div>

        <h3 className="font-display text-lg font-bold text-[#242722] group-hover:text-[#123B2A]">
          {creator.name}
        </h3>
        <p className="text-xs font-medium text-[#C66B45]">Oleh {creator.owner}</p>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#242722]/75">
          {creator.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#242722]/65">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-[#C66B45]" />
            {creator.location}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-[#C9A96E]" />
            Sejak {creator.established}
          </span>
        </div>

        <div className="mt-5 border-t border-[#242722]/10 pt-4">
          <Link
            to={`/creator/${creator.id}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F7F4EC] px-4 py-2.5 text-xs font-semibold text-[#123B2A] transition hover:bg-[#123B2A] hover:text-[#F7F4EC]"
          >
            <span>Lihat Profil Usaha</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
      </article>
    </Tilt3DCard>
  );
}
