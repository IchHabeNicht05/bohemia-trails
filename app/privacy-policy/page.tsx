/* eslint-disable react/no-unescaped-entities */
"use client";

import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";

export default function PrivacyPolicy() {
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
            Data Protection
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1c1917] tracking-tight leading-none mb-4">
            Privacy <span className="text-[#1b4332]">Policy</span>
          </h1>
          <p className="text-[#57534e] text-base sm:text-lg font-medium max-w-2xl">
            Your trust is our priority. Here is how we handle your personal data with care and respect.
          </p>
        </div>

        {/* OBSAHOVÁ KARTA */}
        <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 md:p-16 shadow-sm border border-[#1c1917]/10 space-y-12">
          
          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#1c1917] tracking-tight">
              1. Data Controller
            </h2>
            <p className="text-[#57534e] leading-relaxed text-base sm:text-lg font-medium">
              The data controller responsible for your personal information is <strong className="text-[#1c1917]">BohemiaPath</strong>. We process your data strictly in accordance with European GDPR regulations.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#1c1917] tracking-tight">
              2. Information We Collect
            </h2>
            <p className="text-[#57534e] leading-relaxed text-base sm:text-lg font-medium">
              We collect information you voluntarily provide via our contact and custom tour request forms, such as your <strong className="text-[#1b4332]">name, email address</strong>, preferred tour dates, group details, and travel preferences.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#1c1917] tracking-tight">
              3. Processing & Third Parties
            </h2>
            <p className="text-[#57534e] leading-relaxed text-base sm:text-lg font-medium">
              Your information is used solely to plan and communicate details regarding your requested tours. We use <strong className="text-[#1c1917]">Formspree</strong> as a secure service to process contact form submissions. We never sell or lease your personal data to third parties.
            </p>
          </section>

          <section className="pt-8 border-t border-[#1c1917]/10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="p-3 bg-[#1b4332]/10 text-[#1b4332] rounded-2xl shrink-0">
              <ShieldCheck size={28} />
            </div>
            <div>
              <h4 className="font-extrabold text-[#1c1917] text-base mb-1">Your Rights</h4>
              <p className="text-[#57534e] text-sm font-semibold leading-relaxed">
                You can request access, corrections, or complete deletion of your personal data at any time by contacting us directly.
              </p>
            </div>
          </section>

        </div>

      </div>
    </main>
  );
}