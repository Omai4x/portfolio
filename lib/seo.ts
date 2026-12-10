import { company, site, studio, techlix } from "./site";
import { certifications, education, languages } from "./experience";
import type { Dictionary, Locale } from "./i18n";
import type { Project } from "./projects";

const personId = () => `${site.url}/#person`;
const websiteId = () => `${site.url}/#website`;
const orgId = (key: string) => `${site.url}/#org-${key}`;

/** The organizations Emmanuel founded or works for, each with a stable id. */
export function organizationsLd() {
  return [
    {
      "@type": "Organization",
      "@id": orgId("neoweb"),
      name: company.name,
      description: company.description,
      logo: `${site.url}${company.logo}`,
      url: `${site.url}/en/services`,
      founder: { "@id": personId() },
      address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.country },
      areaServed: ["Benin", "Nigeria", "Worldwide"],
    },
    { "@type": "Organization", "@id": orgId("techlix"), name: techlix.name, url: techlix.url },
    { "@type": "Organization", "@id": orgId("studio"), name: studio.name, url: studio.url, description: studio.description.split(". ")[0] + "." },
  ];
}

/** Who Emmanuel is, for search engines (schema.org). */
export function personLd(lang: Locale, t: Dictionary) {
  return {
    "@type": "Person",
    "@id": personId(),
    name: site.name,
    givenName: "Emmanuel",
    familyName: "Okechukwu",
    alternateName: site.alternateNames,
    url: `${site.url}/${lang}`,
    image: `${site.url}${site.portrait}`,
    email: `mailto:${site.email}`,
    jobTitle: t.meta.role,
    description: t.meta.description,
    disambiguatingDescription: site.disambiguation,
    mainEntityOfPage: `${site.url}/${lang}/about`,
    address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.country },
    homeLocation: { "@type": "Place", name: "Cotonou, Benin" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "St Salomon University", address: "Cotonou, Benin" },
    worksFor: [{ "@id": orgId("neoweb") }, { "@id": orgId("techlix") }, { "@id": orgId("studio") }],
    hasOccupation: {
      "@type": "Occupation",
      name: "Full-Stack Developer",
      occupationLocation: { "@type": "City", name: "Cotonou, Benin" },
      skills: "Web development, mobile app development, UI/UX design, e-commerce, cybersecurity",
    },
    hasCredential: [
      ...education.en.map((e) => ({ "@type": "EducationalOccupationalCredential", name: e.title, recognizedBy: { "@type": "Organization", name: e.organization } })),
      ...certifications.map((c) => ({ "@type": "EducationalOccupationalCredential", name: c })),
    ],
    makesOffer: t.capabilities.map((c) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: c.title, description: c.body, areaServed: ["Benin", "Nigeria", "Worldwide"] },
    })),
    knowsAbout: [
      "Full-stack development",
      "Web development",
      "Mobile app development",
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "React Native",
      "Kotlin",
      "UI/UX design",
      "Cybersecurity",
    ],
    knowsLanguage: languages.en.map((l) => l.replace(/ \(.*\)$/, "")),
    sameAs: [...site.profiles],
  };
}

/** The site itself, linked to its author. */
export function websiteLd(lang: Locale) {
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    url: site.url,
    name: `${site.name} · Emmanuel.Dev`,
    alternateName: site.alternateNames,
    inLanguage: lang === "fr" ? "fr-FR" : "en-US",
    author: { "@id": personId() },
    publisher: { "@id": personId() },
  };
}

/** Home → … breadcrumb trail. */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}

/** A portfolio project. */
export function projectLd(lang: Locale, p: Project) {
  return {
    "@type": "CreativeWork",
    name: p.title,
    description: p.summary,
    url: `${site.url}/${lang}/work/${p.slug}`,
    dateCreated: String(p.year),
    creator: { "@id": personId() },
    keywords: p.stack.join(", "),
    ...(p.image ? { image: `${site.url}${p.image}` } : {}),
    ...(p.live ? { sameAs: p.live } : {}),
  };
}

/** Wrap one or more nodes as a JSON-LD script body. */
export function ld(...nodes: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
}

/** Frequently asked questions, mirrored from the visible FAQ. */
export function faqLd(faq: readonly { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
