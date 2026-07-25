/* eslint-disable react/no-unescaped-entities */
"use client";

import { useState } from "react";
import { ArrowLeft, Plus, Minus, HelpCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { faqData } from "@/lib/faqData";

export default function FAQPage() {
  const router = useRouter();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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

        {/* LAYOUT VO TŘÍDĚ GRID: 5 SLOUPEČKŮ LEVÁ STRANA STICKY, 7 SLOUPEČKŮ OTÁZKY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEVÁ STRANA - NADPIS A CTA KARTA */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-8">
            <div>
              <div className="inline-block px-4 py-1.5 bg-[#1b4332]/10 border border-[#1b4332]/15 text-[#1b4332] text-xs font-extrabold tracking-widest uppercase rounded-full mb-4">
                Help & Information
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-[#1c1917] tracking-tight leading-none mb-6">
                Questions & <span className="text-[#1b4332]">Answers</span>
              </h1>
              <p className="text-[#57534e] text-lg leading-relaxed font-medium">
                Everything you need to know about our guided tours, preparation, pickup, and bookings.
              </p>
            </div>

            {/* CTA BOX DO KONTAKTU */}
            <div className="bg-[#133124] text-white p-8 rounded-[2rem] shadow-lg border border-white/10 relative overflow-hidden">
              <div className="flex items-center gap-3 mb-4 text-[#00df89]">
                <HelpCircle size={28} />
                <h3 className="text-xl font-extrabold text-white">Still have questions?</h3>
              </div>
              <p className="text-emerald-100/80 mb-6 text-sm font-medium leading-relaxed">
                Didn't find what you were looking for? Feel free to contact us directly anytime.
              </p>
              <button
                onClick={() => router.push("/contact")}
                className="w-full bg-[#00df89] hover:bg-[#00c77a] text-[#133124] font-extrabold py-4 px-6 rounded-xl transition-all uppercase tracking-widest text-xs shadow-md active:scale-95 cursor-pointer"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* PRAVÁ STRANA - ŠIROKÝ AKORDEON */}
          <div className="lg:col-span-7 space-y-4">
            {faqData.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-[#1c1917]/10 bg-white shadow-sm overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between p-6 sm:p-8 text-left transition-colors cursor-pointer"
                  >
                    <span
                      className={`font-extrabold text-lg sm:text-xl tracking-tight pr-4 transition-colors ${
                        isOpen ? "text-[#1b4332]" : "text-[#1c1917]"
                      }`}
                    >
                      {item.question}
                    </span>
                    <div
                      className={`shrink-0 p-2.5 rounded-xl transition-all ${
                        isOpen
                          ? "bg-[#1b4332] text-white rotate-90"
                          : "bg-[#f7f4ed] text-[#1b4332]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={20} strokeWidth={2.5} />
                      ) : (
                        <Plus size={20} strokeWidth={2.5} />
                      )}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="px-6 sm:px-8 pb-8 text-[#57534e] leading-relaxed text-base sm:text-lg border-t border-[#1c1917]/5 pt-5 font-medium">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </main>
  );
}