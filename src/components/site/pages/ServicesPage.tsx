"use client";

import { Icon } from "@iconify/react";
import { SERVICES, SOCIAL_LINKS } from "@/lib/site-data";

export function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* ==================== HEADER ==================== */}
      <header className="pt-28 md:pt-36 pb-20 px-4 sm:px-6 lg:px-8 grid-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 anim-in anim-in-1">
            <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-blue-400">
              Nos Compétences
            </span>
            <h1 className="font-oswald text-5xl md:text-7xl font-bold uppercase tracking-tight mt-3"
                style={{ letterSpacing: "-0.04em" }}>
              Nos <span className="text-blue-400">Services</span>
            </h1>
            <p className="text-neutral-400 mt-4 max-w-2xl mx-auto">
              Des solutions complètes pour tous vos besoins en télécommunications,
              sécurité et réseaux informatiques.
            </p>
          </div>
        </div>
      </header>

      {/* ==================== SERVICE BLOCKS ==================== */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-7xl mx-auto">
          {SERVICES.map((service, i) => {
            const isEven = i % 2 === 0; // even index → image right
            const isLast = i === SERVICES.length - 1;
            // decoration position: bottom-right for blocks 1 & 3 (index 0 & 2), top-left for blocks 2 & 4 (index 1 & 3)
            const decoBottomRight = i % 2 === 0;

            return (
              <div
                key={service.number}
                className={`service-block anim-in ${
                  isLast ? "mb-16" : "mb-12"
                } bg-white/[0.02] border border-white/[0.08] rounded-2xl overflow-hidden`}
                style={{ animationDelay: `${0.2 + i * 0.1}s` }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* TEXT SIDE */}
                  <div
                    className={`p-8 md:p-12 flex flex-col justify-center ${
                      isEven ? "" : "order-2 lg:order-2"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                        <Icon
                          icon={service.icon}
                          width={24}
                          className="text-blue-400"
                        />
                      </div>
                      <span className="text-[10px] tracking-[0.3em] uppercase text-blue-400 font-medium">
                        {service.number} — {service.label}
                      </span>
                    </div>

                    <h2 className="font-oswald text-3xl md:text-4xl font-bold uppercase tracking-tight mb-4">
                      {service.title}
                    </h2>

                    <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-3">
                      {service.features.map((feature, fi) => (
                        <li
                          key={fi}
                          className="flex items-center gap-3 text-sm text-neutral-300"
                        >
                          <Icon
                            icon="mdi:check-circle"
                            className="text-blue-400 flex-shrink-0"
                            width={18}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* DECORATIVE SIDE */}
                  <div
                    className={`relative h-64 lg:h-auto bg-gradient-to-br from-blue-600/10 to-transparent flex items-center justify-center ${
                      isEven ? "" : "order-1 lg:order-1"
                    }`}
                  >
                    {/* Blurred decoration circle */}
                    <div
                      className={`absolute w-40 h-40 bg-blue-600/10 rounded-full blur-[60px] ${
                        decoBottomRight
                          ? "bottom-0 right-0"
                          : "top-0 left-0"
                      }`}
                    />
                    {/* Big faint icon */}
                    <Icon
                      icon={service.decorativeIcon}
                      width={140}
                      className="text-blue-500/20 relative z-10"
                    />
                  </div>
                </div>
              </div>
            );
          })}

          {/* ==================== CTA ==================== */}
          <div className="text-center anim-in" style={{ animationDelay: "0.6s" }}>
            <a
              href={SOCIAL_LINKS.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold tracking-widest uppercase px-10 py-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]"
            >
              <Icon icon="mdi:whatsapp" width={20} />
              <span>Demander un Devis</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicesPage;
