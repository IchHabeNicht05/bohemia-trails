"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronRight } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);
  const isActive = (path: string) => pathname === path;

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Me", path: "/about" },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header
        className={`
          sticky top-0 z-50 w-full transition-all duration-300
          bg-[#133124] border-b border-white/10
          ${isScrolled ? "shadow-xl bg-[#0f291e]" : ""}
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between relative">
          
          {/* LOGO */}
          <Link
            href="/"
            onClick={closeMenu}
            className="text-xl sm:text-2xl font-black tracking-tight text-white shrink-0 z-10"
          >
            Bohemia<span className="text-[#00df89]">Path</span>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`group relative pb-1 text-xs xl:text-sm font-bold tracking-widest transition-colors duration-300 hover:text-[#00df89] ${
                  isActive(link.path) ? "text-[#00df89]" : "text-emerald-50/80"
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-[#00df89] transition-[width] duration-300 ease-out ${
                    isActive(link.path) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
            <Link
              href="/custom-tour"
              className="px-6 py-2.5 bg-[#00df89] hover:bg-[#00c478] text-[#133124] font-bold rounded-full transition-all hover:scale-105 shadow-sm text-xs uppercase tracking-widest"
            >
              Custom Tour
            </Link>
          </div>

          {/* HAMBURGER TLAČÍTKO PRO MOBILY */}
          <button
            className="lg:hidden text-white p-2.5 rounded-xl bg-white/5 border border-white/10 active:scale-95 transition-all z-10 cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* MOBILNÍ DROPDOWN MENU (PLOVOUCÍ KARTA POD HEADEREM) */}
          <div
            className={`
              absolute top-full left-0 right-0 p-4 lg:hidden transition-all duration-300 ease-in-out origin-top
              ${
                isOpen
                  ? "opacity-100 scale-y-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none"
              }
            `}
          >
            <div className="bg-[#0f291e] border border-white/15 rounded-3xl p-5 shadow-2xl backdrop-blur-2xl space-y-2">
              <div className="space-y-1">
                {navLinks.map((link) => {
                  const active = isActive(link.path);
                  return (
                    <Link
                      key={link.name}
                      href={link.path}
                      onClick={closeMenu}
                      className={`
                        flex items-center justify-between px-4 py-3 rounded-2xl text-base font-extrabold transition-all
                        ${
                          active
                            ? "bg-[#00df89]/10 text-[#00df89] border border-[#00df89]/20"
                            : "text-white/80 hover:text-white hover:bg-white/5"
                        }
                      `}
                    >
                      <span>{link.name}</span>
                      <ChevronRight
                        size={16}
                        className={`transition-transform ${
                          active ? "text-[#00df89] translate-x-1" : "text-white/30"
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>

              {/* TLAČÍTKO V MENU */}
              <div className="pt-2 border-t border-white/10">
                <Link
                  href="/custom-tour"
                  onClick={closeMenu}
                  className="w-full flex items-center justify-center py-4 bg-[#00df89] hover:bg-[#00c478] text-[#133124] font-black rounded-2xl shadow-lg active:scale-98 transition-transform uppercase text-xs tracking-widest"
                >
                  Custom Tour
                </Link>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* JEMNÉ POZADÍ PRO ZTMAVENÍ STRÁNKY PŘI OTEVŘENÉM MENU */}
      <div
        onClick={closeMenu}
        className={`
          fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300
          ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
      />
    </>
  );
}