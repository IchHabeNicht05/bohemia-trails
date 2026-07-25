export const Hero = () => {
  return (
    <div className="text-center max-w-4xl mx-auto px-4">
      {/*<div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 text-emerald-300 text-xs font-bold uppercase tracking-[0.2em] rounded-full mb-6">
        <span className="w-2 h-2 rounded-full bg-[#00df89] animate-pulse" />
        Discover Czechia with a Local
      </div>*/}
      
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-[1.05]">
        Bohemia<span className="text-emerald-400">Path</span>
      </h1>
      
      <p className="text-base sm:text-lg text-emerald-50/90 max-w-xl mx-auto font-medium leading-relaxed mb-8">
        Explore the hidden gems of Czechia
      </p>
    </div>
  );
};