import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Contact } from "@/components/sections/contact";
import { pageMeta, resolveLang, type LangParams } from "@/lib/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "/contact", t.pages.contact.title, t.pages.contact.intro);
}

export default async function ContactPage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  const p = t.pages.contact;
  return (
    <>
      <PageHeader tag={p.title} title={p.heading} muted={p.headingMuted} intro={p.intro} />
      <Contact lang={lang} t={t} />
    </>
  );
}
