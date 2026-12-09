import { company, site, studio, techlix } from "./site";
import { languages } from "./experience";
import type { Dictionary, Locale } from "./i18n";
import type { Project } from "./projects";

const personId = () => `${site.url}/#person`;
const websiteId = () => `${site.url}/#website`;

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
    address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.country },
    homeLocation: { "@type": "Place", name: "Cotonou, Benin" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "St Salomon University", address: "Cotonou, Benin" },
    worksFor: [
      { "@type": "Organization", name: company.name },
      { "@type": "Organization", name: techlix.name, url: techlix.url },
      { "@type": "Organization", name: studio.name, url: studio.url },
    ],
    founder: { "@type": "Organization", name: company.name },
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
    sameAs: [site.github, site.linkedin],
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
