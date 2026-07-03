/* ====================================================================
   FORCE TELECOMS — Données centralisées du site
   ==================================================================== */

export type PageView =
  | "home"
  | "services"
  | "blog"
  | "formations"
  | "about"
  | "contact";

export type BlogCategory =
  | "securite"
  | "reseau"
  | "serveur"
  | "embarque";

export interface BlogArticle {
  id: number;
  videoId: string;
  title: string;
  description: string;
  category: BlogCategory;
  categoryLabel: string;
  icon: string;
  date: string;
}

export interface ServiceItem {
  number: string;
  label: string;
  title: string;
  icon: string;
  decorativeIcon: string;
  description: string;
  features: string[];
}

export interface NavItem {
  label: string;
  view: PageView;
}

/* -------------------- NAVIGATION -------------------- */
export const NAV_ITEMS: NavItem[] = [
  { label: "Accueil", view: "home" },
  { label: "Services", view: "services" },
  { label: "Blog", view: "blog" },
  { label: "Formations", view: "formations" },
  { label: "À Propos", view: "about" },
  { label: "Contact", view: "contact" },
];

/* -------------------- RÉSEAUX SOCIAUX -------------------- */
export const SOCIAL_LINKS = {
  youtube: "http://www.youtube.com/@forcetelecoms237",
  telegram: "https://t.me/forcetelecoms",
  whatsappChannel: "https://whatsapp.com/channel/0029VaKn3QcLSmbRnALJfe21",
  whatsappDirect: "https://wa.me/237698414093",
  facebook: "http://www.facebook.com/@forcetelecoms237",
  tiktok: "http://www.tiktok.com/@forcetelecoms00237",
  maps: "https://maps.app.goo.gl/zvngUfsgnNRmVDGS6",
} as const;

export const PHONE_WHATSAPP = "+237 698 414 093";

/* -------------------- LOGO -------------------- */
export const LOGO_SRC = "/fp-logo.jpg";

/* -------------------- BLOG : 10 ARTICLES -------------------- */
export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 1,
    videoId: "F7oHzs_H8Fo",
    title: "Configuration Système de Vidéosurveillance IP Complet",
    description:
      "Dans ce tutoriel, nous configurons un système de vidéosurveillance IP de A à Z : choix des caméras, configuration NVR, accès à distance, détection de mouvement et notifications sur mobile.",
    category: "securite",
    categoryLabel: "Sécurité Électronique",
    icon: "mdi:cctv",
    date: "2025",
  },
  {
    id: 2,
    videoId: "OmFddPJQlfY",
    title: "Configuration Routeur Cisco - VLAN et Inter-VLAN Routing",
    description:
      "Apprenez à configurer des VLANs sur un routeur Cisco, le routage inter-VLAN, la segmentation du réseau et les bonnes pratiques de sécurité sur équipements Cisco.",
    category: "reseau",
    categoryLabel: "Réseau Informatique",
    icon: "mdi:router-wireless",
    date: "2025",
  },
  {
    id: 3,
    videoId: "pPU9cBFFDk0",
    title: "Mikrotik - Configuration Firewall et Sécurité Réseau",
    description:
      "Configuration avancée du firewall Mikrotik : règles de filtrage, protection contre les attaques, port forwarding, NAT et sécurisation complète du routeur.",
    category: "reseau",
    categoryLabel: "Réseau Informatique",
    icon: "mdi:router-wireless",
    date: "2025",
  },
  {
    id: 4,
    videoId: "zAm5fhQ_qCU",
    title: "Installation et Configuration Serveur Windows Server",
    description:
      "Guide complet d'installation de Windows Server : rôle AD DS, configuration du DNS, DHCP, GPO et gestion des utilisateurs dans un environnement domaine.",
    category: "serveur",
    categoryLabel: "Serveurs",
    icon: "mdi:server",
    date: "2025",
  },
  {
    id: 5,
    videoId: "hEng3FSw794",
    title: "Configuration Contrôle d'Accès Biométrique",
    description:
      "Installation et paramétrage d'un système de contrôle d'accès biométrique : lecteur d'empreintes, gestion des badges, horaires d'accès et intégration avec la vidéosurveillance.",
    category: "securite",
    categoryLabel: "Sécurité Électronique",
    icon: "mdi:fingerprint",
    date: "2025",
  },
  {
    id: 6,
    videoId: "tcVUTt1YPPg",
    title: "TP-Link - Configuration VPN Site à Site",
    description:
      "Mise en place d'un tunnel VPN site à site entre deux routeurs TP-Link : configuration IPsec, paramétrage des sous-réseaux distants et tests de connectivité.",
    category: "reseau",
    categoryLabel: "Réseau Informatique",
    icon: "mdi:vpn",
    date: "2025",
  },
  {
    id: 7,
    videoId: "qZibscfHT8U",
    title: "Serveur Linux - Installation et Configuration Initiale",
    description:
      "Premiers pas avec un serveur Linux : installation d'Ubuntu Server, configuration SSH, mise à jour du système, pare-feu UFW et durcissement de sécurité.",
    category: "serveur",
    categoryLabel: "Serveurs",
    icon: "mdi:linux",
    date: "2025",
  },
  {
    id: 8,
    videoId: "EftwFhR5uXA",
    title: "Système d'Alarme Anti-Intrusion - Configuration Complète",
    description:
      "Configuration d'un système d'alarme anti-intrusion : câblage des détecteurs, paramétrage de la centrale, zones de détection, scénarios et notification à distance.",
    category: "securite",
    categoryLabel: "Sécurité Électronique",
    icon: "mdi:alarm-bell",
    date: "2025",
  },
  {
    id: 9,
    videoId: "tErgJ1oB8Is",
    title: "Raspberry Pi - Projet IoT de Surveillance",
    description:
      "Utilisation du Raspberry Pi comme système de surveillance IoT : installation de l'OS, configuration de la caméra, détection de mouvement et envoi d'alertes.",
    category: "embarque",
    categoryLabel: "Systèmes Embarqués",
    icon: "mdi:chip",
    date: "2025",
  },
  {
    id: 10,
    videoId: "RCY1vb2Gerw",
    title: "Mikrotik - Configuration Hotspot et Gestion des Utilisateurs",
    description:
      "Création d'un portail captif Mikrotik : configuration du Hotspot, gestion des utilisateurs, profils de bande passante, page de login personnalisée et statistiques.",
    category: "reseau",
    categoryLabel: "Réseau Informatique",
    icon: "mdi:router-wireless",
    date: "2025",
  },
];

export const BLOG_CATEGORIES: { key: BlogCategory | "all"; label: string; icon: string }[] = [
  { key: "all", label: "Tous", icon: "" },
  { key: "securite", label: "Sécurité", icon: "mdi:shield-lock" },
  { key: "reseau", label: "Réseaux", icon: "mdi:router-wireless" },
  { key: "serveur", label: "Serveurs", icon: "mdi:server" },
  { key: "embarque", label: "Embarqués", icon: "mdi:chip" },
];

/* -------------------- SERVICES : 4 BLOCS -------------------- */
export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    label: "Sécurité",
    title: "Sécurité Électronique",
    icon: "mdi:shield-lock",
    decorativeIcon: "mdi:cctv",
    description:
      "Nous concevons et configurons des systèmes de sécurité électronique complets pour protéger vos biens et vos personnes.",
    features: [
      "Vidéosurveillance (IP & Analogique)",
      "Contrôle d'accès biométrique & badge",
      "Systèmes d'alarme anti-intrusion",
      "Détection et extinction incendie",
      "Interphonie et visiophone",
    ],
  },
  {
    number: "02",
    label: "Réseaux",
    title: "Réseau Informatique",
    icon: "mdi:server-network",
    decorativeIcon: "mdi:router-wireless",
    description:
      "Configuration et optimisation de vos infrastructures réseau pour une connectivité fiable et performante.",
    features: [
      "Routeurs Cisco (configuration avancée)",
      "Routeurs Mikrotik (RouterOS)",
      "Routeurs TP-Link & autres marques",
      "VLAN, VPN, QoS, Firewall",
      "Câblage structuré & fibre optique",
    ],
  },
  {
    number: "03",
    label: "Serveurs",
    title: "Administration Serveurs",
    icon: "mdi:server",
    decorativeIcon: "mdi:server-security",
    description:
      "Installation, configuration et administration de serveurs et postes de travail pour une infrastructure IT robuste.",
    features: [
      "Serveurs Windows Server (AD, DNS, DHCP, GPO)",
      "Serveurs Linux (Ubuntu, Debian, CentOS)",
      "Virtualisation (VMware, Proxmox)",
      "Services réseau (NAS, Cloud, Backup)",
      "Postes de travail Windows & Linux",
    ],
  },
  {
    number: "04",
    label: "Embarqués",
    title: "Systèmes Embarqués",
    icon: "mdi:chip",
    decorativeIcon: "mdi:memory",
    description:
      "Développement et configuration de solutions embarquées pour l'Internet des Objets et l'automatisation.",
    features: [
      "Raspberry Pi & Arduino",
      "Solutions IoT sur mesure",
      "Automatisation industrielle",
      "Domotique & Smart Building",
    ],
  },
];

/* -------------------- DOMAINES D'EXPERTISE (Accueil) -------------------- */
export const EXPERTISE_DOMAINS = [
  {
    icon: "mdi:shield-lock",
    title: "Sécurité Électronique",
    description:
      "Configuration de systèmes de vidéosurveillance, contrôle d'accès, alarmes anti-intrusion et détection incendie.",
  },
  {
    icon: "mdi:server-network",
    title: "Réseau Informatique",
    description:
      "Configuration de routeurs Cisco, Mikrotik, TP-Link. Administration serveurs Windows et Linux.",
  },
  {
    icon: "mdi:chip",
    title: "Systèmes Embarqués",
    description:
      "Configuration de systèmes embarqués, IoT, automatisation et solutions technologiques sur mesure.",
  },
];

/* -------------------- STATS HERO -------------------- */
export const HERO_STATS = [
  { value: "500", suffix: "+", label: "Projets Réalisés" },
  { value: "10", suffix: "+", label: "Ans d'Expérience" },
  { value: "24", suffix: "/7", label: "Support Client" },
  { value: "Mondial", suffix: "", label: "Rayonnement" },
];

/* -------------------- SUJETS DE FORMATION -------------------- */
export const FORMATION_TOPICS = [
  {
    icon: "mdi:cctv",
    color: "text-blue-400",
    title: "Sécurité Électronique",
    description: "Vidéosurveillance, alarmes, contrôle d'accès",
  },
  {
    icon: "mdi:router-wireless",
    color: "text-blue-400",
    title: "Routeurs Cisco",
    description: "IOS, ACL, NAT, VPN, routage avancé",
  },
  {
    icon: "mdi:router-wireless",
    color: "text-cyan-400",
    title: "Routeurs Mikrotik",
    description: "RouterOS, Firewall, Queue, Hotspot",
  },
  {
    icon: "mdi:router-wireless",
    color: "text-green-400",
    title: "Routeurs TP-Link",
    description: "Configuration, VPN, gestion réseau",
  },
  {
    icon: "mdi:windows",
    color: "text-blue-500",
    title: "Serveurs Windows",
    description: "AD, DNS, DHCP, GPO, Hyper-V",
  },
  {
    icon: "mdi:linux",
    color: "text-orange-400",
    title: "Serveurs Linux",
    description: "Ubuntu, Debian, CentOS, shell",
  },
];

/* -------------------- VALEURS (À Propos) -------------------- */
export const VALUES = [
  {
    icon: "mdi:star-four-points",
    title: "Excellence",
    description: "Nous visons la perfection dans chaque projet et chaque tutoriel.",
  },
  {
    icon: "mdi:handshake",
    title: "Engagement",
    description: "Du début à la fin, nous sommes à vos côtés.",
  },
  {
    icon: "mdi:school",
    title: "Partage",
    description: "Nous croyons au partage gratuit des connaissances.",
  },
  {
    icon: "mdi:earth",
    title: "Accessibilité",
    description: "Nos services sont accessibles partout dans le monde.",
  },
];

/* -------------------- POURQUOI NOUS CHOISIR -------------------- */
export const WHY_CHOOSE_US = [
  {
    title: "Expertise Multi-marques",
    description: "Cisco, Mikrotik, TP-Link, Hikvision, Dahua et bien d'autres.",
  },
  {
    title: "Accompagnement Complet",
    description: "De la conception à la maintenance, nous gérons tout.",
  },
  {
    title: "Support International",
    description: "Interventions à distance partout dans le monde.",
  },
  {
    title: "Contenu Éducatif Gratuit",
    description: "Des centaines de vidéos pour monter en compétences.",
  },
];

/* -------------------- COORDONNÉES CONTACT -------------------- */
export const CONTACT_CHANNELS = [
  {
    href: SOCIAL_LINKS.whatsappDirect,
    icon: "mdi:whatsapp",
    iconBg: "bg-green-600/10",
    label: "WhatsApp (Principal)",
    value: PHONE_WHATSAPP,
    cardClass: "bg-green-600/5 border-green-500/20 hover:bg-green-600/10",
    iconColor: "text-green-400",
    labelColor: "text-green-400",
  },
  {
    href: SOCIAL_LINKS.youtube,
    icon: "mdi:youtube",
    iconBg: "bg-red-600/10",
    label: "Chaîne YouTube",
    value: "@forcetelecoms237",
    cardClass: "bg-red-600/5 border-red-500/20 hover:bg-red-600/10",
    iconColor: "text-red-400",
    labelColor: "text-red-400",
  },
  {
    href: SOCIAL_LINKS.telegram,
    icon: "mdi:telegram",
    iconBg: "bg-sky-600/10",
    label: "Canal Telegram",
    value: "@forcetelecoms",
    cardClass: "bg-sky-600/5 border-sky-500/20 hover:bg-sky-600/10",
    iconColor: "text-sky-400",
    labelColor: "text-sky-400",
  },
  {
    href: SOCIAL_LINKS.whatsappChannel,
    icon: "mdi:whatsapp",
    iconBg: "bg-green-600/10",
    label: "Chaîne WhatsApp",
    value: "FORCE TELECOMS Channel",
    cardClass: "bg-green-600/5 border-green-500/15 hover:bg-green-600/10",
    iconColor: "text-green-400",
    labelColor: "text-green-400",
  },
  {
    href: SOCIAL_LINKS.facebook,
    icon: "mdi:facebook",
    iconBg: "bg-blue-600/10",
    label: "Page Facebook",
    value: "@forcetelecoms237",
    cardClass: "bg-blue-600/5 border-blue-500/20 hover:bg-blue-600/10",
    iconColor: "text-blue-400",
    labelColor: "text-blue-400",
  },
  {
    href: SOCIAL_LINKS.tiktok,
    icon: "ic:baseline-tiktok",
    iconBg: "bg-white/5",
    label: "TikTok",
    value: "@forcetelecoms00237",
    cardClass: "bg-white/[0.02] border-white/[0.08] hover:bg-white/[0.05]",
    iconColor: "text-white",
    labelColor: "text-neutral-400",
  },
];

/* -------------------- SERVICES POUR LE FORMULAIRE -------------------- */
export const CONTACT_SERVICE_OPTIONS = [
  "Sécurité Électronique",
  "Réseau Informatique",
  "Administration Serveurs",
  "Systèmes Embarqués",
  "Formation / Conseil",
  "Autre",
];
