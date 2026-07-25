"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Kontrolu souhlasu v localStorage spouštíme až na klientovi
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookie-consent", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-6 md:bottom-6 md:max-w-sm">
      <div className="bg-[#133124] border border-white/15 p-6 rounded-3xl shadow-2xl text-white backdrop-blur-md">
        
        {/* Hlavička s ikonou */}
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-white/10 rounded-xl text-[#00df89] shrink-0">
            <Cookie size={20} />
          </div>
          <h4 className="font-extrabold text-sm tracking-tight text-white">
            We value your privacy
          </h4>
        </div>

        {/* Text */}
        <p className="text-emerald-100/80 text-xs mb-5 leading-relaxed font-medium">
          We use cookies to ensure you get the best experience on our website. Read our{" "}
          <Link
            href="/cookie-policy"
            className="text-[#00df89] underline underline-offset-4 hover:text-white transition-colors font-semibold"
          >
            Cookie Policy
          </Link>
          .
        </p>

        {/* Tlačítko pro přijetí */}
        <button
          onClick={acceptCookies}
          className="w-full bg-[#00df89] hover:bg-[#00c77a] text-[#133124] font-extrabold py-3 px-4 rounded-xl transition-all uppercase text-[11px] tracking-widest shadow-md hover:shadow-lg active:scale-[0.98]"
        >
          Got it!
        </button>
      </div>
    </div>
  );
}