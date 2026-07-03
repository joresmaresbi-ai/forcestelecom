"use client";

import { Icon } from "@iconify/react";
import { FORMATION_TOPICS, SOCIAL_LINKS } from "@/lib/site-data";

export function FormationsPage() {
  return (
    <section className="pt-28 md:pt-36 pb-20 px-4 sm:px-6 lg:px-8 grid-bg">
      <div className="max-w-7xl mx-auto">
        {/* 1. Header */}
        <div className="text-center mb-16 anim-in anim-in-1">
          <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-blue-400">
            Apprendre avec nous
          </span>
          <h1
            className="font-oswald text-5xl md:text-7xl font-bold uppercase mt-3"
            style={{ letterSpacing: "-0.04em" }}
          >
            Nos <span className="text-blue-400">Formations</span>
          </h1>
          <p className="text-neutral-400 mt-4 max-w-2xl mx-auto">
            Des tutoriels et formations complètes sur notre chaîne YouTube pour
            monter en compétences.
          </p>
        </div>

        {/* 2. YouTube Featured Card */}
        <div className="max-w-4xl mx-auto mb-16 anim-in anim-in-2">
          <div className="relative bg-white/[0.02] border border-white/[0.08] rounded-2xl overflow-hidden group beam-container">
            <div className="relative p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Thumbnail */}
                <div
                  className="relative w-full md:w-80 h-48 bg-neutral-900 rounded-xl overflow-hidden flex-shrink-0 border border-white/10 cursor-pointer"
                  onClick={() =>
                    window.open(SOCIAL_LINKS.youtube, "_blank")
                  }
                >
                  <img
                    src="https://picsum.photos/seed/forcetelecoms-yt/640/360.jpg"
                    alt="Chaîne YouTube"
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_30px_rgba(220,38,38,0.5)]">
                      <Icon
                        icon="mdi:play"
                        width={32}
                        className="text-white ml-1"
                      />
                    </div>
                  </div>
                  <span className="absolute bottom-3 left-3 bg-black/80 px-2 py-1 rounded text-[10px] font-medium text-white">
                    FORCE TELECOMS
                  </span>
                </div>

                {/* Text */}
                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-center gap-2 mb-3 justify-center md:justify-start">
                    <Icon icon="mdi:youtube" width={24} className="text-red-500" />
                    <span className="text-xs text-red-400 font-medium tracking-wider uppercase">
                      Chaîne YouTube
                    </span>
                  </div>
                  <h3 className="font-oswald text-2xl md:text-3xl font-bold uppercase tracking-tight mb-3">
                    Tutoriels &amp; Configurations
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                    Rejoignez des milliers de techniciens qui apprennent la
                    configuration des systèmes de sécurité, des routeurs et des
                    serveurs avec nos vidéos détaillées.
                  </p>
                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white text-sm font-bold tracking-widest uppercase px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105"
                  >
                    <Icon icon="mdi:youtube" width={18} />
                    S&apos;abonner Maintenant
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Sujets Abordés */}
        <div className="text-center mb-10">
          <h2 className="font-oswald text-2xl md:text-4xl font-bold uppercase tracking-tight">
            Sujets <span className="text-blue-400">Abordés</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto mb-16">
          {FORMATION_TOPICS.map((topic, i) => (
            <div
              key={topic.title}
              className="topic-tag bg-white/[0.02] border border-white/[0.08] rounded-xl p-6 text-center cursor-pointer"
              style={{
                animation: `animationIn 0.6s ease-out ${0.1 + i * 0.05}s both`,
              }}
              onClick={() => window.open(SOCIAL_LINKS.youtube, "_blank")}
            >
              <Icon
                icon={topic.icon}
                width={40}
                className={topic.color + " mb-3 mx-auto"}
              />
              <h4 className="font-oswald font-bold uppercase text-sm tracking-wide mb-2">
                {topic.title}
              </h4>
              <p className="text-xs text-neutral-500">{topic.description}</p>
            </div>
          ))}
        </div>

        {/* 4. Communauté card */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-blue-600/5 to-transparent border border-blue-500/10 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="font-oswald text-2xl md:text-3xl font-bold uppercase tracking-tight mb-4">
            Rejoignez Notre <span className="text-blue-400">Communauté</span>
          </h3>
          <p className="text-sm text-neutral-400 mb-8 max-w-xl mx-auto">
            Suivez-nous sur toutes nos plateformes pour ne manquer aucun contenu
            technique et rester à jour.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={SOCIAL_LINKS.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn flex items-center gap-2 bg-sky-600/10 border border-sky-500/30 text-sky-400 px-6 py-3.5 rounded-xl text-sm font-bold hover:bg-sky-600/20"
            >
              <Icon icon="mdi:telegram" width={20} />
              Canal Telegram
            </a>
            <a
              href={SOCIAL_LINKS.whatsappChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn flex items-center gap-2 bg-green-600/10 border border-green-500/30 text-green-400 px-6 py-3.5 rounded-xl text-sm font-bold hover:bg-green-600/20"
            >
              <Icon icon="mdi:whatsapp" width={20} />
              Chaîne WhatsApp
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn flex items-center gap-2 bg-white/5 border border-white/15 text-white px-6 py-3.5 rounded-xl text-sm font-bold hover:bg-white/10"
            >
              <Icon icon="ic:baseline-tiktok" width={20} />
              TikTok
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FormationsPage;
