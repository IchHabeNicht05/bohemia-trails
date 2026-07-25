/* eslint-disable react/no-unescaped-entities */
"use client";

import Image from "next/image";
import { ArrowLeft, Mountain, Map } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AboutPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-[#f7f4ed] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* TLAČÍTKO ZPĚT */}
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-[#1b4332] hover:text-[#122e22] font-bold mb-8 transition-colors text-xs uppercase tracking-widest cursor-pointer group"
        >
          <ArrowLeft
            size={18}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back
        </button>

        {/* HLAVNÍ NADPIS - UPRAVENÁ PŘÍJEMNĚJŠÍ VELIKOST */}
        <div className="mb-10">
          <div className="inline-block px-4 py-1.5 bg-[#1b4332]/10 border border-[#1b4332]/15 text-[#1b4332] text-xs font-extrabold tracking-widest uppercase rounded-full mb-3">
            Local Guide & Founder
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1c1917] tracking-tight leading-none">
            About <span className="text-[#1b4332]">Me</span>
          </h1>
        </div>

        {/* HLAVNÍ KARTA */}
        <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 md:p-16 shadow-sm border border-[#1c1917]/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* VELKÁ FOTOGRAFIE (5 sloupců) */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[3/4] sm:aspect-[4/5] lg:aspect-[3/4] rounded-[2rem] overflow-hidden shadow-xl border border-[#1c1917]/10 bg-[#f7f4ed]">
                <Image
                  src="/aboutme.webp"
                  alt="Vojta - Your Local Guide"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* TEXTOVÝ OBSAH (7 sloupců) */}
            <div className="lg:col-span-7 space-y-8">
              
              <div className="space-y-6">
                <p className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1c1917] leading-tight tracking-tight">
                  My name is <span className="text-[#1b4332]">Vojta</span>. I was born in the Jizera Mountains, and after seven years in Prague, I returned back home.
                </p>
                
                <p className="text-[#57534e] text-lg sm:text-xl leading-relaxed font-medium">
                  The surrounding mountains have always fascinated me, and I would love to show them to you — not just the famous places, but also the hidden corners, forgotten stories, and the unique atmosphere that make this region so special.
                </p>

                <p className="text-[#57534e] text-lg sm:text-xl leading-relaxed font-medium">
                  Together, we’ll explore beautiful landscapes, mountain trails, local history, and places most tourists never get to see.
                </p>
              </div>

              {/* HIGHLIGHTS GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-[#1c1917]/10">
                <div className="bg-[#f7f4ed] p-5 rounded-2xl border border-[#1c1917]/5 flex items-center gap-4">
                  <div className="p-3 bg-white rounded-xl text-[#1b4332] shadow-sm shrink-0">
                    <Mountain size={24} />
                  </div>
                  <div>
                    <p className="text-[#1c1917] font-extrabold uppercase text-xs tracking-widest mb-0.5">
                      Expertise
                    </p>
                    <p className="text-[#57534e] text-sm font-semibold">
                      Local Peaks & Secret Trails
                    </p>
                  </div>
                </div>

                <div className="bg-[#f7f4ed] p-5 rounded-2xl border border-[#1c1917]/5 flex items-center gap-4">
                  <div className="p-3 bg-white rounded-xl text-[#1b4332] shadow-sm shrink-0">
                    <Map size={24} />
                  </div>
                  <div>
                    <p className="text-[#1c1917] font-extrabold uppercase text-xs tracking-widest mb-0.5">
                      Focus
                    </p>
                    <p className="text-[#57534e] text-sm font-semibold">
                      Forgotten History & Lore
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </main>
  );
}