import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFeatured, type Project } from "@/lib/projects";
import { href, type Dictionary, type Locale } from "@/lib/i18n";
import { ProjectCover } from "@/components/project-cover";
import { ProjectLogo } from "@/components/project-logo";
import { StatusDot } from "@/components/status";
import { Reveal } from "@/components/reveal";
import { RevealText } from "@/components/reveal-text";
import { RevealMedia } from "@/components/reveal-media";

// Bento on large screens: a big lead tile, then smaller ones.
const spans = ["lg:col-span-4 lg:row-span-2 md:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

type TileProps = { p: Project; index: number; big?: boolean; lang: Locale; t: Dictionary };

function Tile({ p, index, big, lang, t }: TileProps) {
  return (
    <Link href={href(lang, `/work/${p.slug}`)} className="group flex h-full flex-col p-3">
      <RevealMedia className={big ? "flex-1" : ""}>
      <ProjectCover
        project={p}
        priority={index < 2}
        stretch={big}
        altPrefix={t.ui.screenshotOf}
        sizes={big ? "(min-width: 1024px) 800px, 100vw" : "(min-width: 1024px) 400px, 100vw"}
      />
      </RevealMedia>
      <div className="flex items-end justify-between gap-4 px-3 pt-5 pb-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <ProjectLogo project={p} size={big ? 52 : 44} />
          <div className="min-w-0">
            <h3 className={big ? "text-[clamp(1.7rem,3vw,2.4rem)]" : "text-[1.35rem]"}>{p.title}</h3>
            <p className="mt-1 line-clamp-1 text-sm text-muted">{p.summary}</p>
          </div>
        </div>
        <span className="hidden shrink-0 flex-col items-end gap-2 sm:flex">
          <span className="tag">{String(index + 1).padStart(2, "0")}</span>
          <StatusDot status={p.status} label={t.status[p.status]} />
        </span>
      </div>
      <span className="absolute top-6 right-6 grid h-11 w-11 scale-75 place-items-center rounded-full bg-fg text-bg opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
        <ArrowUpRight size={18} />
      </span>
    </Link>
  );
}

/** The bento of featured projects (work page). */
export function FeaturedWork({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section className="section">
      <div className="container-page">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {getFeatured(lang).map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.06} className={spans[i] ?? "lg:col-span-2"}>
              <div className="panel panel-hover h-full">
                <Tile p={p} index={i} big={i === 0} lang={lang} t={t} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Three featured projects with a link to the work page (home). */
export function WorkPreview({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section className="section">
      <div className="container-page">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="tag">{t.home.workHeading}</p>
            <h2 className="mt-5 text-[clamp(2.2rem,5vw,4.2rem)]">
              <RevealText text={t.pages.work.heading} />
            </h2>
          </Reveal>
          <Link href={href(lang, "/work")} className="pill pill-line">
            {t.cta.viewAll} <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {getFeatured(lang)
            .slice(0, 3)
            .map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <div className="panel panel-hover h-full">
                  <Tile p={p} index={i} lang={lang} t={t} />
                </div>
              </Reveal>
            ))}
        </div>
      </div>
    </section>
  );
}
