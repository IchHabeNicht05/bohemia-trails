/* eslint-disable react/no-unescaped-entities */
"use client";

import { ArrowLeft, Cookie } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CookiePolicy() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-[#f7f4ed] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* TLAČÍTKO ZPĚT */}
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-[#1b4332] hover:text-[#122e22] font-bold mb-10 transition-colors text-xs uppercase tracking-widest cursor-pointer group"
        >
          <ArrowLeft
            size={18}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back
        </button>

        {/* HLAVIČKA */}
        <div className="mb-12">
          <div className="inline-block px-4 py-1.5 bg-[#1b4332]/10 border border-[#1b4332]/15 text-[#1b4332] text-xs font-extrabold tracking-widest uppercase rounded-full mb-4">
            Digital Privacy
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1c1917] tracking-tight leading-none mb-4">
            Cookie <span className="text-[#1b4332]">Policy</span>
          </h1>
          <p className="text-[#57534e] text-base sm:text-lg font-medium max-w-2xl">
            Transparent information on how we use essential web technology to ensure a smooth website experience.
          </p>
        </div>

        {/* OBSAHOVÁ KARTA */}
        <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 md:p-16 shadow-sm border border-[#1c1917]/10 space-y-12">
          
          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#1c1917] tracking-tight">
              What Are Cookies?
            </h2>
            <p className="text-[#57534e] leading-relaxed text-base sm:text-lg font-medium">
              Cookies are small text files stored on your device when you visit a website. They help websites function securely and efficiently.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#1c1917] tracking-tight">
              How We Use Cookies
            </h2>
            <p className="text-[#57534e] leading-relaxed text-base sm:text-lg font-medium">
              BohemiaPath currently uses only <strong className="text-[#1b4332]">essential technical cookies</strong>. These are strictly necessary for the website to render correctly and to process security checks for contact form submissions.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#1c1917] tracking-tight">
              Third-Party Tracking
            </h2>
            <p className="text-[#57534e] leading-relaxed text-base sm:text-lg font-medium">
              We do not use advertising, retargeting, or invasive analytical tracking cookies. If we introduce optional analytical tools in the future, we will update this policy and request your explicit consent first.
            </p>
          </section>

          <section className="pt-8 border-t border-[#1c1917]/10 flex items-center gap-3 text-[#57534e] text-xs font-extrabold uppercase tracking-widest">
            <Cookie size={18} className="text-[#1b4332]" />
            <span>Last Updated: May 2026</span>
          </section>

        </div>

      </div>
    </main>
  );
}