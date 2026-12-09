import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { projects } from "@/lib/projects";
import { Reveal } from "@/components/reveal";

export function Hero() {
  const live = projects.filter((p) => p.status === "Live").length;
  return (
    <section className="container-page pt-14 pb-20 md:pt-24 md:pb-28">
      <div className="grid items-end gap-12 md:grid-cols-12">
        <div className="md:col-span-8">
          <Reveal>
            <p className="label flex items-center gap-2">
              {site.available && (
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
              )}
              {site.available ? "Available for new projects" : site.role}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-serif text-[clamp(2.75rem,7vw,6rem)] leading-[0.98] tracking-[-0.02em]">
              I design and build software people <em className="text-accent">rely on</em> — websites, apps and
              the systems behind them.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl text-lg text-muted">
              I&apos;m {site.name}, a software engineer and designer. Below are {projects.length} of my projects,
              from a hospital&apos;s entire management system to native Android apps; {live} of them are live today.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/#work"
                className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-85"
              >
                See the work <ArrowDown size={15} />
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium transition-colors hover:bg-surface"
              >
                Email me <ArrowUpRight size={15} />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="md:col-span-4">
          <figure className="mx-auto max-w-[240px] md:max-w-[320px] md:ml-auto md:mr-0">
            <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-surface">
              <Image
                src={site.portrait}
                alt={`Portrait of ${site.name}`}
                fill
                priority
                sizes="(min-width: 768px) 320px, 80vw"
                className="object-cover"
              />
            </div>
            <figcaption className="label mt-3 flex justify-between">
              <span>{site.name}</span>
              <span>{site.location}</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
