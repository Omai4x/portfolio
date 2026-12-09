import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { nav, site } from "@/lib/site";
import { locales } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = ["", ...nav.map((n) => n.path), ...projects.map((p) => `/work/${p.slug}`)];
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${site.url}/${lang}${path}`,
      lastModified: now,
      changeFrequency: path.startsWith("/work/") ? ("monthly" as const) : ("weekly" as const),
      priority: path === "" ? 1 : path === "/about" ? 0.9 : path.startsWith("/work/") ? 0.6 : 0.8,
      alternates: {
        languages: { ...Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`])), "x-default": `${site.url}/en${path}` },
      },
      ...(path === "" || path === "/about" ? { images: [`${site.url}${site.portrait}`] } : {}),
    })),
  );
}
