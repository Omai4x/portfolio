import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { ProjectLogo } from "@/components/project-logo";
import { Reveal } from "@/components/reveal";
import { ContactCta } from "@/components/sections/contact";
import { articles, readingMinutes } from "@/lib/articles";
import { getProject } from "@/lib/projects";
import { href } from "@/lib/i18n";
import { pageMeta, resolveLang, type LangParams } from "@/lib/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await resolveLang(params);
  return pageMeta(lang, "/articles", t.pages.articles.title, t.pages.articles.intro);
}

export default async function ArticlesPage({ params }: LangParams) {
  const { lang, t } = await resolveLang(params);
  const a = t.pages.articles;
  const date = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <PageHeader tag={`${a.title} · ${articles.length}`} title={a.heading} muted={a.headingMuted} intro={a.intro}>
        {a.englishNote && <p className="tag mt-6">{a.englishNote}</p>}
      </PageHeader>
      <section className="section">
        <ol className="container-page border-b border-line">
          {articles.map((post, i) => {
            const project = getProject(lang, post.project);
            return (
              <Reveal key={post.slug} delay={i * 0.06}>
                <li className="border-t border-line">
                  <Link
                    href={href(lang, `/articles/${post.slug}`)}
                    className="group grid gap-5 py-10 sm:grid-cols-[auto_1fr_auto] sm:items-start sm:gap-8"
                  >
                    {project && <ProjectLogo project={project} size={64} />}
                    <span>
                      <span className="tag">
                        {date.format(new Date(post.date))} · {readingMinutes(post)} {a.minutes}
                      </span>
                      <span className="mt-3 block font-display text-[clamp(1.5rem,3vw,2.4rem)] leading-[1.08] font-semibold tracking-tight transition-colors group-hover:text-accent">
                        {post.title}
                      </span>
                      <span className="mt-3 block max-w-[60ch] text-fg-2">{post.description}</span>
                      <span className="mt-4 flex flex-wrap gap-1.5">
                        {post.tags.map((tag) => (
                          <span key={tag} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                            {tag}
                          </span>
                        ))}
                      </span>
                    </span>
                    <span className="hidden h-12 w-12 place-items-center rounded-full border border-line transition-all duration-300 group-hover:border-fg group-hover:bg-fg group-hover:text-bg sm:grid">
                      <ArrowUpRight size={18} />
                    </span>
                  </Link>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </section>
      <ContactCta lang={lang} t={t} />
    </>
  );
}
