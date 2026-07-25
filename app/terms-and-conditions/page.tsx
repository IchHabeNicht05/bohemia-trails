/* eslint-disable react/no-unescaped-entities */
"use client";

import { ArrowLeft, Check, X } from "lucide-react";
import { useRouter } from "next/navigation";

export default function TermsConditions() {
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
            Legal & Policies
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1c1917] tracking-tight leading-none mb-4">
            Terms & <span className="text-[#1b4332]">Conditions</span>
          </h1>
          <p className="text-[#57534e] text-base sm:text-lg font-medium max-w-2xl">
            The clear and simple rules for our shared adventures in the Jizera Mountains and Bohemian Paradise.
          </p>
        </div>

        {/* OBSAHOVÁ KARTA */}
        <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 md:p-16 shadow-sm border border-[#1c1917]/10 space-y-12">
          
          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#1c1917] tracking-tight">
              1. Services
            </h2>
            <p className="text-[#57534e] leading-relaxed text-base sm:text-lg font-medium">
              BohemiaPath provides professional guided tours and custom travel experiences in the Jizera Mountains and surrounding regions. By booking a tour with us, you agree to these terms and conditions.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl font-extrabold text-[#1c1917] tracking-tight">
              2. Cancellation Policy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-4 p-6 bg-[#1b4332]/5 rounded-2xl border border-[#1b4332]/15">
                <div className="p-2 bg-[#1b4332] text-white rounded-xl shrink-0">
                  <Check size={20} strokeWidth={2.5} />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#1c1917] text-base mb-1">Full Refund</h4>
                  <p className="text-[#57534e] text-sm font-medium leading-relaxed">
                    Cancellations made at least <strong>48 hours</strong> before the scheduled tour start time.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-[#f7f4ed] rounded-2xl border border-[#1c1917]/10">
                <div className="p-2 bg-[#57534e]/10 text-[#57534e] rounded-xl shrink-0">
                  <X size={20} strokeWidth={2.5} />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#1c1917] text-base mb-1">No Refund</h4>
                  <p className="text-[#57534e] text-sm font-medium leading-relaxed">
                    Cancellations made less than <strong>48 hours</strong> before the tour or in case of a no-show.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#1c1917] tracking-tight">
              3. Liability & Safety
            </h2>
            <p className="text-[#57534e] leading-relaxed text-base sm:text-lg font-medium">
              Participants are responsible for their own health, appropriate outdoor clothing, and travel insurance. BohemiaPath is not liable for personal injuries or loss of personal property during tours. We reserve the right to alter itineraries or cancel tours due to extreme weather conditions for your safety.
            </p>
          </section>

        </div>

      </div>
    </main>
  );
}