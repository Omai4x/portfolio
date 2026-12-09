import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { FeaturedWork } from "@/components/sections/featured-work";
import { ContactCta } from "@/components/sections/contact";
import { pageMeta, resolveLang, type LangParams } from "@/lib/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "/work", t.pages.work.title, t.pages.work.intro);
}

export default async function WorkPage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  const p = t.pages.work;
  return (
    <>
      <PageHeader tag={p.title} title={p.heading} intro={p.intro} />
      <FeaturedWork lang={lang} t={t} />
      <ContactCta lang={lang} t={t} />
    </>
  );
}
