import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, locales, type Locale } from "./i18n";
import { site } from "./site";

export type LangParams = { params: Promise<{ lang: string }> };

/** Read and validate the locale from route params. */
export async function resolveLang(params: LangParams["params"]) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang: lang as Locale, t: getDictionary(lang) };
}

/** Title, description, social cards and language alternates for a page at `path` (e.g. "/work"). */
export function pageMeta(lang: Locale, path: string, title: string, description?: string, image?: string): Metadata {
  const url = `/${lang}${path}`;
  const images = [{ url: image ?? "/opengraph-image", width: image ? undefined : 1200, height: image ? undefined : 630, alt: title }];
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])), "x-default": `/en${path}` },
    },
    openGraph: {
      type: "website",
      url,
      siteName: "Emmanuel.Dev",
      locale: lang === "fr" ? "fr_FR" : "en_US",
      title: `${title} · ${site.name}`,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title: `${title} · ${site.name}`, description, images: images.map((i) => i.url) },
  };
}
