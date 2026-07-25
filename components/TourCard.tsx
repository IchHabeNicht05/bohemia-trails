import Link from 'next/link';
import Image from 'next/image';
import { Clock, Mountain, Map, ArrowRight, Car } from 'lucide-react';

interface TourProps {
  id: number | string;
  title: string;
  transportTime?: string;
  duration: string;
  difficulty: string;
  distance?: string;
  category?: string;
  images: { url: string; portrait: boolean }[];
}

export const TourCard = ({ id, title, transportTime, duration, difficulty, distance, category, images }: TourProps) => {
  const mainImage = (images && images.length > 0 && images[0].url) 
    ? images[0].url 
    : "/Jizerky.jpg";

  return (
    <div className="group relative bg-white border border-[#1c1917]/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      
      {/* 1. HORNÍ ČÁST: FOTKA */}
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
        
        {/* Jemný gradient na spodku fotky */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
      </div>

      {/* 2. SPODNÍ ČÁST: TEXTY A PARAMETRY */}
      <div className="p-6 flex flex-col grow">
        
        {/* Nadpis s odkazem roztaženým přes celou kartu */}
        <h3 className="text-xl font-extrabold text-[#1c1917] mb-4 group-hover:text-[#1b4332] transition-colors leading-snug">
          <Link href={`/tour/${id}`} className="after:absolute after:inset-0">
            {title}
          </Link>
        </h3>
        
        {/* Parametry výletu */}
        <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs text-[#57534e] mb-6 font-medium">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-[#1b4332] shrink-0" /> 
            <span><strong className="text-[#1c1917] font-bold">{duration}</strong> activity</span>
          </div>

          <div className="flex items-center gap-2">
            <Car size={16} className="text-[#1b4332] shrink-0" /> 
            <span><strong className="text-[#1c1917] font-bold">{transportTime || "1.5h + 1.5h"}</strong> transfer</span>
          </div>

          <div className="flex items-center gap-2">
            <Mountain size={16} className="text-[#1b4332] shrink-0" /> 
            <span><strong className="text-[#1c1917] font-bold">{difficulty}</strong></span>
          </div>

          {distance && (
            <div className="flex items-center gap-2">
              <Map size={16} className="text-[#1b4332] shrink-0" /> 
              <span><strong className="text-[#1c1917] font-bold">{distance}</strong> walk</span>
            </div>
          )}
        </div>

        {/* Vizuální tlačítko (akce) */}
        <div className="mt-auto w-full py-3 bg-[#f7f4ed] text-[#1b4332] group-hover:bg-[#1b4332] group-hover:text-white font-bold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 text-xs uppercase tracking-wider border border-[#1c1917]/5">
          View Experience 
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </div>

      </div>
    </div>
  );
};