"use client";

import { useEffect } from "react";
import { Icon } from "@iconify/react";
import type { BlogArticle } from "@/lib/site-data";

interface VideoModalProps {
  open: boolean;
  article: BlogArticle | null;
  onClose: () => void;
}

export function VideoModal({ open, article, onClose }: VideoModalProps) {
  /* Close on Escape key + lock body scroll while open */
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!article) return null;

  return (
    <div
      className={`video-modal fixed inset-0 z-[100] flex items-center justify-center p-4 ${
        open ? "open" : ""
      }`}
      style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(8px)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content w-full max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-oswald text-lg md:text-xl font-bold uppercase tracking-tight text-white pr-4">
            {article.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la vidéo"
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/10 transition-all flex-shrink-0"
          >
            <Icon icon="mdi:close" width={20} />
          </button>
        </div>

        {/* Video container (16:9) */}
        <div
          className="relative w-full rounded-2xl overflow-hidden bg-neutral-900 border border-white/10"
          style={{ paddingBottom: "56.25%" }}
        >
          {open && (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${article.videoId}?autoplay=1&rel=0`}
              title={article.title}
              frameBorder="0"
              allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture;web-share"
              allowFullScreen
            />
          )}
        </div>

        {/* Info row */}
        <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-[10px] font-medium tracking-[0.2em] uppercase px-3 py-1 rounded-full border border-blue-500/30 text-blue-400 bg-blue-500/5">
              {article.categoryLabel}
            </span>
            <span className="text-xs text-neutral-500">{article.date}</span>
          </div>
          <a
            href={`https://www.youtube.com/watch?v=${article.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-red-400 hover:text-red-300 transition-colors"
          >
            <Icon icon="mdi:youtube" width={16} />
            Voir sur YouTube
          </a>
        </div>
      </div>
    </div>
  );
}
