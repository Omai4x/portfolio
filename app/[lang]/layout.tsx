import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Loader, NavProgress } from "@/components/loader";
import { site } from "@/lib/site";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import "../globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} · ${t.meta.role}`, template: `%s · ${site.name}` },
    description: t.meta.description,
    authors: [{ name: site.name }],
    alternates: { canonical: `/${lang}`, languages: { en: "/en", fr: "/fr" } },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      title: `${site.name} · ${t.meta.role}`,
      description: t.meta.description,
      images: ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0d" },
    { media: "(prefers-color-scheme: light)", color: "#f4f3ef" },
  ],
};

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    email: `mailto:${site.email}`,
    jobTitle: t.meta.role,
    image: `${site.url}${site.portrait}`,
    sameAs: [site.github, site.linkedin],
    knowsLanguage: ["en", "fr", "ig"],
    alumniOf: "St Salomon University",
    founder: { "@type": "Organization", name: "NeoWeb Services" },
  };

  return (
    <html lang={lang} suppressHydrationWarning className={`${geist.variable} ${mono.variable} ${bricolage.variable}`}>
      <body>
        <Providers>
          <Loader t={t} />
          <NavProgress />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
          >
            Skip to content
          </a>
          <Header lang={lang} t={t} />
          <main id="main">{children}</main>
          <Footer lang={lang} t={t} />
        </Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </body>
    </html>
  );
}
