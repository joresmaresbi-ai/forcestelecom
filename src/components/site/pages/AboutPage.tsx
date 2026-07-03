"use client";

import { Icon } from "@iconify/react";
import { VALUES, WHY_CHOOSE_US } from "@/lib/site-data";
import { Logo } from "../Logo";

export function AboutPage() {
  return (
    <section className="pt-28 md:pt-36 pb-20 px-4 sm:px-6 lg:px-8 grid-bg">
      <div className="max-w-7xl mx-auto">
        {/* ---------- 1. HEADER ---------- */}
        <div className="text-center mb-16 anim-in anim-in-1">
          <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-blue-400">
            Qui sommes-nous
          </span>
          <h1
            className="font-oswald text-5xl md:text-7xl font-bold uppercase mt-3"
            style={{ letterSpacing: "-0.04em" }}
          >
            À <span className="text-blue-400">Propos</span>
          </h1>
        </div>

        {/* ---------- 2. MISSION ---------- */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10 mb-20">
          {/* Text */}
          <div className="lg:col-span-3">
            <h2 className="font-oswald text-3xl md:text-4xl font-bold uppercase tracking-tight mb-6">
              Notre <span className="text-blue-400">Mission</span>
            </h2>
            <p className="text-neutral-300 leading-relaxed mb-4">
              <strong className="text-white">FORCE TELECOMS</strong> est une
              entreprise de télécommunications spécialisée dans la sécurité
              électronique, le réseau informatique et le réseau de
              télécommunications.
            </p>
            <p className="text-neutral-400 leading-relaxed mb-4">
              Nous vous accompagnons dans vos projets technologiques du début à
              la fin, peu importe votre pays de résidence. Notre expertise
              couvre l&apos;ensemble de la chaîne de valeur, de la conception à
              la mise en œuvre, en passant par la configuration et le support.
            </p>
            <p className="text-neutral-400 leading-relaxed">
              À travers notre chaîne YouTube et nos différentes plateformes,
              nous partageons gratuitement nos connaissances avec la communauté
              mondiale des techniciens et passionnés de technologie.
            </p>
          </div>

          {/* Logo visual */}
          <div className="lg:col-span-2 flex items-center justify-center">
            <div className="relative">
              <div className="float-medium pulse-glow rounded-2xl overflow-hidden">
                <Logo size="xl" />
              </div>
              <div
                className="absolute -inset-8 border border-blue-500/10 rounded-3xl"
                style={{ animation: "rotate-slow 20s linear infinite" }}
              />
              <div
                className="absolute -inset-16 border border-blue-500/5 rounded-3xl"
                style={{
                  animation: "rotate-slow 30s linear infinite reverse",
                }}
              />
            </div>
          </div>
        </div>

        {/* ---------- 3. VALEURS ---------- */}
        <div className="mb-20">
          <h2 className="font-oswald text-3xl md:text-4xl font-bold uppercase tracking-tight text-center mb-12">
            Nos <span className="text-blue-400">Valeurs</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="service-card bg-white/[0.02] border border-white/[0.08] rounded-xl p-6 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4">
                  <Icon
                    icon={value.icon}
                    width={24}
                    className="text-blue-400"
                  />
                </div>
                <h4 className="font-oswald font-bold uppercase text-sm tracking-wide mb-2">
                  {value.title}
                </h4>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- 4. POURQUOI NOUS CHOISIR ---------- */}
        <div className="bg-white/[0.02] border border-white/[0.08] rounded-2xl p-8 md:p-12">
          <h2 className="font-oswald text-3xl md:text-4xl font-bold uppercase tracking-tight text-center mb-10">
            Pourquoi Nous <span className="text-blue-400">Choisir</span>?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Icon
                    icon="mdi:check-bold"
                    width={18}
                    className="text-blue-400"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutPage;
