"use client";

import { useEffect } from "react";
import { useViewStore, initFromHash } from "@/store/use-view-store";
import { SiteLayout } from "@/components/site/SiteLayout";
import { HomePage } from "@/components/site/pages/HomePage";
import { ServicesPage } from "@/components/site/pages/ServicesPage";
import { BlogPage } from "@/components/site/pages/BlogPage";
import { FormationsPage } from "@/components/site/pages/FormationsPage";
import { AboutPage } from "@/components/site/pages/AboutPage";
import { ContactPage } from "@/components/site/pages/ContactPage";

export default function Home() {
  const { currentView } = useViewStore();

  // Initialise la vue depuis le hash de l'URL au premier rendu côté client
  useEffect(() => {
    initFromHash();
  }, []);

  // Gère les boutons précédent/suivant du navigateur
  useEffect(() => {
    const handleHashChange = () => initFromHash();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const renderView = () => {
    switch (currentView) {
      case "services":
        return <ServicesPage />;
      case "blog":
        return <BlogPage />;
      case "formations":
        return <FormationsPage />;
      case "about":
        return <AboutPage />;
      case "contact":
        return <ContactPage />;
      case "home":
      default:
        return <HomePage />;
    }
  };

  return <SiteLayout key={currentView}>{renderView()}</SiteLayout>;
}
