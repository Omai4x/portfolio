import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProjectLogo } from "@/components/project-logo";
import { Reveal } from "@/components/reveal";
import { RevealText } from "@/components/reveal-text";
import { ContactCta } from "@/components/sections/contact";
import { articles, getArticle, readingMinutes, type Block } from "@/lib/articles";
import { getProject } from "@/lib/projects";
import { site } from "@/lib/site";
import { href, locales } from "@/lib/i18n";
import { pageMeta, resolveLang } from "@/lib/page";
import { breadcrumbLd, ld } from "@/lib/seo";

type Params = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((lang) => articles.map((a) => ({ lang, slug: a.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const { lang } = await resolveLang(params);
  const post = getArticle(slug);
  if (!post) return {};
  const meta = pageMeta(lang, `/articles/${slug}`, post.title, post.description, `/en/work/${post.project}/opengraph-image`);
  // Articles are written in English: the English page is the one to index.
  meta.alternates = { ...meta.alternates, canonical: `/en/articles/${slug}` };
  meta.openGraph = { ...meta.openGraph, type: "article", publishedTime: post.date, authors: [site.name], tags: post.tags };
  return meta;
}

function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="text-[1.08rem] leading-[1.8] text-fg-2">
      {blocks.map((b, i) => {
        if (b.type === "h") return <h2 key={i} className="mt-14 mb-2 text-[clamp(1.5rem,2.4vw,1.9rem)] leading-tight text-fg">{b.text}</h2>;
        if (b.type === "list")
          return (
            <ul key={i} className="mt-5 space-y-3">
              {b.items.map((it) => (
                <li key={it} className="flex gap-3">
                  <span className="mt-[0.75em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          );
        if (b.type === "quote")
          return (
            <blockquote key={i} className="mt-8 border-l-2 border-accent pl-6 font-display text-[1.35rem] leading-snug text-fg">
              {b.text}
            </blockquote>
          );
        return (
          <p key={i} className={i === 0 ? "text-[1.2rem] leading-[1.7] text-fg" : "mt-5"}>
            {b.text}
          </p>
        );
      })}
    </div>
  );
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const { lang, t } = await resolveLang(params);
  const post = getArticle(slug);
  if (!post) notFound();
  const a = t.pages.articles;
  const project = getProject(lang, post.project);
  const date = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  const others = articles.filter((x) => x.slug !== post.slug);

  const jsonLd = ld(
    {
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: "en",
      url: `${site.url}/en/articles/${post.slug}`,
      mainEntityOfPage: `${site.url}/en/articles/${post.slug}`,
      image: `${site.url}/en/work/${post.project}/opengraph-image`,
      keywords: post.tags.join(", "),
      author: { "@id": `${site.url}/#person` },
      publisher: { "@id": `${site.url}/#person` },
      about: project ? { "@type": "CreativeWork", name: project.title, url: `${site.url}/en/work/${project.slug}` } : undefined,
    },
    breadcrumbLd([
      { name: site.name, path: `/${lang}` },
      { name: a.title, path: `/${lang}/articles` },
      { name: post.title, path: `/${lang}/articles/${post.slug}` },
    ]),
  );

  return (
    <article lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <header className="border-b border-line pt-36 pb-14 sm:pt-44">
        <div className="container-page">
          <Link href={href(lang, "/articles")} className="tag mb-10 inline-flex items-center gap-2 hover:text-fg" lang={lang}>
            <ArrowLeft size={14} /> {a.back}
          </Link>
          <Reveal>
            <p className="tag" lang={lang}>
              {date.format(new Date(post.date))} · {readingMinutes(post)} {a.minutes}
            </p>
          </Reveal>
          <h1 className="mt-6 max-w-[22ch] text-[clamp(2.3rem,5.6vw,4.6rem)] leading-[1]">
            <RevealText text={post.title} stagger={0.03} />
          </h1>
          <Reveal delay={0.3}>
            <p className="lead mt-7 max-w-[58ch]">{post.description}</p>
            <p className="mt-6 text-sm text-muted">
              {site.name} · {t.meta.role}
            </p>
          </Reveal>
        </div>
      </header>

      <div className="container-page section grid gap-12 lg:grid-cols-12">
        <aside className="lg:col-span-4" lang={lang}>
          {project && (
            <Reveal className="lg:sticky lg:top-28">
              <Link href={href(lang, `/work/${project.slug}`)} className="group panel panel-hover block p-6">
                <p className="tag">{a.project}</p>
                <div className="mt-5 flex items-center gap-4">
                  <ProjectLogo project={project} size={52} />
                  <div>
                    <p className="font-display text-xl font-semibold tracking-tight">{project.title}</p>
                    <p className="text-sm text-muted">
                      {project.year} · {t.category[project.category]}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-fg-2">{project.summary}</p>
                <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                  {a.viewProject} <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-5">
                  {post.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>
          )}
        </aside>
        <Reveal className="max-w-[68ch] lg:col-span-8">
          <Prose blocks={post.body} />
        </Reveal>
      </div>

      {others.length > 0 && (
        <section className="container-page pb-8" lang={lang}>
          <p className="tag mb-6">{a.more}</p>
          <div className="grid gap-4 md:grid-cols-2">
            {others.map((o) => {
              const p = getProject(lang, o.project);
              return (
                <Link key={o.slug} href={href(lang, `/articles/${o.slug}`)} className="group panel panel-hover flex items-start gap-5 p-6">
                  {p && <ProjectLogo project={p} size={48} />}
                  <span>
                    <span className="block font-display text-lg leading-snug font-semibold tracking-tight group-hover:text-accent">{o.title}</span>
                    <span className="tag mt-2 block">
                      {readingMinutes(o)} {a.minutes}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}
      <div lang={lang}>
        <ContactCta lang={lang} t={t} />
      </div>
    </article>
  );
}
