"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  type BlogCategory,
  type BlogArticle,
} from "@/lib/site-data";
import { VideoModal } from "../VideoModal";

export function BlogPage() {
  const [activeFilter, setActiveFilter] = useState<BlogCategory | "all">("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(
    null,
  );

  const openModal = (article: BlogArticle) => {
    setSelectedArticle(article);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  const filteredArticles =
    activeFilter === "all"
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === activeFilter);

  return (
    <section className="pt-28 md:pt-36 pb-20 px-4 sm:px-6 lg:px-8 grid-bg">
      <div className="max-w-7xl mx-auto">
        {/* ====================================================
            1. HEADER
           ==================================================== */}
        <div className="text-center mb-10 anim-in anim-in-1">
          <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-blue-400">
            Tutoriels &amp; Articles
          </span>
          <h1 className="font-oswald text-5xl md:text-7xl font-bold uppercase tracking-tight mt-3"
              style={{ letterSpacing: "-0.04em" }}>
            Notre <span className="text-blue-400">Blog</span>
          </h1>
          <p className="text-neutral-400 mt-4 max-w-2xl mx-auto">
            Retrouvez tous nos tutoriels vidéo accompagnés d&apos;explications
            détaillées. Regardez les vidéos directement sur le site.
          </p>
        </div>

        {/* ====================================================
            2. CATEGORY FILTERS
           ==================================================== */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12 anim-in anim-in-2">
          {BLOG_CATEGORIES.map((category) => {
            const isActive = activeFilter === category.key;
            return (
              <button
                key={category.key}
                type="button"
                data-cat={category.key}
                onClick={() => setActiveFilter(category.key)}
                className={`category-btn text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-lg border border-white/10 text-neutral-300 ${
                  isActive ? "active" : ""
                }`}
              >
                {category.icon && (
                  <Icon
                    icon={category.icon}
                    width={14}
                    className="mr-1 align-middle"
                  />
                )}
                {category.label}
              </button>
            );
          })}
        </div>

        {/* ====================================================
            3. ARTICLES GRID
           ==================================================== */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article, i) => (
              <article
                key={article.id}
                onClick={() => openModal(article)}
                className="blog-card bg-white/[0.02] border border-white/[0.08] rounded-2xl overflow-hidden cursor-pointer group"
                style={{
                  animation: `animationIn 0.6s ease-out ${i * 0.08}s both`,
                }}
              >
                {/* Thumbnail */}
                <div className="blog-thumb relative h-48 overflow-hidden bg-neutral-900">
                  <img
                    src={`https://img.youtube.com/vi/${article.videoId}/hqdefault.jpg`}
                    alt={article.title}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-70"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (
                        target.src.indexOf("hqdefault.jpg") !== -1 &&
                        target.src.indexOf("default.jpg") === -1
                      ) {
                        target.src = `https://img.youtube.com/vi/${article.videoId}/default.jpg`;
                      } else if (target.src.indexOf("default.jpg") !== -1) {
                        target.src = `https://picsum.photos/seed/ft${article.id}/640/360.jpg`;
                      }
                    }}
                  />

                  {/* Play overlay */}
                  <div className="play-overlay absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(220,38,38,0.5)]">
                      <Icon
                        icon="mdi:play"
                        width={32}
                        className="text-white ml-1"
                      />
                    </div>
                  </div>

                  {/* Category badge (top-left) */}
                  <div className="absolute top-3 left-3">
                    <span
                      className="text-[9px] font-bold tracking-[0.15em] uppercase px-2.5 py-1 rounded-md bg-black/70 border border-white/10 text-white inline-flex items-center gap-1"
                      style={{ backdropFilter: "blur(8px)" }}
                    >
                      <Icon icon={article.icon} width={11} />
                      {article.categoryLabel}
                    </span>
                  </div>

                  {/* YouTube badge (bottom-right) */}
                  <div className="absolute bottom-3 right-3">
                    <span className="text-[9px] font-medium px-2 py-1 rounded bg-red-600/90 text-white inline-flex items-center gap-1">
                      <Icon icon="mdi:youtube" width={10} />
                      Vidéo YouTube
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-oswald text-base font-bold uppercase tracking-tight mb-2 group-hover:text-blue-400 transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed line-clamp-3">
                    {article.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[10px] text-neutral-600 tracking-wider uppercase">
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-blue-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <Icon icon="mdi:play-circle" width={16} />
                      Regarder
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* ====================================================
              4. EMPTY STATE
             ==================================================== */
          <div className="text-center py-20">
            <Icon
              icon="mdi:video-off"
              width={60}
              className="text-neutral-700 mb-4 mx-auto"
            />
            <p className="text-neutral-500 text-sm">
              Aucun article dans cette catégorie pour le moment.
            </p>
          </div>
        )}

        {/* ====================================================
            5. VIDEO MODAL
           ==================================================== */}
        <VideoModal
          open={modalOpen}
          article={selectedArticle}
          onClose={closeModal}
        />
      </div>
    </section>
  );
}
