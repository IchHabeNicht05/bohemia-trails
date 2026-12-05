/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from 'next/image';
import { Hero } from "@/components/Hero";
import { TourCard } from "@/components/TourCard";
import { Reveal } from "@/components/Reveal";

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
  return (
    <main className="min-h-screen bg-[#f7f4ed]">
      <section className="relative pt-32 pb-24 px-6 text-center flex flex-col justify-center min-h-screen overflow-hidden">
  <div className="absolute inset-0 z-0 overflow-hidden">
    <Image
      src="/images/tours/prettview4.webp"
      alt="Bohemian Paradise Landscape"
      fill
      priority
      sizes="100vw"
      className="object-cover animate-ken-burns"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-[#0f291e]/80 via-[#0f291e]/60 to-[#0f291e]/90" />

    {/* Plovoucí světelné koule */}
    <div className="animate-float absolute top-1/4 left-[10%] w-72 h-72 rounded-full bg-emerald-400/10 blur-3xl" />
    <div className="animate-float absolute bottom-1/4 right-[10%] w-96 h-96 rounded-full bg-[#00df89]/10 blur-3xl" style={{ animationDelay: "-6s" }} />
  </div>

  <div className="relative z-10 h-full">
    <Hero />
  </div>
</section>

<section id="tours-section" className="scroll-mt-20 pt-28 pb-20 px-6 min-h-screen">
  <div className="max-w-6xl mx-auto">
    <Reveal>
      <div className="mb-12 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#1c1917] mb-3 tracking-tight">
          Top Experiences in Bohemia
        </h2>
        <div className="h-1 w-20 bg-[#00df89] rounded-full mx-auto md:mx-0" />
      </div>
    </Reveal>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {tours.map((tour, i) => (
        <Reveal key={tour.id} delay={i * 120}>
          <TourCard {...tour} />
        </Reveal>
      ))}
    </div>
  </div>
</section>
    </main>
  );
}