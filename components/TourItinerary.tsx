import { Clock, Info } from "lucide-react";

export interface ItineraryStep {
  time?: string;
  title: string;
  description?: string;
}

export default function TourItinerary({ steps }: { steps: ItineraryStep[] }) {
  if (!steps || steps.length === 0) return null;

  return (
    <div className="bg-[#f7f4ed] rounded-3xl p-5 sm:p-8 md:p-10 border border-[#1c1917]/10">
      <div className="flex items-center gap-2.5 mb-6 sm:mb-7">
        <div className="p-2 bg-white rounded-xl text-[#1b4332] shadow-sm">
          <Clock size={20} />
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-[#1c1917] tracking-tight">
          Tour Itinerary
        </h3>
      </div>

      <div>
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;

          return (
            <div
              key={index}
              className={`relative pl-7 sm:pl-8 ${!isLast ? "pb-4 sm:pb-6" : ""}`}
            >
              {/* Svislá čára od středu tohoto bodu ke středu dalšího (u posledního není) */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute left-[6px] top-[14px] bottom-[-6px] w-[2px] bg-[#1b4332]/20"
                />
              )}

              {/* Zelený bod na časové ose */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-[6px] w-3.5 h-3.5 rounded-full bg-[#00df89] ring-4 ring-[#f7f4ed] border-2 border-[#1b4332] z-10"
              />

              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3.5">
                {step.time && (
                  <span className="inline-block px-2.5 py-0.5 bg-white text-[#1b4332] text-xs font-extrabold rounded-md border border-[#1c1917]/10 shrink-0 w-fit sm:min-w-[68px] sm:text-center">
                    {step.time}
                  </span>
                )}
                <h4 className="font-extrabold text-base sm:text-lg text-[#1c1917] leading-snug">
                  {step.title}
                </h4>
              </div>

              {step.description && (
                <p className="text-sm sm:text-base text-[#57534e] font-medium leading-relaxed mt-1 sm:pl-[82px]">
                  {step.description}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* POZNÁMKA POD ITINERÁŘEM */}
      <div className="mt-6 sm:mt-8 pt-5 border-t border-[#1c1917]/10 flex items-center gap-2 text-xs sm:text-sm text-[#57534e] font-medium">
        <Info size={16} className="text-[#1b4332] shrink-0" />
        <span>All times are approximate and depend on traffic and weather conditions.</span>
      </div>
    </div>
  );
}