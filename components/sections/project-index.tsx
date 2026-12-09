import Link from "next/link";
import { categories, getProjects } from "@/lib/projects";
import { href, type Dictionary, type Locale } from "@/lib/i18n";
import { ProjectLogo } from "@/components/project-logo";
import { StatusDot } from "@/components/status";
import { Reveal } from "@/components/reveal";

/** Every project, grouped by kind, as a four-column directory. */
export function ProjectIndex({ lang, t }: { lang: Locale; t: Dictionary }) {
  const projects = getProjects(lang);
  return (
    <section className="section">
      <div className="container-page">
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, ci) => {
            const items = projects.filter((p) => p.category === cat);
            return (
              <Reveal key={cat} delay={ci * 0.06}>
                <div className="border-t-2 border-fg pt-4">
                  <div className="flex items-baseline justify-between">
                    <h2 className="text-[1.5rem]">{t.category[cat]}</h2>
                    <span className="font-mono text-sm text-muted">{String(items.length).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-2 min-h-[2.8em] text-sm text-muted">{t.categoryBlurb[cat]}</p>
                  <ul className="mt-5">
                    {items.map((p) => (
                      <li key={p.slug} className="border-t border-line">
                        <Link href={href(lang, `/work/${p.slug}`)} className="group flex items-center gap-3 py-3.5">
                          <ProjectLogo project={p} size={36} />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-medium transition-colors group-hover:text-accent">{p.title}</span>
                            <span className="flex items-center gap-2 text-xs text-muted">
                              {p.year} <StatusDot status={p.status} label={t.status[p.status]} />
                            </span>
                          </span>
                          <span className="text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-fg" aria-hidden="true">
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
