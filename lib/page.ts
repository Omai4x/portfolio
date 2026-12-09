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

/** Title, description and per-language alternates for a page at `path` (e.g. "/work"). */
export function pageMeta(lang: Locale, path: string, title: string, description?: string): Metadata {
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
    },
    openGraph: { title, description },
  };
}
