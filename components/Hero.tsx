import Link from "next/link";

export const Hero = () => {
  return (
    <div className="text-center max-w-4xl mx-auto px-4">
      <h1
        className="animate-fade-up text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 tracking-tight leading-[1.05] drop-shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
        style={{ animationDelay: "0.3s" }}
      >
        Bohemia<span className="text-shimmer">Path</span>
      </h1>

      <p
        className="animate-fade-up text-base sm:text-lg md:text-xl text-emerald-50/90 max-w-xl mx-auto font-medium leading-relaxed mb-10"
        style={{ animationDelay: "0.5s" }}
      >
        Explore the hidden gems of Czechia
      </p>

      <div
        className="animate-fade-up flex flex-col sm:flex-row items-center justify-center gap-4"
        style={{ animationDelay: "0.7s" }}
      >
        <a
          href="#tours-section"
          className="px-8 py-3.5 bg-[#00df89] hover:bg-[#00c478] text-[#133124] font-bold rounded-full uppercase text-xs tracking-widest transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(0,223,137,0.5)]"
        >
          Browse Experiences
        </a>
        <Link
          href="/custom-tour"
          className="px-8 py-3.5 border border-white/30 bg-white/5 backdrop-blur-md text-white font-bold rounded-full uppercase text-xs tracking-widest transition-all hover:bg-white/15 hover:scale-105"
        >
          Custom Tour
        </Link>
      </div>
    </div>
  );
};