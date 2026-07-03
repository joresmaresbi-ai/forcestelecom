"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@iconify/react";
import {
  CONTACT_CHANNELS,
  CONTACT_SERVICE_OPTIONS,
  SOCIAL_LINKS,
} from "@/lib/site-data";

export function ContactPage() {
  const [showToast, setShowToast] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: (formData.get("name") as string)?.trim() ?? "",
      email: (formData.get("email") as string)?.trim() ?? "",
      phone: (formData.get("phone") as string)?.trim() ?? "",
      service: (formData.get("service") as string)?.trim() ?? "",
      message: (formData.get("message") as string)?.trim() ?? "",
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(
          data.error || "Une erreur est survenue lors de l'envoi du message"
        );
      }

      form.reset();
      setShowToast(true);
      window.setTimeout(() => setShowToast(false), 4000);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue lors de l'envoi du message"
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="pt-28 md:pt-36 pb-20 px-4 sm:px-6 lg:px-8 grid-bg">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 anim-in anim-in-1">
          <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-blue-400">
            Parlons de votre projet
          </span>
          <h1
            className="font-oswald text-5xl md:text-7xl font-bold uppercase mt-3"
            style={{ letterSpacing: "-0.04em" }}
          >
            Contactez-<span className="text-blue-400">Nous</span>
          </h1>
          <p className="text-neutral-400 mt-4 max-w-2xl mx-auto">
            Nous sommes disponibles pour répondre à toutes vos questions et vous
            accompagner dans vos projets technologiques.
          </p>
        </div>

        {/* Google Maps */}
        <div className="mb-16 anim-in anim-in-2">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
              <Icon icon="mdi:map-marker" width={22} className="text-blue-400" />
            </div>
            <div>
              <h2 className="font-oswald text-xl md:text-2xl font-bold uppercase tracking-tight">
                Notre <span className="text-blue-400">Localisation</span>
              </h2>
            </div>
          </div>
          <div className="map-wrapper" style={{ height: 400 }}>
            <iframe
              src="https://maps.google.com/maps?q=FORCE+TELECOMS&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter:
                  "invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localisation FORCE TELECOMS"
            />
            <div className="map-overlay" />
          </div>
          <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-neutral-400">
              <Icon
                icon="mdi:map-marker-outline"
                width={16}
                className="text-blue-400"
              />
              <span>Cameroun — Venez nous rendre visite</span>
            </div>
            <a
              href={SOCIAL_LINKS.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors group"
            >
              <Icon
                icon="mdi:directions"
                width={18}
                className="group-hover:translate-x-0.5 transition-transform"
              />
              Ouvrir dans Google Maps
              <Icon icon="mdi:open-in-new" width={14} className="opacity-50" />
            </a>
          </div>
        </div>

        {/* Grille contact */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 anim-in anim-in-3">
          {/* Coordonnées */}
          <div>
            <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight mb-8">
              Nos <span className="text-blue-400">Coordonnées</span>
            </h2>

            {CONTACT_CHANNELS.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`contact-card flex items-center gap-4 border rounded-xl p-5 mb-4 group transition-colors ${channel.cardClass}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl ${channel.iconBg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
                >
                  <Icon
                    icon={channel.icon}
                    width={24}
                    className={channel.iconColor}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div
                    className={`text-[10px] font-medium tracking-wider uppercase mb-0.5 ${channel.labelColor}`}
                  >
                    {channel.label}
                  </div>
                  <div className="text-white font-medium text-sm">
                    {channel.value}
                  </div>
                </div>
                <Icon
                  icon="mdi:open-in-new"
                  width={16}
                  className="text-neutral-600 flex-shrink-0"
                />
              </a>
            ))}

            {/* Localisation carte */}
            <div className="mt-6 flex items-center gap-4 bg-blue-600/5 border border-blue-500/15 rounded-xl p-5">
              <div className="w-12 h-12 rounded-xl bg-blue-600/10 flex items-center justify-center flex-shrink-0">
                <Icon icon="mdi:map-marker" width={24} className="text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] text-blue-400 font-medium tracking-wider uppercase mb-0.5">
                  Adresse
                </div>
                <div className="text-white font-medium text-sm">Cameroun</div>
                <a
                  href={SOCIAL_LINKS.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-400 hover:text-blue-300 transition-colors mt-0.5 inline-flex items-center gap-1"
                >
                  Voir sur la carte{" "}
                  <Icon icon="mdi:arrow-top-right" width={12} />
                </a>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div>
            <h2 className="font-oswald text-2xl font-bold uppercase tracking-tight mb-8">
              Envoyez-nous un{" "}
              <span className="text-blue-400">Message</span>
            </h2>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs font-medium tracking-wider uppercase text-neutral-400 mb-2">
                  Nom Complet
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Votre nom"
                  className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium tracking-wider uppercase text-neutral-400 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="votre@email.com"
                  className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium tracking-wider uppercase text-neutral-400 mb-2">
                  Téléphone (WhatsApp)
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+237 6XX XXX XXX"
                  className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium tracking-wider uppercase text-neutral-400 mb-2">
                  Service Souhaité
                </label>
                <select
                  name="service"
                  defaultValue=""
                  className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3.5 text-sm text-neutral-400 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-colors appearance-none"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24'><path fill='%236b7280' d='M7 10l5 5 5-5z'/></svg>\")",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 12px center",
                  }}
                >
                  <option value="">Sélectionnez un service</option>
                  {CONTACT_SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-neutral-900">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium tracking-wider uppercase text-neutral-400 mb-2">
                  Votre Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Décrivez votre projet ou votre besoin..."
                  className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-colors resize-none"
                />
              </div>

              {error && (
                <div className="bg-red-600/10 border border-red-500/30 rounded-xl p-4 flex items-center gap-3">
                  <Icon
                    icon="mdi:alert-circle"
                    width={20}
                    className="text-red-400 flex-shrink-0"
                  />
                  <p className="text-xs text-red-300">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-bold tracking-widest uppercase px-8 py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Icon
                      icon="mdi:loading"
                      width={18}
                      className="animate-spin"
                    />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Icon icon="mdi:send" width={18} />
                    Envoyer le Message
                  </>
                )}
              </button>
            </form>

            {/* Indication rapide */}
            <div className="mt-6 bg-yellow-500/5 border border-yellow-500/15 rounded-xl p-4 flex gap-3">
              <Icon
                icon="mdi:lightning-bolt"
                width={20}
                className="text-yellow-400 flex-shrink-0 mt-0.5"
              />
              <div>
                <p className="text-xs text-yellow-300 font-medium mb-0.5">
                  Réponse rapide
                </p>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  Pour une réponse immédiate, contactez-nous directement par{" "}
                  <a
                    href={SOCIAL_LINKS.whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-400 hover:text-green-300 font-medium"
                  >
                    WhatsApp
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toast de confirmation */}
      <div
        className={`toast fixed bottom-6 right-6 z-50 bg-green-600/90 border border-green-500/30 text-white px-6 py-4 rounded-xl flex items-center gap-3 shadow-2xl ${
          showToast ? "show" : ""
        }`}
        style={{ backdropFilter: "blur(12px)" }}
        role="status"
        aria-live="polite"
      >
        <Icon icon="mdi:check-circle" width={22} />
        <div>
          <div className="font-bold text-sm">Message envoyé !</div>
          <div className="text-xs text-green-200">
            Nous vous répondrons rapidement.
          </div>
        </div>
      </div>
    </section>
  );
}
