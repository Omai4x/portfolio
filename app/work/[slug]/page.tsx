import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/lib/projects";
import { ProjectCover } from "@/components/project-cover";
import { StatusDot } from "@/components/status";
import { GithubIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, images: project.image ? [project.image] : undefined },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.indexOf(project);
  const next = projects[(i + 1) % projects.length];

  const meta = [
    { k: "Year", v: project.year },
    { k: "Role", v: project.role },
    { k: "Type", v: project.category },
  ];

  return (
    <article className="container-page pt-10 pb-24">
      <Link href="/#work" className="label inline-flex items-center gap-2 hover:text-fg">
        <ArrowLeft size={13} /> All work
      </Link>

      <header className="mt-10 grid gap-8 md:grid-cols-12">
        <Reveal className="md:col-span-8">
          <h1 className="font-serif text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.02em]">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-muted">{project.summary}</p>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-4 md:pt-4">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
            {meta.map(({ k, v }) => (
              <div key={k}>
                <dt className="label">{k}</dt>
                <dd className="mt-1">{v}</dd>
              </div>
            ))}
            <div>
              <dt className="label">Status</dt>
              <dd className="mt-1">
                <StatusDot status={project.status} />
              </dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm text-bg hover:opacity-85"
              >
                Visit site <ArrowUpRight size={14} />
              </a>
            )}
            {project.source && (
              <a
                href={project.source}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm hover:bg-surface"
              >
                <GithubIcon size={14} /> Source
              </a>
            )}
          </div>
        </Reveal>
      </header>

      <Reveal delay={0.15}>
        <ProjectCover project={project} priority sizes="(min-width: 1200px) 1136px, 100vw" className="mt-14" />
      </Reveal>

      <div className="mt-16 grid gap-12 md:grid-cols-12">
        <section className="md:col-span-7">
          <h2 className="label">Overview</h2>
          <p className="mt-4 text-lg leading-relaxed">{project.overview}</p>
          <h2 className="label mt-12">Highlights</h2>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 leading-relaxed">
                <span className="mt-2.5 h-1 w-3 shrink-0 bg-accent" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        </section>
        <aside className="md:col-span-4 md:col-start-9">
          <h2 className="label">Stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li key={s} className="rounded-full border border-line px-3 py-1 text-sm">
                {s}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <Link href={`/work/${next.slug}`} className="group mt-24 block border-t border-line pt-6">
        <p className="label">Next project</p>
        <p className="mt-3 flex items-center gap-3 font-serif text-4xl tracking-tight md:text-6xl">
          {next.title}
          <ArrowRight className="h-[0.6em] w-[0.6em] transition-transform group-hover:translate-x-2" />
        </p>
      </Link>
    </article>
  );
}
