import { useMemo } from "react";
import { Check, Car, User, Droplets, Ticket, Waves, Bike, Brush, Info, X, Utensils } from "lucide-react";

interface InclusionProps {
  included: string[];
  notIncluded?: string | string[]; // Otazník zajistí, že údaj není povinný
}

export default function TourInclusion({ included, notIncluded }: InclusionProps) {
  // Bezpečný převod na seznam výjimek
  const notIncludedList: string[] = useMemo(() => {
    if (Array.isArray(notIncluded)) {
      return notIncluded.filter(Boolean);
    }
    if (!notIncluded || !notIncluded.trim()) return [];

    return notIncluded
      .split(/(?<=[a-zA-Z0-9\)])\.\s+(?=[A-Z])/)
      .map((item) => item.trim())
      .filter(Boolean);
  }, [notIncluded]);

  const hasNotIncluded = notIncludedList.length > 0;

  const getIncludedIcon = (item: string) => {
    const text = item.toLowerCase();
    if (text.includes("transport")) return <Car size={18} />;
    if (text.includes("guide")) return <User size={18} />;
    if (text.includes("water")) return <Droplets size={18} />;
    if (text.includes("ticket") || text.includes("audioguide")) return <Ticket size={18} />;
    if (text.includes("workshop") || text.includes("jewelry")) return <Brush size={18} />;
    if (text.includes("raft")) return <Waves size={18} />;
    if (text.includes("scooter")) return <Bike size={18} />;
    if (text.includes("lunch") || text.includes("food")) return <Utensils size={18} />;
    return <Check size={18} />;
  };

  return (
    <div
      className={`grid grid-cols-1 ${
        hasNotIncluded ? "lg:grid-cols-2" : ""
      } gap-0 border border-[#1c1917]/10 rounded-3xl overflow-hidden bg-white shadow-sm my-8`}
    >
      {/* LEVÁ STRANA: WHAT IS INCLUDED */}
      <div
        className={`p-6 sm:p-8 md:p-10 ${
          hasNotIncluded ? "border-b lg:border-b-0 lg:border-r border-[#1c1917]/10" : ""
        }`}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-xl bg-[#1b4332] flex items-center justify-center text-white shrink-0 shadow-sm">
            <Check size={18} strokeWidth={3} />
          </div>
          <h3 className="text-lg font-black text-[#1c1917] uppercase tracking-wider">
            What is included
          </h3>
        </div>

        <ul className={`space-y-4 ${!hasNotIncluded ? "sm:grid sm:grid-cols-2 sm:gap-4 sm:space-y-0" : ""}`}>
          {included.map((item, index) => (
            <li key={index} className="flex items-center gap-3.5 group">
              <div className="p-2 rounded-xl bg-[#1b4332]/5 text-[#1b4332] group-hover:bg-[#1b4332] group-hover:text-white transition-colors duration-200 shrink-0">
                {getIncludedIcon(item)}
              </div>
              <span className="text-[#1c1917] font-semibold text-base sm:text-lg">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* PRAVÁ STRANA: NOT INCLUDED (Zobrazí se jen tehdy, když je vyplněna) */}
      {hasNotIncluded && (
        <div className="p-6 sm:p-8 md:p-10 bg-[#f7f4ed]/60">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-xl bg-[#1c1917]/10 flex items-center justify-center text-[#57534e] shrink-0">
              <Info size={18} strokeWidth={3} />
            </div>
            <h3 className="text-lg font-black text-[#57534e] uppercase tracking-wider">
              Not included
            </h3>
          </div>

          <ul className="space-y-4">
            {notIncludedList.map((item, index) => (
              <li key={index} className="flex items-start gap-3.5">
                <div className="p-2 rounded-xl bg-[#1c1917]/5 text-[#57534e] shrink-0 mt-0.5">
                  <X size={18} strokeWidth={2.5} />
                </div>
                <span className="text-[#57534e] font-medium text-base sm:text-lg leading-snug">
                  {item.endsWith(".") ? item : `${item}.`}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}