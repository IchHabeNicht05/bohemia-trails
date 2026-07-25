/* eslint-disable react/no-unescaped-entities */
"use client";

import React, { useState } from "react";
import { Send, ArrowLeft, Sparkles, Compass, MapPin, Calendar } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CustomTourPage() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);

    const response = await fetch(
      `https://formspree.io/f/${process.env.NEXT_PUBLIC_CUSTOM_TOUR_FORMSPREE_ID}`,
      {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      }
    );

    if (response.ok) {
      setStatus("success");
    } else {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <main className="min-h-screen bg-[#f7f4ed] pt-28 pb-20 px-4 flex items-center justify-center">
        <div className="bg-white p-8 sm:p-12 rounded-[2.5rem] text-center shadow-sm border border-[#1c1917]/10 max-w-xl w-full">
          <div className="w-16 h-16 bg-[#1b4332]/10 rounded-full flex items-center justify-center mx-auto mb-6 text-[#1b4332]">
            <Sparkles size={36} />
          </div>
          <h2 className="text-3xl font-extrabold text-[#1c1917] mb-3 tracking-tight">
            Perfect!
          </h2>
          <p className="text-[#57534e] mb-8 font-medium text-base leading-relaxed">
            We've received your request. We'll design a tailor-made plan for you within 24 hours.
          </p>
          <button
            onClick={() => setStatus("idle")}
            className="bg-[#1b4332] hover:bg-[#122e22] text-white px-8 py-3.5 rounded-xl font-extrabold uppercase text-xs tracking-widest transition-all shadow-md active:scale-95 cursor-pointer"
          >
            Back to Form
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f4ed] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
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

        {/* DVOUSLOUPCOVÝ LAYOUT PRO CELOU ŠÍŘKU */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEVÝ SLOUPEC - JAK TO FUNGUJE (5 sloupců) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-block px-4 py-1.5 bg-[#1b4332]/10 border border-[#1b4332]/15 text-[#1b4332] text-xs font-extrabold tracking-widest uppercase rounded-full mb-4">
                Tailor-Made Adventures
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-[#1c1917] tracking-tight leading-none mb-6">
                Design Your <span className="text-[#1b4332]">Path.</span>
              </h1>
              <p className="text-[#57534e] text-lg leading-relaxed font-medium">
                Haven't found what you're looking for? Let's craft an itinerary designed specifically for your preferences, group size, and pace.
              </p>
            </div>

            {/* KROKY JAK TO FUNGUJE */}
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-2xl border border-[#1c1917]/10 flex items-start gap-4 shadow-sm">
                <div className="p-3 bg-[#f7f4ed] rounded-xl text-[#1b4332] shrink-0 font-black">
                  1
                </div>
                <div>
                  <h4 className="font-extrabold text-[#1c1917] text-base mb-1">Share Your Vision</h4>
                  <p className="text-xs text-[#57534e] font-semibold leading-relaxed">
                    Tell us what you love – mountain peaks, glassmaking heritage, local food, or easy nature walks.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#1c1917]/10 flex items-start gap-4 shadow-sm">
                <div className="p-3 bg-[#f7f4ed] rounded-xl text-[#1b4332] shrink-0 font-black">
                  2
                </div>
                <div>
                  <h4 className="font-extrabold text-[#1c1917] text-base mb-1">We Craft the Itinerary</h4>
                  <p className="text-xs text-[#57534e] font-semibold leading-relaxed">
                    We prepare a complete personalized route with transport, guide, and local stops included.
                  </p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#1c1917]/10 flex items-start gap-4 shadow-sm">
                <div className="p-3 bg-[#f7f4ed] rounded-xl text-[#1b4332] shrink-0 font-black">
                  3
                </div>
                <div>
                  <h4 className="font-extrabold text-[#1c1917] text-base mb-1">Enjoy the Experience</h4>
                  <p className="text-xs text-[#57534e] font-semibold leading-relaxed">
                    Once agreed, just show up and enjoy an unforgettable day in Bohemia.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* PRAVÝ SLOUPEC - SHÍROKÝ FORMULÁŘ (7 sloupců) */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-[2.5rem] shadow-sm border border-[#1c1917]/10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase font-extrabold text-[#1c1917] tracking-widest block">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. John Doe"
                    className="w-full p-4 rounded-2xl bg-[#f7f4ed] border border-[#1c1917]/10 focus:border-[#1b4332] focus:bg-white focus:ring-2 focus:ring-[#1b4332]/10 outline-none transition-all text-[#1c1917] font-semibold text-base placeholder:text-[#57534e]/40"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase font-extrabold text-[#1c1917] tracking-widest block">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="john@example.com"
                    className="w-full p-4 rounded-2xl bg-[#f7f4ed] border border-[#1c1917]/10 focus:border-[#1b4332] focus:bg-white focus:ring-2 focus:ring-[#1b4332]/10 outline-none transition-all text-[#1c1917] font-semibold text-base placeholder:text-[#57534e]/40"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-extrabold text-[#1c1917] tracking-widest block">
                  Preferred Date / Season
                </label>
                <input
                  type="text"
                  name="preferred_date"
                  placeholder="e.g. Late September 2026 or Winter Season"
                  className="w-full p-4 rounded-2xl bg-[#f7f4ed] border border-[#1c1917]/10 focus:border-[#1b4332] focus:bg-white focus:ring-2 focus:ring-[#1b4332]/10 outline-none transition-all text-[#1c1917] font-semibold text-base placeholder:text-[#57534e]/40"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-extrabold text-[#1c1917] tracking-widest block">
                  Your Dream Adventure
                </label>
                <textarea
                  name="message"
                  required
                  placeholder="Tell us about your ideal tour (group size, specific interests, fitness level, preferred pace...)"
                  rows={6}
                  className="w-full p-4 rounded-2xl bg-[#f7f4ed] border border-[#1c1917]/10 focus:border-[#1b4332] focus:bg-white focus:ring-2 focus:ring-[#1b4332]/10 outline-none transition-all text-[#1c1917] font-semibold text-base placeholder:text-[#57534e]/40 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-5 bg-[#1b4332] hover:bg-[#122e22] text-white font-extrabold rounded-2xl transition-all shadow-md hover:shadow-lg text-xs uppercase tracking-widest flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {status === "loading" ? (
                  "Processing..."
                ) : (
                  <>
                    Send Custom Request <Send size={18} />
                  </>
                )}
              </button>

              <p className="text-xs text-[#57534e] text-center mt-4 font-semibold uppercase tracking-widest">
                By sending, you agree to our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-[#1b4332] underline underline-offset-2 hover:text-[#122e22]"
                >
                  Privacy Policy
                </Link>
              </p>

              {status === "error" && (
                <p className="text-rose-600 font-bold text-center mt-2 text-sm">
                  Oops! Something went wrong. Please try again.
                </p>
              )}
            </form>
          </div>

        </div>

      </div>
    </main>
  );
}