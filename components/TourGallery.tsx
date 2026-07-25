"use client";

import { useState } from "react";
import Image from "next/image";

interface TourImage {
  url: string;
  portrait: boolean;
}

export default function TourGallery({ images }: { images: TourImage[] }) {
  const [activeImage, setActiveImage] = useState<TourImage>(images[0] || { url: "/Jizerky.jpg", portrait: false });
  const [isFading, setIsFading] = useState(false);

  // Funkce pro plynulé prolnutí fotek
  const handleImageChange = (img: TourImage) => {
    if (img.url === activeImage.url) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveImage(img);
      setIsFading(false);
    }, 150);
  };

  if (!images || images.length === 0) return null;

  return (
    <div className="flex flex-col items-center space-y-6 w-full">
      
      {/* 1. HLAVNÍ FOTOGRAFIE */}
      <div 
        className={`relative rounded-3xl overflow-hidden shadow-md border border-[#1c1917]/10 transition-all duration-500 ease-in-out bg-[#f7f4ed] shrink-0 ${
          activeImage.portrait 
            ? "h-[450px] md:h-[580px] w-full max-w-[420px] aspect-[3/4]" // Standardní čistý zápis pro výšku
            : "aspect-video w-full"                                      // Poměr 16:9 pro šířku
        }`}
      >
        <Image
          src={activeImage.url}
          alt="Selected tour photo"
          fill
          sizes="(max-width: 768px) 100vw, 800px"
          className={`object-cover transition-opacity duration-300 ease-in-out ${
            isFading ? "opacity-0 scale-102" : "opacity-100 scale-100"
          }`} 
          priority
        />
      </div>

      {/* 2. NÁHLEDY (THUMBNAILS) */}
      <div className="grid grid-cols-4 md:grid-cols-6 gap-3 w-full">
        {images.map((img, index) => {
          const isActive = activeImage.url === img.url;
          return (
            <button
              key={index}
              onClick={() => handleImageChange(img)}
              aria-label={`View photo ${index + 1}`}
              className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                isActive 
                  ? "border-[#1b4332] ring-2 ring-[#00df89]/50 scale-95 opacity-100 shadow-sm" 
                  : "border-transparent opacity-70 hover:opacity-100 hover:scale-102"
              }`}
            >
              <Image 
                src={img.url} 
                alt={`Tour preview ${index + 1}`} 
                fill 
                sizes="(max-width: 768px) 25vw, 120px"
                className="object-cover" 
              />
            </button>
          );
        })}
      </div>

    </div>
  );
}