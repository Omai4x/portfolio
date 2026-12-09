import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Experience } from "@/components/sections/experience";
import { ContactCta } from "@/components/sections/contact";
import { site } from "@/lib/site";
import { pageMeta, resolveLang, type LangParams } from "@/lib/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "/experience", t.pages.experience.title, t.meta.description);
}

export default async function ExperiencePage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  const p = t.pages.experience;
  return (
    <>
      <PageHeader tag={p.title} title={p.heading} muted={p.headingMuted}>
        <a href={site.resume} download className="pill pill-line mt-8">
          {t.cta.resume}
        </a>
      </PageHeader>
      <Experience lang={lang} t={t} />
      <ContactCta lang={lang} t={t} />
    </>
  );
}
