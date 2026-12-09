import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Services } from "@/components/sections/services";
import { ContactCta } from "@/components/sections/contact";
import { pageMeta, resolveLang, type LangParams } from "@/lib/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "/services", t.pages.services.title, t.pages.services.intro);
}

export default async function ServicesPage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  const p = t.pages.services;
  return (
    <>
      <PageHeader tag={p.title} title={p.heading} muted={p.headingMuted} intro={p.intro} />
      <Services t={t} />
      <ContactCta lang={lang} t={t} />
    </>
  );
}
