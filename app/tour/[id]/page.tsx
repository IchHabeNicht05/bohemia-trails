/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowDown, Clock, Mountain, Map, CalendarCheck, Car, Play } from "lucide-react";
import { TOURS } from "@/lib/data";
import TourGallery from "@/components/TourGallery";
import TourInclusion from "@/components/TourInclusion";
import TourItinerary, { ItineraryStep } from "@/components/TourItinerary";

export default async function TourDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const tourId = parseInt(resolvedParams.id, 10);
  const tour = TOURS.find((t) => t.id === tourId) as typeof TOURS[number] & {
    videoUrl?: string;
    itinerary?: ItineraryStep[];
  };

  if (!tour) return notFound();

  const hasStats = tour.duration || tour.transportTime || tour.difficulty || tour.distance;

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
          href="/tour"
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
          
          {/* NADPIS */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1c1917] mb-8 tracking-tight leading-tight">
            {tour.title}
          </h1>

          {/* 1. VIDEO BANNER */}
          {tour.videoUrl && (
            <div className="mb-10 p-6 sm:p-10 bg-[#f7f4ed] rounded-[2.5rem] border border-[#1c1917]/5 flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-12 shadow-sm">
              
              {/* Textová část vlevo */}
              <div className="flex-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#1b4332]/10 border border-[#1b4332]/15 text-[#1b4332] text-xs font-extrabold tracking-widest uppercase rounded-full mb-4">
                  <Play size={12} className="fill-current" /> Video First
                </div>
                
                <h3 className="text-2xl sm:text-4xl font-extrabold text-[#1c1917] mb-3 tracking-tight">
                  Watch Experience
                </h3>
                <p className="text-[#57534e] text-base sm:text-lg leading-relaxed max-w-md mx-auto sm:mx-0 font-medium">
                  Get a quick feel for the atmosphere and details of this tour before browsing photos.
                </p>
              </div>

              {/* Video přehrávač vpravo */}
              <div className="shrink-0 w-full max-w-[280px] sm:max-w-[320px] md:max-w-[340px]">
                <div className="relative aspect-[9/16] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-stone-900">
                  <video
                    src={tour.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover rounded-[1.7rem]"
                  >
                    Váš prohlížeč nepodporuje přehrávání videa.
                  </video>
                </div>
              </div>

            </div>
          )}

          {/* 2. FOTOGALERIE */}
          <div className="mb-10">
            <TourGallery images={tour.images || [{ url: "/Jizerky.jpg", portrait: false }]} />
          </div>

          {/* RYCHLÉ PARAMETRY (FLEX PILLS) */}
          {hasStats && (
            <div className="flex flex-wrap gap-3 sm:gap-4 mb-12">
              {tour.duration && (
                <div className="bg-[#f7f4ed] px-5 py-3.5 rounded-2xl border border-[#1c1917]/5 flex items-center gap-3.5">
                  <div className="p-2.5 bg-white rounded-xl text-[#1b4332] shadow-sm shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-[#57534e] font-bold block leading-none mb-1">Schedule</span>
                    <span className="font-extrabold text-[#1c1917] text-sm sm:text-base leading-none">{tour.duration}</span>
                  </div>
                </div>
              )}

              {tour.transportTime && (
                <div className="bg-[#f7f4ed] px-5 py-3.5 rounded-2xl border border-[#1c1917]/5 flex items-center gap-3.5">
                  <div className="p-2.5 bg-white rounded-xl text-[#1b4332] shadow-sm shrink-0">
                    <Car size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-[#57534e] font-bold block leading-none mb-1">Transfer</span>
                    <span className="font-extrabold text-[#1c1917] text-sm sm:text-base leading-none">{tour.transportTime}</span>
                  </div>
                </div>
              )}

              {tour.difficulty && (
                <div className="bg-[#f7f4ed] px-5 py-3.5 rounded-2xl border border-[#1c1917]/5 flex items-center gap-3.5">
                  <div className="p-2.5 bg-white rounded-xl text-[#1b4332] shadow-sm shrink-0">
                    <Mountain size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-[#57534e] font-bold block leading-none mb-1">Difficulty</span>
                    <span className="font-extrabold text-[#1c1917] text-sm sm:text-base leading-none">{tour.difficulty}</span>
                  </div>
                </div>
              )}

              {tour.distance && (
                <div className="bg-[#f7f4ed] px-5 py-3.5 rounded-2xl border border-[#1c1917]/5 flex items-center gap-3.5">
                  <div className="p-2.5 bg-white rounded-xl text-[#1b4332] shadow-sm shrink-0">
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-[#57534e] font-bold block leading-none mb-1">Walk Distance</span>
                    <span className="font-extrabold text-[#1c1917] text-sm sm:text-base leading-none">{tour.distance}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* POPIS, ZAHRNUTÉ SLUŽBY A ITINERÁŘ */}
          <div className="mb-14 max-w-none">
            <div className="space-y-6 text-lg sm:text-xl text-[#1c1917]">
              {tour.description.split("\n\n").map((block, index) => {
                const lines = block.split("\n");
                if (lines.length > 1) {
                  return (
                    <div key={index} className="space-y-1.5">
                      <h3 className="font-extrabold text-xl sm:text-2xl text-[#1b4332]">
                        {lines[0]}
                      </h3>
                      <p className="leading-relaxed font-medium text-[#1c1917]/90">
                        {lines.slice(1).join(" ")}
                      </p>
                    </div>
                  );
                }
                return (
                  <p key={index} className="leading-relaxed font-medium">
                    {block}
                  </p>
                );
              })}
            </div>
            <div className="h-px bg-[#1c1917]/10 my-10" />
            <TourInclusion 
              included={tour.included || []} 
              notIncluded={tour.notIncluded || ""} 
            />

            {tour.itinerary && tour.itinerary.length > 0 && (
              <div className="mt-8">
                <TourItinerary steps={tour.itinerary} />
              </div>
            )}
          </div>

          {/* BÓKUN REZERVAČNÍ ZÓNA */}
          <div className="mt-12 bg-[#133124] text-white p-6 sm:p-10 md:p-12 rounded-3xl border border-[#1c1917]/10 flex flex-col items-center justify-center text-center shadow-xl relative overflow-hidden">
            
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/20 mb-4">
              <CalendarCheck className="text-[#00df89]" size={32} />
            </div>

            <h3 className="font-extrabold text-2xl sm:text-3xl mb-2">
              Select Date & Book
            </h3>
            <p className="text-emerald-100/80 text-xs sm:text-sm max-w-md mb-6 font-medium">
              Instant confirmation & flexible booking options.
            </p>

            {/* VYLEPŠENÁ VARIANTA C: PRÉMIOVÝ KONVERZNÍ PRUH */}
            <div className="w-full max-w-2xl mb-7 bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-2xl p-3 sm:px-5 sm:py-3.5 flex items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center gap-3.5 text-left">
                <span className="px-3 py-1.5 rounded-xl bg-amber-300 text-[#133124] text-xs font-black uppercase tracking-wider shrink-0 shadow-[0_0_20px_rgba(252,211,77,0.25)]">
                  Save 20%+
                </span>
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 leading-snug">
                  <span className="text-white font-extrabold text-sm sm:text-base">
                    Book directly here
                  </span>
                  <span className="hidden sm:inline text-white/30">•</span>
                  <span className="text-emerald-100/80 font-medium text-xs sm:text-sm">
                    Best price, no third-party fees
                  </span>
                </div>
              </div>
              
              <div className="w-8 h-8 rounded-full bg-[#00df89]/15 border border-[#00df89]/30 flex items-center justify-center text-[#00df89] shrink-0">
                <ArrowDown size={16} strokeWidth={2.5} />
              </div>
            </div>
            
            {/* BÓKUN WIDGET DIV */}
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