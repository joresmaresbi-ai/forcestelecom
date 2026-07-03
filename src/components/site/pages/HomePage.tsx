"use client";

import { Icon } from "@iconify/react";
import { useViewStore } from "@/store/use-view-store";
import {
  EXPERTISE_DOMAINS,
  HERO_STATS,
  BLOG_ARTICLES,
  SOCIAL_LINKS,
} from "@/lib/site-data";
import { Logo } from "../Logo";

/* ----- Social buttons config ----- */
const SOCIAL_BUTTONS = [
  {
    href: SOCIAL_LINKS.youtube,
    label: "YouTube",
    icon: "mdi:youtube",
    className:
      "bg-red-600/10 border border-red-500/20 text-red-400 hover:bg-red-600/20",
  },
  {
    href: SOCIAL_LINKS.telegram,
    label: "Telegram",
    icon: "mdi:telegram",
    className:
      "bg-sky-600/10 border border-sky-500/20 text-sky-400 hover:bg-sky-600/20",
  },
  {
    href: SOCIAL_LINKS.whatsappChannel,
    label: "WhatsApp",
    icon: "mdi:whatsapp",
    className:
      "bg-green-600/10 border border-green-500/20 text-green-400 hover:bg-green-600/20",
  },
  {
    href: SOCIAL_LINKS.facebook,
    label: "Facebook",
    icon: "mdi:facebook",
    className:
      "bg-blue-600/10 border border-blue-500/20 text-blue-400 hover:bg-blue-600/20",
  },
  {
    href: SOCIAL_LINKS.tiktok,
    label: "TikTok",
    icon: "ic:baseline-tiktok",
    className: "bg-white/5 border border-white/10 text-white hover:bg-white/10",
  },
] as const;

export function HomePage() {
  const { setView } = useViewStore();
  const featuredArticles = BLOG_ARTICLES.slice(0, 3);

  return (
    <div className="bg-black text-white">
      {/* ============================================================
          1. HERO SECTION
         ============================================================ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
        {/* Background decorations */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-white/[0.03] rounded-full pointer-events-none"
          style={{ animation: "rotate-slow 30s linear infinite" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-white/[0.03] rounded-full pointer-events-none"
          style={{ animation: "rotate-slow 50s linear infinite reverse" }}
        />

        {/* Centered content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          {/* Logo XL */}
          <div className="anim-in anim-in-1 flex justify-center mb-8">
            <div className="float-slow pulse-glow rounded-2xl overflow-hidden">
              <Logo size="xl" />
            </div>
          </div>

          {/* Tagline pill */}
          <div className="anim-in anim-in-2 flex justify-center mb-8">
            <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-medium tracking-[0.3em] uppercase text-blue-400 border border-blue-500/30 rounded-full px-5 py-2 bg-blue-500/5">
              <Icon icon="mdi:shield-check" width={16} />
              Sécurité · Réseaux · Télécommunications
            </span>
          </div>

          {/* Title */}
          <h1
            className="anim-in anim-in-3 font-oswald font-bold uppercase text-white mb-6"
            style={{
              fontSize: "clamp(2.5rem,10vw,8rem)",
              lineHeight: 0.85,
              letterSpacing: "-0.05em",
            }}
          >
            <span className="block">FORCE</span>
            <span className="block bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
              TELECOMS
            </span>
          </h1>

          {/* Subtitle */}
          <p className="anim-in anim-in-4 text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            L&apos;entreprise de l&apos;expertise. Nous vous accompagnons dans
            vos projets technologiques{" "}
            <span className="text-white font-medium">du début à la fin</span>,
            peu importe votre pays de résidence.
          </p>

          {/* CTA buttons */}
          <div className="anim-in anim-in-5 flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={() => setView("services")}
              className="group bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold tracking-widest uppercase px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] flex items-center gap-2"
            >
              Nos Services
              <Icon
                icon="mdi:arrow-right"
                width={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
            <button
              onClick={() => setView("blog")}
              className="group border border-white/20 hover:border-blue-500/50 text-white text-sm font-bold tracking-widest uppercase px-8 py-4 rounded-xl transition-all duration-300 hover:bg-white/5 flex items-center gap-2"
            >
              <Icon icon="mdi:play-circle" width={20} className="text-blue-400" />
              Voir le Blog
            </button>
          </div>

          {/* Stats grid */}
          <div className="anim-in anim-in-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-oswald text-3xl md:text-4xl font-bold text-white">
                  {stat.value}
                  <span className="text-blue-400">{stat.suffix}</span>
                </div>
                <div className="text-xs text-neutral-500 mt-1 tracking-wider uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="anim-in anim-in-8 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-500">
          <span className="text-[10px] tracking-[0.3em] uppercase">
            Découvrir
          </span>
          <div className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-1.5">
            <span className="w-1 h-2 bg-blue-400 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ============================================================
          2. DOMAINES D'EXPERTISE
         ============================================================ */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="text-[10px] font-medium tracking-[0.3em] uppercase text-blue-400 mb-4">
              Ce que nous faisons
            </div>
            <h2
              className="font-oswald text-4xl md:text-6xl font-bold uppercase tracking-tight"
              style={{ letterSpacing: "-0.03em" }}
            >
              Nos Domaines{" "}
              <span className="text-blue-400">d&apos;Expertise</span>
            </h2>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXPERTISE_DOMAINS.map((domain) => (
              <button
                key={domain.title}
                onClick={() => setView("services")}
                className="service-card bg-white/[0.02] border border-white/[0.08] rounded-2xl p-8 md:p-10 group cursor-pointer text-left"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:bg-blue-600/20 transition-colors">
                  <Icon
                    icon={domain.icon}
                    width={28}
                    className="text-blue-400"
                  />
                </div>
                <h3 className="font-oswald text-xl font-bold uppercase tracking-tight mb-3">
                  {domain.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {domain.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-blue-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  En savoir plus
                  <Icon icon="mdi:arrow-right" width={16} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          3. BLOG PREVIEW
         ============================================================ */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header row */}
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="text-[10px] font-medium tracking-[0.3em] uppercase text-blue-400 mb-3">
                Dernières publications
              </div>
              <h2 className="font-oswald text-3xl md:text-5xl font-bold uppercase tracking-tight">
                Notre <span className="text-blue-400">Blog</span>
              </h2>
            </div>
            <button
              onClick={() => setView("blog")}
              className="group flex items-center gap-2 text-blue-400 text-sm font-medium hover:gap-3 transition-all"
            >
              Voir tous les articles
              <Icon
                icon="mdi:arrow-right"
                width={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>

          {/* Articles grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((article, i) => (
              <article
                key={article.id}
                onClick={() => setView("blog")}
                className="blog-card bg-white/[0.02] border border-white/[0.08] rounded-2xl overflow-hidden cursor-pointer group"
                style={{
                  animation: `animationIn 0.6s ease-out ${i * 0.1}s both`,
                }}
              >
                {/* Thumbnail */}
                <div className="blog-thumb relative h-48 overflow-hidden bg-neutral-900">
                  {/* Using a plain <img> to avoid next/image domain config issues */}
                  <img
                    src={`https://img.youtube.com/vi/${article.videoId}/hqdefault.jpg`}
                    alt={article.title}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-70"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.src = `https://img.youtube.com/vi/${article.videoId}/default.jpg`;
                    }}
                  />

                  {/* Play overlay */}
                  <div className="play-overlay absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
                      <Icon
                        icon="mdi:play"
                        width={26}
                        className="text-white ml-1"
                      />
                    </div>
                  </div>

                  {/* Category badge (top-left) */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 text-[9px] font-bold tracking-[0.15em] uppercase px-2.5 py-1 rounded-md bg-black/70 border border-white/10 text-white backdrop-blur">
                      <Icon icon={article.icon} width={12} />
                      {article.categoryLabel}
                    </span>
                  </div>

                  {/* YouTube badge (bottom-right) */}
                  <div className="absolute bottom-3 right-3">
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold tracking-wider uppercase px-2 py-1 rounded bg-red-600 text-white">
                      <Icon icon="mdi:youtube" width={12} />
                      YouTube
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-oswald text-base font-bold uppercase tracking-tight mb-2 group-hover:text-blue-400 transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed line-clamp-3 mb-4">
                    {article.description}
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-600 flex items-center gap-1.5">
                      <Icon icon="mdi:calendar" width={12} />
                      {article.date}
                    </span>
                    <span className="text-blue-400 font-medium flex items-center gap-1">
                      Regarder
                      <Icon icon="mdi:play" width={12} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          4. RÉSEAUX SOCIAUX
         ============================================================ */}
      <section className="py-16 px-4 overflow-hidden beam-container">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <p className="text-neutral-400 text-sm md:text-base mb-6">
            Rejoignez notre communauté et suivez nos contenus techniques
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {SOCIAL_BUTTONS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`social-btn flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium ${social.className}`}
              >
                <Icon icon={social.icon} width={20} />
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
