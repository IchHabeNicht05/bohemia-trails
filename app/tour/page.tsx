import { Metadata } from "next";
import { TOURS } from "@/lib/data";
import TourList from "@/components/TourList";

export const metadata: Metadata = {
  title: "Guided Tours & Outdoor Adventures in Czechia | BohemiaPath",
  description: "Discover curated guided day trips in Bohemian Paradise and Jizera Mountains. Book nature hikes, cultural experiences, and unique glassmaking tours with a local guide.",
  alternates: {
    canonical: "https://bohemiapath.com/tour",
  },
  openGraph: {
    title: "Guided Tours & Outdoor Adventures in Czechia | BohemiaPath",
    description: "Explore the hidden gems of Czechia. Book unique guided tours including transport, local guide, and authentic experiences.",
    url: "https://bohemiapath.com/tour",
    siteName: "BohemiaPath",
    images: [
      {
        url: "https://bohemiapath.com/images/tours/jizerarivercanyon1.jpeg",
        width: 1200,
        height: 630,
        alt: "BohemiaPath Tours",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function TourPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "numberOfItems": TOURS.length,
    "itemListElement": TOURS.map((tour, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Product",
        "name": tour.title,
        "description": tour.description,
        "image": `https://bohemiapath.com${tour.images[0]?.url}`,
        "offers": {
          "@type": "Offer",
          "priceCurrency": "EUR",
          "availability": "https://schema.org/InStock",
        }
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-[#f7f4ed] text-[#1c1917] pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-block px-3.5 py-1 bg-[#1b4332]/5 border border-[#1b4332]/10 text-[#1b4332] text-xs font-extrabold tracking-widest uppercase rounded-full mb-4">
              Explore Czechia
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#1c1917] mb-4">
              Our Guided <span className="text-[#1b4332]">Tours</span>
            </h1>
            <p className="text-base sm:text-lg text-[#57534e] max-w-2xl mx-auto font-medium leading-relaxed">
              Explore our carefully designed day trips. We take care of everything – transport, tickets, lunch, and local guiding. Just choose your path.
            </p>
          </div>

          <TourList tours={TOURS} />

        </div>
      </main>
    </>
  );
}