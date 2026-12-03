/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from 'next/link';
import Image from 'next/image';
import { Clock, Mountain, Map, ArrowRight, Car } from 'lucide-react';

export interface TourProps {
  id: number | string;
  title: string;
  transportTime?: string;
  transport_time?: string;
  duration?: string;
  difficulty?: string;
  distance?: string;
  category?: string;
  images?: { url: string; portrait?: boolean }[] | any;
}

export const TourCard = ({
  id,
  title,
  transportTime,
  transport_time,
  duration,
  difficulty,
  distance,
  category,
  images
}: TourProps) => {
  const mainImage =
    Array.isArray(images) && images.length > 0 && images[0]?.url
      ? images[0].url
      : "/Jizerky.jpg";

  const displayTransportTime = transportTime || transport_time;
  const isTimeRange = duration?.includes("-") || duration?.includes("–") || duration?.includes(":");

  return (
    <div className="group relative bg-white border border-[#1c1917]/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative h-60 overflow-hidden bg-stone-100">
        {category && (
          <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-md px-3.5 py-1 text-[11px] font-extrabold tracking-wider uppercase text-[#1b4332] rounded-full shadow-sm border border-[#1c1917]/5">
            {category}
          </div>
        )}
        
        <Image
          src={mainImage} 
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
      </div>

      <div className="p-6 flex flex-col grow">
        <h3 className="text-xl font-extrabold text-[#1c1917] mb-4 group-hover:text-[#1b4332] transition-colors leading-snug">
          <Link href={`/tour/${id}`} className="after:absolute after:inset-0">
            {title}
          </Link>
        </h3>
        
        <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs text-[#57534e] mb-6 font-medium">
          {duration && (
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-[#1b4332] shrink-0" /> 
              <span>
                <strong className="text-[#1c1917] font-bold">{duration}</strong>
                {!isTimeRange && " activity"}
              </span>
            </div>
          )}

          {displayTransportTime && (
            <div className="flex items-center gap-2">
              <Car size={16} className="text-[#1b4332] shrink-0" /> 
              <span><strong className="text-[#1c1917] font-bold">{displayTransportTime}</strong> transfer</span>
            </div>
          )}

          {difficulty && (
            <div className="flex items-center gap-2">
              <Mountain size={16} className="text-[#1b4332] shrink-0" /> 
              <span><strong className="text-[#1c1917] font-bold">{difficulty}</strong></span>
            </div>
          )}

          {distance && (
            <div className="flex items-center gap-2">
              <span><strong className="text-[#1c1917] font-bold">{distance}</strong> walk</span>
            </div>
          )}
        </div>

        <div className="mt-auto w-full py-3 bg-[#f7f4ed] text-[#1b4332] group-hover:bg-[#1b4332] group-hover:text-white font-bold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 text-xs uppercase tracking-wider border border-[#1c1917]/5">
          View Experience 
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
};