import { Check, Car, User, Droplets, Utensils, Ticket, Waves, Bike, Brush, Info, ShieldAlert } from "lucide-react";

interface InclusionProps {
  included: string[];
  notIncluded: string | string[]; // Povolujeme string i pole řetězců
}

export default function TourInclusion({ included, notIncluded }: InclusionProps) {
  const getIcon = (item: string) => {
    const text = item.toLowerCase();
    if (text.includes("transport")) return <Car size={20} />;
    if (text.includes("guide")) return <User size={20} />;
    if (text.includes("water")) return <Droplets size={20} />;
    if (text.includes("ticket") || text.includes("audioguide")) return <Ticket size={20} />;
    if (text.includes("workshop") || text.includes("jewelry")) return <Brush size={20} />;
    if (text.includes("raft")) return <Waves size={20} />;
    if (text.includes("scooter")) return <Bike size={20} />;
    return <Check size={20} />;
  };

  // Bezpečná převod na text pro vyhledávání
  const notIncludedText = Array.isArray(notIncluded)
    ? notIncluded.join(" ")
    : (notIncluded || "");

  const isLunchFocused =
    notIncludedText.toLowerCase().includes("lunch") ||
    notIncludedText.toLowerCase().includes("food");
  
  const notIncludedTitle = isLunchFocused ? "Lunch & Food" : "Exclusions";
  const notIncludedIcon = isLunchFocused ? (
    <Utensils size={22} className="text-[#1b4332]" />
  ) : (
    <ShieldAlert size={22} className="text-[#57534e]" />
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-[#1c1917]/10 rounded-3xl overflow-hidden bg-white shadow-sm my-8">
      
      {/* LEVÁ STRANA: INCLUDED */}
      <div className="p-6 sm:p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-[#1c1917]/10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-xl bg-[#1b4332] flex items-center justify-center text-white shrink-0 shadow-sm">
            <Check size={18} strokeWidth={3} />
          </div>
          <h3 className="text-lg font-black text-[#1c1917] uppercase tracking-wider">
            What is included
          </h3>
        </div>
        
        <ul className="space-y-4">
          {included.map((item, index) => (
            <li key={index} className="flex items-center gap-3.5 group">
              <div className="p-1.5 rounded-lg bg-[#1b4332]/5 text-[#1b4332] group-hover:bg-[#1b4332] group-hover:text-white transition-colors duration-200 shrink-0">
                {getIcon(item)}
              </div>
              <span className="text-[#1c1917] font-semibold text-base sm:text-lg">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* PRAVÁ STRANA: NOT INCLUDED */}
      <div className="p-6 sm:p-8 md:p-10 bg-[#f7f4ed]">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-xl bg-[#1c1917]/10 flex items-center justify-center text-[#57534e] shrink-0">
            <Info size={18} strokeWidth={3} />
          </div>
          <h3 className="text-lg font-black text-[#57534e] uppercase tracking-wider">
            Not included
          </h3>
        </div>

        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#1c1917]/10 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#f7f4ed] flex items-center justify-center shrink-0 border border-[#1c1917]/5">
              {notIncludedIcon}
            </div>
            <div>
              <p className="text-[#1b4332] font-extrabold uppercase text-xs tracking-widest mb-1">
                {notIncludedTitle}
              </p>
              
              {/* Vykreslení textu nebo pole řádků */}
              {Array.isArray(notIncluded) ? (
                <ul className="space-y-1.5 text-[#57534e] font-medium text-sm sm:text-base">
                  {notIncluded.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-[#57534e] leading-relaxed font-medium text-sm sm:text-base">
                  {notIncluded}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}