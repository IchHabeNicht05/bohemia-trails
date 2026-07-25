import Link from "next/link";
import Image from "next/image";
import { Map, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#133124] py-12">
      
      {/* Pozadí s fotografií a jemným efektem */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/tours/prettview4.webp"
          alt="Lost in nature"
          fill
          className="object-cover opacity-20 blur-xs"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#133124]/90 via-[#133124]/70 to-[#133124]" />
      </div>

      {/* Hlavní karta 404 */}
      <div className="relative z-10 max-w-xl w-full px-4 text-center">
        <div className="bg-white/10 backdrop-blur-xl border border-white/15 p-8 sm:p-12 md:p-16 rounded-3xl shadow-2xl text-white">
          
          {/* Ikona */}
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-[#00df89] rounded-2xl mb-6 text-[#133124] shadow-lg shadow-[#00df89]/20">
            <Map size={36} strokeWidth={2.5} />
          </div>

          <h1 className="text-6xl sm:text-7xl font-black text-white mb-2 tracking-tight">
            404
          </h1>
          
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#00df89] mb-4 tracking-tight">
            You’ve stepped off the path.
          </h2>
          
          <p className="text-emerald-100/80 text-sm sm:text-base mb-8 leading-relaxed max-w-md mx-auto font-medium">
            Even the best explorers get lost sometimes. Let’s get you back to the beautiful trails of Bohemia.
          </p>

          <div className="flex justify-center">
            <Link 
              href="/" 
              className="px-8 py-3.5 bg-[#00df89] hover:bg-[#00c77a] text-[#133124] font-extrabold rounded-xl text-xs uppercase tracking-widest transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
            >
              <ArrowLeft size={16} /> Back to Home
            </Link>
          </div>
        </div>
      </div>

      {/* Vodoznak v rohu */}
      <div className="absolute bottom-8 left-8 opacity-30 hidden md:block">
        <span className="text-xl font-black tracking-tight text-white">
          Bohemia<span className="text-[#00df89]">Path</span>
        </span>
      </div>
    </main>
  );
}