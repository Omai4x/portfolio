import type { Locale } from "./i18n";

export type Role = {
  title: string;
  organization: string;
  period: string;
  description?: string;
};

type Localized<T> = Record<Locale, T>;

export const experience: Localized<Role[]> = {
  en: [
    {
      title: "Founder",
      organization: "NeoWeb Services · Cotonou",
      period: "2026 – Present",
      description:
        "Fast, mobile-first websites and apps for restaurants, hotels, clinics, schools, salons and shops in Benin, with a free preview of the site before the client pays.",
    },
    {
      title: "Principal Senior Developer & Project Manager",
      organization: "Techlix Inc",
      period: "2026 – Present",
      description:
        "Leading development across Techlix Inc's ventures: the company site and its content dashboard, the MechandMe roadside-assistance app, and the studio's games.",
    },
    {
      title: "Lead Developer",
      organization: "Glitch & Gloom Studios",
      period: "2026 – Present",
      description:
        "Lead developer at Techlix Inc's game studio in Lagos: games rooted in West African folklore, playable on Windows and in the browser.",
    },
    {
      title: "Founder & Creative Developer",
      organization: "Design by Neo",
      period: "Sep 2025 – Present",
      description:
        "A branding studio offering logos, flyers and full design packages, plus websites and landing pages for small businesses and startups.",
    },
    {
      title: "Freelance Web Developer & Graphic Designer",
      organization: "Independent",
      period: "2023 – 2026",
      description:
        "Portfolio sites, e-commerce platforms, dashboards and branding for clients in education, tech and e-commerce across time zones.",
    },
    { title: "ICT Officer / IT Student", organization: "Nigerian Shippers' Council · Apapa, Lagos", period: "2023 – 2025" },
  ],
  fr: [
    {
      title: "Fondateur",
      organization: "NeoWeb Services · Cotonou",
      period: "2026 – Aujourd'hui",
      description:
        "Sites web et applis rapides, pensés pour le mobile, pour les restaurants, hôtels, cliniques, écoles, salons et boutiques au Bénin, avec un aperçu gratuit du site avant tout paiement.",
    },
    {
      title: "Développeur senior principal et chef de projet",
      organization: "Techlix Inc",
      period: "2026 – Aujourd'hui",
      description:
        "Je dirige le développement des activités de Techlix Inc : le site de l'entreprise et son tableau de gestion, l'appli d'assistance routière MechandMe et les jeux du studio.",
    },
    {
      title: "Développeur principal",
      organization: "Glitch & Gloom Studios",
      period: "2026 – Aujourd'hui",
      description:
        "Développeur principal du studio de jeux de Techlix Inc à Lagos : des jeux inspirés du folklore ouest-africain, jouables sur Windows et dans le navigateur.",
    },
    {
      title: "Fondateur & développeur créatif",
      organization: "Design by Neo",
      period: "Sept. 2025 – Aujourd'hui",
      description:
        "Un studio d'identité visuelle : logos, flyers et packs de design complets, ainsi que des sites et pages d'atterrissage pour petites entreprises et startups.",
    },
    {
      title: "Développeur web & graphiste freelance",
      organization: "Indépendant",
      period: "2023 – 2026",
      description:
        "Sites portfolio, plateformes e-commerce, tableaux de bord et identités visuelles pour des clients de l'éducation, de la tech et du e-commerce, sur plusieurs fuseaux horaires.",
    },
    { title: "Chargé TIC / stagiaire informatique", organization: "Conseil nigérian des chargeurs · Apapa, Lagos", period: "2023 – 2025" },
  ],
};

export const education: Localized<Role[]> = {
  en: [
    {
      title: "Diploma in Cyber and Cloud Security",
      organization: "Transformation College of Business & Technology",
      period: "Apr – Jun 2026",
    },
    { title: "B.Sc. Computer Science", organization: "St Salomon University · Cotonou, Benin", period: "2022 – 2025" },
  ],
  fr: [
    {
      title: "Diplôme en cybersécurité et sécurité du cloud",
      organization: "Transformation College of Business & Technology",
      period: "Avr. – Juin 2026",
    },
    { title: "Licence en informatique", organization: "Université St Salomon · Cotonou, Bénin", period: "2022 – 2025" },
  ],
};

export const certifications = [
  "CCNA · Cisco Networking",
  "Responsive Web Design · freeCodeCamp",
  "Practical Cybersecurity Bootcamp · GoTechAfrica",
  "Graphic Design Specialization · Phoenix Foundation",
];

export const languages: Localized<string[]> = {
  en: ["English (fluent)", "French (fluent)", "Igbo (native)"],
  fr: ["Anglais (courant)", "Français (courant)", "Igbo (langue maternelle)"],
};
