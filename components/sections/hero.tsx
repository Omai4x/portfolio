"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { company, site, studio } from "@/lib/site";
import { getProjects } from "@/lib/projects";
import { fill, href, type Dictionary, type Locale } from "@/lib/i18n";
import { ProjectLogo } from "@/components/project-logo";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero({ lang, t }: { lang: Locale; t: Dictionary }) {
  const h = t.hero;
  // One tile per logo (Hellena HMS and the Hellena site share a mark).
  const strip = getProjects(lang)
    .filter((p, i, all) => p.logo && all.findIndex((q) => q.logo === p.logo) === i)
    .slice(0, 8);
  const meta = [
    { k: h.metaRole, v: t.meta.role },
    { k: h.metaFounder, v: company.name },
    { k: h.metaLead, v: h.lead },
    { k: h.metaBased, v: h.based },
  ];
  const [before, after] = fill(h.intro, { company: "\u0000", studio: "\u0001" }).split("\u0000");
  const [middle, end] = after.split("\u0001");

  const up = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.9, ease },
  });

  const lines = [h.line1, h.line2, null];

  return (
    <section className="pt-32 sm:pt-40">
      <div className="container-page">
        <motion.dl {...up(0)} className="grid grid-cols-2 border-y border-line md:grid-cols-4">
          {[
            { k: h.tag, v: site.name },
            { k: h.mast.edition, v: String(new Date().getFullYear()) },
            { k: h.mast.focus, v: h.mast.focusValue },
            { k: h.mast.status, v: h.available, live: true },
          ].map((m, i) => (
            <div
              key={m.k}
              className={`py-4 ${i % 2 ? "border-l border-line pl-5" : "md:pl-0"} ${i === 2 ? "border-t border-line md:border-t-0 md:border-l md:pl-5" : ""} ${
                i === 3 ? "border-t border-line md:border-t-0" : ""
              }`}
            >
              <dt className="tag text-[0.62rem]">{m.k}</dt>
              <dd className="mt-1.5 flex items-center gap-2 text-[0.95rem] text-fg">
                {m.live && <span className="h-2 w-2 shrink-0 rounded-full bg-ok" aria-hidden="true" />}
                {m.v}
              </dd>
            </div>
          ))}
        </motion.dl>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <h1 className="text-[clamp(2.5rem,5.4vw,5.1rem)] leading-[1]">
              {lines.map((line, i) => (
                <span key={i} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "105%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, delay: 0.1 + i * 0.1, ease }}
                  >
                    {line ?? (
                      <>
                        {h.line3a} <span className="text-accent">{h.line3b}</span>
                      </>
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p {...up(0.45)} className="lead mt-9 max-w-[56ch]">
              {before}
              <span className="text-fg">{company.name}</span>
              {middle}
              <span className="text-fg">{studio.name}</span>
              {end}
            </motion.p>

            <motion.div {...up(0.55)} className="mt-9 flex flex-wrap gap-3">
              <Link href={href(lang, "/work")} className="pill pill-solid">
                {t.cta.seeWork} <ArrowDown size={16} />
              </Link>
              <Link href={href(lang, "/contact")} className="pill pill-line">
                {t.cta.talk} <ArrowUpRight size={16} />
              </Link>
            </motion.div>
          </div>

          <motion.figure {...up(0.25)} className="lg:col-span-4">
            <motion.div
              className="relative aspect-[4/5] overflow-hidden rounded-[18px] border border-line bg-elev"
              data-reveal-media
              initial={{ clipPath: "inset(100% 0% 0% 0% round 18px)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0% round 18px)" }}
              transition={{ duration: 1.4, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
            >
              <Image
                src={site.portrait}
                alt={`${t.ui.portraitOf} ${site.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 380px, 90vw"
                className="object-cover object-top"
              />
            </motion.div>
            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {meta.map((m) => (
                <div key={m.k}>
                  <dt className="tag text-[0.62rem]">{m.k}</dt>
                  <dd className="mt-0.5 leading-snug text-fg-2">{m.v}</dd>
                </div>
              ))}
            </dl>
          </motion.figure>
        </div>

        <motion.div {...up(0.7)} className="mt-20 border-t border-line pt-6">
          <p className="tag mb-5">{h.strip}</p>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-4 lg:grid-cols-8">
            {strip.map((p) => (
              <li key={p.slug} className="bg-bg">
                <Link
                  href={href(lang, `/work/${p.slug}`)}
                  className="group flex h-full flex-col items-center gap-3 px-3 py-5 text-center transition-colors hover:bg-elev"
                >
                  <span className="transition-transform duration-300 group-hover:-translate-y-0.5">
                    <ProjectLogo project={p} size={44} />
                  </span>
                  <span className="text-[0.8rem] leading-tight text-fg-2 group-hover:text-fg">{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
