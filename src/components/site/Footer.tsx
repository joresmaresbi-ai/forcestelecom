"use client";

import { Icon } from "@iconify/react";
import { NAV_ITEMS, SOCIAL_LINKS, PHONE_WHATSAPP } from "@/lib/site-data";
import { useViewStore } from "@/store/use-view-store";
import { Logo } from "./Logo";

export function Footer() {
  const { setView } = useViewStore();

  return (
    <footer className="border-t border-white/[0.05] bg-[#090A0B] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Marque */}
          <div className="md:col-span-2">
            <button
              onClick={() => setView("home")}
              className="flex items-center gap-3 mb-4"
            >
              <Logo />
              <div className="text-left">
                <div className="font-oswald font-bold text-sm tracking-wider uppercase">
                  FORCE TELECOMS
                </div>
                <div className="text-[9px] tracking-[0.2em] uppercase text-blue-400 font-medium">
                  L&apos;Entreprise de l&apos;Expertise
                </div>
              </div>
            </button>
            <p className="text-sm text-neutral-500 leading-relaxed max-w-md mb-6">
              Entreprise de télécommunications spécialisée dans la sécurité
              électronique, le réseau informatique et les télécommunications.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-neutral-400 hover:text-red-400 hover:border-red-500/30 transition-all"
              >
                <Icon icon="mdi:youtube" width={18} />
              </a>
              <a
                href={SOCIAL_LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-neutral-400 hover:text-sky-400 hover:border-sky-500/30 transition-all"
              >
                <Icon icon="mdi:telegram" width={18} />
              </a>
              <a
                href={SOCIAL_LINKS.whatsappChannel}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Channel"
                className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-neutral-400 hover:text-green-400 hover:border-green-500/30 transition-all"
              >
                <Icon icon="mdi:whatsapp" width={18} />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-neutral-400 hover:text-blue-400 hover:border-blue-500/30 transition-all"
              >
                <Icon icon="mdi:facebook" width={18} />
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/30 transition-all"
              >
                <Icon icon="ic:baseline-tiktok" width={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-neutral-400 mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.view}>
                  <button
                    onClick={() => setView(item.view)}
                    className="text-sm text-neutral-500 hover:text-blue-400 transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-neutral-400 mb-5">
              Contact Direct
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={SOCIAL_LINKS.whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-neutral-500 hover:text-green-400 transition-colors"
                >
                  <Icon icon="mdi:whatsapp" width={16} />
                  {PHONE_WHATSAPP}
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-neutral-500 hover:text-red-400 transition-colors"
                >
                  <Icon icon="mdi:youtube" width={16} />
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-neutral-500 hover:text-sky-400 transition-colors"
                >
                  <Icon icon="mdi:telegram" width={16} />
                  Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.05] mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-600">
            © 2025 FORCE TELECOMS. Tous droits réservés.
          </p>
          <p className="text-xs text-neutral-700">L&apos;Entreprise de l&apos;Expertise</p>
        </div>
      </div>
    </footer>
  );
}
