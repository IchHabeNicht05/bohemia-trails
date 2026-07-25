import Link from "next/link";
import { MapPin, Mail, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#133124] text-white py-16 mt-auto border-t border-white/10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* HORNÍ ČÁST: Brand, Popis & Navigace */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 mb-16">
          
          {/* BRAND & SLOGAN (5 sloupců) */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block group">
              <h3 className="text-2xl font-black tracking-tight text-white flex items-center gap-1.5">
                <span>Bohemia</span>
                <span className="text-[#00df89]">Path</span>
              </h3>
            </Link>
            <p className="text-emerald-100/70 text-sm leading-relaxed max-w-sm font-medium">
              Explore the hidden gems of Czechia with local experts. Tailor-made outdoor adventures and authentic cultural journeys beyond the crowds.
            </p>
            
            {/* Rychlé kontaktní údaje */}
            <div className="pt-2 flex flex-col gap-2.5 text-xs text-emerald-100/70 font-medium">
              <div className="flex items-center gap-2.5">
                <MapPin size={15} className="text-[#00df89] shrink-0" />
                <span>Czech Republic</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={15} className="text-[#00df89] shrink-0" />
                <a href="mailto:info@bohemiapath.com" className="hover:text-white transition-colors">
                  info@bohemiapath.com
                </a>
              </div>
            </div>
          </div>

          {/* MENU NAVIGACE (7 sloupců) */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            
            {/* Odkazy na stránky */}
            <div className="flex flex-col gap-3">
              <h4 className="text-white/40 font-extrabold text-[11px] uppercase tracking-widest">
                Navigation
              </h4>
              <Link href="/" className="text-sm text-emerald-100/80 hover:text-[#00df89] transition-colors font-medium">
                All Tours
              </Link>
              <Link href="/custom-tour" className="text-sm text-emerald-100/80 hover:text-[#00df89] transition-colors font-medium">
                Custom Tour
              </Link>
              <Link href="/about" className="text-sm text-emerald-100/80 hover:text-[#00df89] transition-colors font-medium">
                About Us
              </Link>
              <Link href="/faq" className="text-sm text-emerald-100/80 hover:text-[#00df89] transition-colors font-medium">
                FAQ
              </Link>
              <Link href="/contact" className="text-sm text-emerald-100/80 hover:text-[#00df89] transition-colors font-medium">
                Contact
              </Link>
            </div>
            
            {/* Právní odkazy */}
            <div className="flex flex-col gap-3">
              <h4 className="text-white/40 font-extrabold text-[11px] uppercase tracking-widest">
                Legal
              </h4>
              <Link href="/privacy-policy" className="text-sm text-emerald-100/80 hover:text-[#00df89] transition-colors font-medium">
                Privacy Policy
              </Link>
              <Link href="/terms-and-conditions" className="text-sm text-emerald-100/80 hover:text-[#00df89] transition-colors font-medium">
                Terms & Conditions
              </Link>
              <Link href="/cookie-policy" className="text-sm text-emerald-100/80 hover:text-[#00df89] transition-colors font-medium">
                Cookie Policy
              </Link>
            </div>

            {/* Bókun & Booking Info */}
            <div className="flex flex-col gap-3 col-span-2 sm:col-span-1">
              <h4 className="text-white/40 font-extrabold text-[11px] uppercase tracking-widest">
                Booking System
              </h4>
              <p className="text-xs text-emerald-100/60 leading-relaxed font-medium">
                Direct & secure reservation powered by Bókun.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-xl text-[11px] font-bold text-emerald-100/90 max-w-fit mt-1">
                <ShieldCheck size={14} className="text-[#00df89]" />
                <span>Instant Confirmation</span>
              </div>
            </div>

          </div>

        </div>

        {/* SPODNÍ BAR (COPYRIGHT) */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div className="text-emerald-100/50 text-xs font-medium">
            &copy; {new Date().getFullYear()} BohemiaPath. All rights reserved.
          </div>

          <div className="text-emerald-100/40 text-[11px] uppercase tracking-widest font-bold">
            Crafted for nature lovers
          </div>
        </div>

      </div>
    </footer>
  );
}