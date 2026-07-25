import type { Metadata } from "next";
import { Poppins } from "next/font/google"; 
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import { GoogleAnalytics } from "@next/third-parties/google";

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default: "BohemiaPath | Discover Hidden Gems of Czechia",
    template: "%s | BohemiaPath",
  },
  description: "Experience authentic hiking tours through the most beautiful landscapes of Bohemia. Expert-led tours, hidden trails, and unforgettable memories in Czechia.",
  keywords: ["hiking tours Czechia", "Bohemia hiking", "Czech Republic guide", "BohemiaPath", "active holidays Czechia", "hiking in Bohemia"],
  authors: [{ name: "BohemiaPath" }],
  metadataBase: new URL("https://bohemia-path.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "BohemiaPath | Discover Hidden Gems of Czechia",
    description: "Join our expert-led hiking tours through the most beautiful landscapes of Bohemia.",
    url: "https://bohemia-path.com",
    siteName: "BohemiaPath",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/Jizerky.jpg",
        width: 1200,
        height: 630,
        alt: "BohemiaPath Hiking Tours",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BohemiaPath | Discover Hidden Gems of Czechia",
    description: "Discover hidden trails of Bohemia with our expert guides.",
    images: ["/Jizerky.jpg"],
  },
  verification: {
    google: "20xPrXsbGZYesBjkeTaDXiM7o7HA5egUppYpqCkk53U",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className={`${poppins.className} flex flex-col min-h-screen bg-[#f7f4ed] text-[#1c1917] antialiased`}>
        <Navbar />
        <div className="grow">
          {children}
        </div>
        <Footer />
        <CookieBanner />
        <GoogleAnalytics gaId="G-PEXF4Z0J4Z" />
      </body>
    </html>
  );
}