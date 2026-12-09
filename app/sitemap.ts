import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { nav, site } from "@/lib/site";
import { locales } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...nav.map((n) => n.path), ...projects.map((p) => `/work/${p.slug}`)];
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${site.url}/${lang}${path}`,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`])) },
      priority: path === "" ? 1 : path.startsWith("/work/") ? 0.6 : 0.8,
    })),
  );
}
