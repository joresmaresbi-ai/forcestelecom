---
**Task ID:** 7
**Agent:** HomePage Builder
**Task:** Build the HomePage component for FORCE TELECOMS (Accueil view).

### Work Log
- Reviewed prior context: site-data, view store, Logo, Navbar, Footer, SiteLayout, globals.css, layout.tsx.
- Created `src/components/site/pages/HomePage.tsx` with `"use client"` directive and named export `HomePage`.
- Implemented 4 sections: Hero (logo XL, tagline pill, gradient title, CTA buttons → setView, stats grid, scroll indicator), Domaines d'Expertise (3 service cards → setView('services')), Blog Preview (3 featured articles with plain `<img>` YouTube thumbnails + play overlay + badges), Réseaux Sociaux (5 colored social buttons in beam-container).
- All animations wired via `anim-in anim-in-1..8`, `float-slow`, `pulse-glow`, `service-card`, `blog-card`, `play-overlay`, `social-btn` classes.
- French apostrophes escaped via `&apos;`.
- Lint: clean (0 errors, 0 warnings) after removing an unused `@next/next/no-img-element` eslint-disable directive (rule not enabled in this project).
- Dev server compiling successfully per `dev.log`.

### Stage Summary
HomePage is complete, lint-clean, and ready for the page router to mount when `currentView === 'home'`. No issues encountered.
