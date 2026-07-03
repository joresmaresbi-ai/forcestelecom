import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "FORCE TELECOMS - L'Entreprise de l'Expertise",
  description:
    "Entreprise de télécommunications spécialisée dans la sécurité électronique, le réseau informatique et les télécommunications. Sécurité · Réseaux · Télécommunications.",
  keywords: [
    "FORCE TELECOMS",
    "sécurité électronique",
    "réseau informatique",
    "télécommunications",
    "vidéosurveillance",
    "Cisco",
    "Mikrotik",
    "serveurs",
    "Cameroun",
  ],
  authors: [{ name: "FORCE TELECOMS" }],
  icons: {
    icon: "/fp-logo.jpg",
  },
  openGraph: {
    title: "FORCE TELECOMS - L'Entreprise de l'Expertise",
    description:
      "Sécurité · Réseaux · Télécommunications. Nous vous accompagnons dans vos projets technologiques du début à la fin.",
    siteName: "FORCE TELECOMS",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${oswald.variable} antialiased font-sans`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
