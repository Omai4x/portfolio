import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { getProject, getProjects, projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { href, locales } from "@/lib/i18n";
import { pageMeta, resolveLang } from "@/lib/page";
import { breadcrumbLd, ld, projectLd } from "@/lib/seo";
import { ProjectCover } from "@/components/project-cover";
import { ProjectLogo } from "@/components/project-logo";
import { StatusDot } from "@/components/status";
import { GithubIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { RevealMedia } from "@/components/reveal-media";

type Params = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const { lang } = await resolveLang(params);
  const project = getProject(lang, slug);
  if (!project) return {};
  // The share image comes from opengraph-image.tsx next to this page.
  const meta = pageMeta(lang, `/work/${slug}`, project.title, project.summary);
  delete meta.openGraph?.images;
  if (meta.twitter) delete meta.twitter.images;
  return meta;
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const { lang, t } = await resolveLang(params);
  const all = getProjects(lang);
  const project = all.find((p) => p.slug === slug);
  if (!project) notFound();

  const next = all[(all.indexOf(project) + 1) % all.length];
  const L = t.pages.project;
  const meta = [
    { k: L.year, v: project.year },
    { k: L.role, v: project.role },
    { k: L.type, v: t.category[project.category] },
  ];

  const jsonLd = ld(
    projectLd(lang, project),
    breadcrumbLd([
      { name: site.name, path: `/${lang}` },
      { name: t.nav.projects, path: `/${lang}/projects` },
      { name: project.title, path: `/${lang}/work/${project.slug}` },
    ]),
  );

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <header className="border-b border-line pt-36 pb-16 sm:pt-44">
        <div className="container-page">
          <Link href={href(lang, "/projects")} className="tag mb-10 inline-flex items-center gap-2 hover:text-fg">
            <ArrowLeft size={14} /> {t.cta.allProjects}
          </Link>
          <Reveal>
            <ProjectLogo project={project} size={72} />
            <h1 className="mt-7 text-[clamp(3rem,9vw,7rem)] leading-[0.92]">{project.title}</h1>
            <p className="mt-5 max-w-[52ch] text-[clamp(1.15rem,2vw,1.45rem)] text-fg-2">{project.summary}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <StatusDot status={project.status} label={t.status[project.status]} />
              {meta.map(({ k, v }) => (
                <span key={k}>
                  {k}: <span className="text-fg-2">{v}</span>
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" className="pill pill-solid">
                  {t.cta.visit} <ArrowUpRight size={16} />
                </a>
              )}
              {project.source && (
                <a href={project.source} target="_blank" rel="noreferrer" className="pill pill-line">
                  <GithubIcon size={15} /> {t.cta.source}
                </a>
              )}
              {!project.live && !project.source && (
                <a href={`mailto:${site.email}?subject=${encodeURIComponent(project.title)}`} className="pill pill-line">
                  {t.cta.ask} <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </header>

      <div className="container-page section">
        <RevealMedia>
          <ProjectCover project={project} priority altPrefix={t.ui.screenshotOf} sizes="(min-width: 1240px) 1176px, 100vw" />
        </RevealMedia>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <Reveal>
            <p className="tag">{L.overview}</p>
            <p className="lead mt-4">{project.overview}</p>
            <p className="tag mt-14">{L.highlights}</p>
            <ul className="mt-5 space-y-3">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-fg-2">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-elev-2 text-accent">
                    <Check size={14} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="panel p-7 sm:p-9">
              <p className="tag">{L.builtWith}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line bg-bg px-3 py-1 text-sm text-fg-2">
                    {s}
                  </li>
                ))}
              </ul>
              <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-line pt-6 text-sm">
                {meta.map(({ k, v }) => (
                  <div key={k}>
                    <dt className="text-muted">{k}</dt>
                    <dd className="mt-1 font-medium">{v}</dd>
                  </div>
                ))}
                <div>
                  <dt className="text-muted">{L.status}</dt>
                  <dd className="mt-1">
                    <StatusDot status={project.status} label={t.status[project.status]} />
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>

        <Link href={href(lang, `/work/${next.slug}`)} className="group panel panel-hover mt-20 flex items-center justify-between gap-6 p-6 sm:p-9">
          <span className="flex items-center gap-5">
            <ProjectLogo project={next} size={56} />
            <span>
              <span className="tag">{t.cta.next}</span>
              <span className="block font-display text-[clamp(1.6rem,4vw,2.6rem)] font-semibold tracking-tight">{next.title}</span>
            </span>
          </span>
          <ArrowRight size={28} className="shrink-0 text-muted transition-transform group-hover:translate-x-1.5 group-hover:text-fg" />
        </Link>
      </div>
    </article>
  );
}
