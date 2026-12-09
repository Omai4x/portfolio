export type Role = {
  title: string;
  organization: string;
  period: string;
  description?: string;
};

export const experience: Role[] = [
  {
    title: "Lead Developer",
    organization: "Glitch & Gloom Studios",
    period: "2026 — Present",
    description:
      "Leading development across the studio's client and product work: architecture, code review and shipping web and mobile apps end to end.",
  },
  {
    title: "Founder & Creative Developer",
    organization: "Design by Neo",
    period: "Sep 2025 — Present",
    description:
      "Built and run a branding agency offering logos, flyers and full design packages, plus websites and landing pages for small businesses and startups.",
  },
  {
    title: "Freelance Web Developer & Graphic Designer",
    organization: "Independent",
    period: "2023 — 2026",
    description:
      "Designed and built portfolio sites, e-commerce platforms and dashboards, and branding for clients in education, tech and e-commerce across time zones.",
  },
  {
    title: "ICT Officer / IT Student",
    organization: "Nigerian Shippers' Council · Apapa, Lagos",
    period: "2023 — 2025",
  },
];

export const education: Role[] = [
  {
    title: "Diploma in Cyber and Cloud Security",
    organization: "Transformation College of Business & Technology",
    period: "Apr — Jun 2026",
    description: "In partnership with Panoramic Synergy Enterprises Ltd.",
  },
  {
    title: "B.Sc. Computer Science",
    organization: "St Salomon University · Cotonou, Benin",
    period: "2022 — 2025",
    description: "Software engineering, data structures, algorithms and human–computer interaction.",
  },
];

export const certifications = [
  "CCNA — Cisco Networking",
  "Responsive Web Design — freeCodeCamp",
  "Practical Cybersecurity Bootcamp — GoTechAfrica",
  "Graphic Design Specialization — Phoenix Foundation",
];

export const languages = ["English (fluent)", "French (fluent)", "Igbo (native)"];
