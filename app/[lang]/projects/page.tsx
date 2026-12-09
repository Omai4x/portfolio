import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ProjectIndex } from "@/components/sections/project-index";
import { ContactCta } from "@/components/sections/contact";
import { getProjects } from "@/lib/projects";
import { pageMeta, resolveLang, type LangParams } from "@/lib/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "/projects", t.pages.projects.title, t.pages.projects.intro);
}

export default async function ProjectsPage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  const p = t.pages.projects;
  return (
    <>
      <PageHeader tag={`${p.title} · ${getProjects(lang).length}`} title={p.heading} intro={p.intro} />
      <ProjectIndex lang={lang} t={t} />
      <ContactCta lang={lang} t={t} />
    </>
  );
}
