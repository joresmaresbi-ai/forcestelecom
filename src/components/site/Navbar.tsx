"use client";

import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, SOCIAL_LINKS, type PageView } from "@/lib/site-data";
import { useViewStore } from "@/store/use-view-store";
import { Logo } from "./Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentView, setView } = useViewStore();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.pageYOffset > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNav = (view: PageView) => {
    setView(view);
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backdropFilter: "blur(12px)",
          background: scrolled ? "rgba(0,0,0,0.95)" : "rgba(0,0,0,0.8)",
          borderBottom: `1px solid ${
            scrolled ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.05)"
          }`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNav("home")}
              className="flex items-center gap-3 group"
              aria-label="FORCE TELECOMS - Accueil"
            >
              <Logo className="group-hover:scale-110" />
              <div className="hidden sm:block text-left">
                <div className="font-oswald font-bold text-sm md:text-base tracking-wider uppercase">
                  FORCE TELECOMS
                </div>
                <div className="text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-blue-400 font-medium">
                  L&apos;Entreprise de l&apos;Expertise
                </div>
              </div>
            </button>

            {/* Liens desktop */}
            <div className="hidden lg:flex items-center gap-7">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.view}
                  onClick={() => handleNav(item.view)}
                  className={cn(
                    "nav-link text-sm font-medium tracking-wide uppercase",
                    currentView === item.view ? "active" : "text-slate-300"
                  )}
                >
                  {item.label}
                </button>
              ))}
              <a
                href={SOCIAL_LINKS.whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"
              >
                Devis Gratuit
              </a>
            </div>

            {/* Bouton mobile */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-white p-2"
              aria-label="Ouvrir le menu"
            >
              <Icon icon="mdi:menu" width={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Overlay mobile */}
      <div
        onClick={() => setMobileOpen(false)}
        className={cn(
          "fixed inset-0 bg-black/60 z-40 lg:hidden transition-opacity duration-300",
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      />

      {/* Menu mobile coulissant */}
      <div
        className={cn(
          "mobile-menu fixed top-0 right-0 w-72 h-full bg-black/95 border-l border-white/10 z-50 p-6 lg:hidden",
          mobileOpen && "open"
        )}
        style={{ backdropFilter: "blur(20px)" }}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-5 right-5 text-white"
          aria-label="Fermer le menu"
        >
          <Icon icon="mdi:close" width={28} />
        </button>
        <div className="mt-16 flex flex-col gap-6">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.view}
              onClick={() => handleNav(item.view)}
              className={cn(
                "text-lg font-medium tracking-wide uppercase text-left transition-colors",
                currentView === item.view
                  ? "text-blue-400"
                  : "text-slate-200 hover:text-blue-400"
              )}
            >
              {item.label}
            </button>
          ))}
          <div className="border-t border-white/10 pt-6 mt-2">
            <a
              href={SOCIAL_LINKS.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center bg-blue-600 text-white text-sm font-bold tracking-widest uppercase px-5 py-3 rounded-lg"
            >
              Devis Gratuit
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
