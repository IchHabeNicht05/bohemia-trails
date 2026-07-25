/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Mountain, Map, CalendarCheck, Car } from "lucide-react";
import { TOURS } from "@/lib/data";
import TourGallery from "@/components/TourGallery";
import TourInclusion from "@/components/TourInclusion";

export default async function TourDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const tourId = parseInt(resolvedParams.id, 10);
  const tour = TOURS.find((t) => t.id === tourId);

  if (!tour) return notFound();

  return (
    <main className="min-h-screen bg-[#f7f4ed] pt-28 pb-20 px-4 sm:px-6">
      
      {/* Skript Bókunu načítaný přes Next.js Script */}
      <Script 
        src="https://widgets.bokun.io/assets/javascripts/apps/build/BokunWidgetsLoader.js?bookingChannelUUID=89c09e62-e88c-4a6a-8c3b-f333070be597"
        strategy="afterInteractive"
      />

      <div className="max-w-5xl mx-auto">
        
        {/* TLAČÍTKO ZPĚT */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#1b4332] hover:text-[#122e22] font-bold mb-8 transition-colors group text-xs uppercase tracking-widest"
        >
          <ArrowLeft
            size={18}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to all tours
        </Link>

        {/* HLAVNÍ KARTA DETAILU */}
        <div className="bg-white rounded-[2rem] p-6 sm:p-10 md:p-12 shadow-sm border border-[#1c1917]/10">
          
          {/* KATEGORIE & NADPIS */}
          <div className="inline-block px-3.5 py-1 bg-[#1b4332]/5 border border-[#1b4332]/10 text-[#1b4332] text-xs font-extrabold tracking-widest uppercase rounded-full mb-4">
            {tour.category}
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1c1917] mb-8 tracking-tight leading-tight">
            {tour.title}
          </h1>

          {/* GALERIE */}
          <div className="mb-12">
            <TourGallery images={tour.images || [{ url: "/Jizerky.jpg", portrait: false }]} />
          </div>

          {/* RYCHLÉ PARAMETRY (STATS GRID) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-[#f7f4ed] p-4 rounded-2xl border border-[#1c1917]/5 flex items-center gap-3">
              <div className="p-2.5 bg-white rounded-xl text-[#1b4332] shadow-sm shrink-0">
                <Clock size={20} />
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#57534e] font-bold block leading-none mb-1">Duration</span>
                <span className="font-extrabold text-[#1c1917] text-sm leading-none">{tour.duration}</span>
              </div>
            </div>

            <div className="bg-[#f7f4ed] p-4 rounded-2xl border border-[#1c1917]/5 flex items-center gap-3">
              <div className="p-2.5 bg-white rounded-xl text-[#1b4332] shadow-sm shrink-0">
                <Car size={20} />
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#57534e] font-bold block leading-none mb-1">Transfer</span>
                <span className="font-extrabold text-[#1c1917] text-sm leading-none">{tour.transportTime || "1.5h + 1.5h"}</span>
              </div>
            </div>

            <div className="bg-[#f7f4ed] p-4 rounded-2xl border border-[#1c1917]/5 flex items-center gap-3">
              <div className="p-2.5 bg-white rounded-xl text-[#1b4332] shadow-sm shrink-0">
                <Mountain size={20} />
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#57534e] font-bold block leading-none mb-1">Difficulty</span>
                <span className="font-extrabold text-[#1c1917] text-sm leading-none">{tour.difficulty}</span>
              </div>
            </div>

            {tour.distance && (
              <div className="bg-[#f7f4ed] p-4 rounded-2xl border border-[#1c1917]/5 flex items-center gap-3">
                <div className="p-2.5 bg-white rounded-xl text-[#1b4332] shadow-sm shrink-0">
                  <Map size={20} />
                </div>
                <div>
                  <span className="text-[10px] uppercase text-[#57534e] font-bold block leading-none mb-1">Walk Distance</span>
                  <span className="font-extrabold text-[#1c1917] text-sm leading-none">{tour.distance}</span>
                </div>
              </div>
            )}
          </div>

          {/* POPIS A ZAHRNUTÉ SLUŽBY */}
          <div className="mb-14 max-w-none">
            <p className="leading-relaxed text-lg sm:text-xl font-medium text-[#1c1917]">
              {tour.description}
            </p>
            <div className="h-px bg-[#1c1917]/10 my-10" />
            <TourInclusion 
              included={tour.included || []} 
              notIncluded={tour.notIncluded || ""} 
            />
          </div>

          {/* BÓKUN REZERVAČNÍ ZÓNA */}
          <div className="mt-12 bg-[#133124] text-white p-6 sm:p-10 md:p-12 rounded-3xl border border-[#1c1917]/10 flex flex-col items-center justify-center text-center shadow-xl relative overflow-hidden">
            
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/20 mb-4">
              <CalendarCheck className="text-[#00df89]" size={32} />
            </div>

            <h3 className="font-extrabold text-2xl sm:text-3xl mb-2">
              Select Date & Book
            </h3>
            <p className="text-emerald-100/80 text-xs sm:text-sm max-w-md mb-8 font-medium">
              Instant confirmation & flexible booking options.
            </p>
            
            {/* PŮVODNÍ PRŮMYSLOVÝ BÓKUN WIDGET DIV */}
            <div className="w-full bg-white rounded-2xl p-2 sm:p-4 text-[#1c1917] shadow-inner">
              <div 
                className="bokunWidget w-full" 
                data-src={`https://widgets.bokun.io/online-sales/89c09e62-e88c-4a6a-8c3b-f333070be597/experience-calendar/${tour.bokunId}`}
              ></div>
              <noscript>
                <p className="py-4 text-center text-stone-600 font-bold">Please enable JavaScript in your browser to view availability & book.</p>
              </noscript>
            </div>

            <div className="mt-8 flex flex-col items-center gap-1.5">
              <span className="text-[10px] text-emerald-100/60 font-bold uppercase tracking-[0.2em]">
                Secure payments powered by
              </span>
              <span className="text-white/80 font-black text-xs tracking-widest uppercase">BÓKUN</span>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}