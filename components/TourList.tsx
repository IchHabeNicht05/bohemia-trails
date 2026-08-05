'use client';

import { useState, useMemo } from "react";
import { TourCard } from "@/components/TourCard";

interface Tour {
  id: number | string;
  bokunId?: number;
  title: string;
  transportTime?: string;
  duration: string;
  difficulty: string;
  distance?: string;
  category: string;
  images: { url: string; portrait: boolean }[];
  description?: string;
  included?: string[];
  notIncluded?: string | string[];
}

interface TourListProps {
  tours: Tour[];
  customCategories?: string[]; // Možnost předat vlastní seznam kategorií, pokud nechceš dynamický
}

export default function TourList({ tours, customCategories }: TourListProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  // 1. DYNAMICKÉ VYTAŽENÍ KATEGORIÍ Z DAT (pokud nejsou předány v props)
  const categories = useMemo(() => {
    if (customCategories && customCategories.length > 0) return customCategories;
    
    const uniqueCategories = Array.from(new Set(tours.map(t => t.category))).filter(Boolean);
    return ["All", ...uniqueCategories];
  }, [tours, customCategories]);

  // 2. FILTROVÁNÍ
  const filteredTours = useMemo(() => {
    if (activeCategory.toLowerCase() === "all") return tours;
    return tours.filter(tour => tour.category.toLowerCase() === activeCategory.toLowerCase());
  }, [tours, activeCategory]);

  return (
    <div className="w-full">
      {/* FILTROVACÍ LIŠTA */}
      <div className="flex justify-center mb-12">
        <div className="flex items-center gap-1.5 bg-[#1c1917]/5 p-1.5 rounded-full border border-[#1c1917]/10 backdrop-blur-md overflow-x-auto max-w-full no-scrollbar">
          {categories.map((category) => {
            const isActive = activeCategory.toLowerCase() === category.toLowerCase();
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? "bg-[#1b4332] text-white shadow-sm"
                    : "text-[#57534e] hover:text-[#1c1917] hover:bg-[#1c1917]/5"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* GRID S KARTAMI NEBO EMPTY STATE */}
      {filteredTours.length === 0 ? (
        <div className="text-center py-16 bg-white/50 rounded-3xl border border-[#1c1917]/10 p-8 max-w-md mx-auto">
          <p className="text-lg font-bold text-[#1c1917] mb-2">No tours found</p>
          <p className="text-sm text-[#57534e] mb-6">There are currently no available experiences in this category.</p>
          <button
            onClick={() => setActiveCategory("All")}
            className="px-6 py-2.5 bg-[#1b4332] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#122e22] transition-colors"
          >
            Show All Tours
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTours.map((tour) => (
            <TourCard key={tour.id} {...tour} />
          ))}
        </div>
      )}
    </div>
  );
}