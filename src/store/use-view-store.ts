"use client";

import { create } from "zustand";
import type { PageView } from "@/lib/site-data";

interface ViewState {
  currentView: PageView;
  setView: (view: PageView) => void;
}

export const useViewStore = create<ViewState>((set) => ({
  currentView: "home",
  setView: (view) => {
    set({ currentView: view });
    // Sync URL hash for shareability
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${view}`);
      // Scroll to top on view change
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  },
}));

/**
 * Initialise le store depuis le hash de l'URL au chargement côté client.
 */
export function initFromHash(): void {
  if (typeof window === "undefined") return;
  const hash = window.location.hash.replace("#", "");
  const validViews: PageView[] = [
    "home",
    "services",
    "blog",
    "formations",
    "about",
    "contact",
  ];
  if (validViews.includes(hash as PageView)) {
    useViewStore.setState({ currentView: hash as PageView });
  }
}
