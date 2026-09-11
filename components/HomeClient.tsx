/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Hero } from "@/components/Hero";
import { TourCard } from "@/components/TourCard";

const CATEGORIES = ["All Tours", "Rock Cities", "Nature", "Culture"];

interface Tour {
  id: number | string;
  title: string;
  category: string;
  difficulty: string;
  duration: string;
  distance?: string;
  transportTime?: string;
  transport_time?: string;
  images?: any;
  description?: string;
  included?: any;
  notIncluded?: string;
  not_included?: string;
  bokunId?: number;
  bokun_id?: number;
}

export default function HomeClient({ tours }: { tours: Tour[] }) {
  const [activeCategory, setActiveCategory] = useState("All Tours");

  const filteredTours = tours.filter(tour => {
    if (activeCategory === "All Tours") return true;
    return tour.category === activeCategory;
  });

  const scrollToResults = () => {
    document.getElementById('tours-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-[#f7f4ed]">
      <section className="relative pt-32 pb-36 px-6 text-center flex flex-col justify-center min-h-[85vh]">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/images/tours/prettview4.webp" 
            alt="Bohemian Paradise Landscape"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f291e]/80 via-[#0f291e]/60 to-[#0f291e]/90" />
        </div>

        <div className="relative z-10">
          <Hero />
        </div>
        
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-full max-w-3xl px-4 md:px-6 z-20">
          <div className="bg-white/95 backdrop-blur-xl shadow-2xl border border-[#1c1917]/10 flex flex-col p-3 gap-3 rounded-[2rem] md:flex-row md:items-center md:justify-between md:p-2 md:rounded-full">
            <div className="flex gap-1 overflow-x-auto no-scrollbar pb-1 md:pb-0 md:ml-2">
              {CATEGORIES.map((category) => (
                <button 
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
                    activeCategory === category 
                      ? "bg-[#1b4332] text-white shadow-sm" 
                      : "text-[#57534e] hover:text-[#1c1917] hover:bg-[#1c1917]/5"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <button 
              onClick={scrollToResults}
              className="w-full md:w-auto px-8 py-3.5 bg-[#00df89] hover:bg-[#00c478] text-[#133124] font-extrabold rounded-full text-xs uppercase tracking-widest transition-all shadow-md active:scale-95 shrink-0"
            >
              Find My Path
            </button>
          </div>
        </div>
      </section>

      <section id="tours-section" className="pt-28 pb-20 px-6 min-h-screen">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1c1917] mb-3 tracking-tight">
              Top Experiences in Bohemia
            </h2>
            <p className="text-[#57534e] text-base md:text-lg max-w-2xl">
              Hand-picked trails combining sandstone rocks, deep pine forests, and local history.
            </p>
          </div>

          {filteredTours.length === 0 ? (
            <div className="text-center py-20 text-[#57534e]">
              <p className="text-xl font-medium">No tours found in this category.</p>
              <button 
                onClick={() => setActiveCategory("All Tours")} 
                className="mt-4 text-[#1b4332] font-bold underline hover:text-[#122e22]"
              >
                Clear filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTours.map((tour) => (
                <TourCard 
                  key={tour.id} 
                  {...tour}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}