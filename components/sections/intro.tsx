import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { company, site, studio, techlix } from "@/lib/site";
import { languages } from "@/lib/experience";
import { getProjects } from "@/lib/projects";
import { href, type Dictionary, type Locale } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { RevealText } from "@/components/reveal-text";

type Props = { lang: Locale; t: Dictionary; compact?: boolean };

/** About block. `compact` drops the role cards and links to the About page (home). */
export function Intro({ lang, t, compact }: Props) {
  const a = t.pages.about;
  const projects = getProjects(lang);
  const facts = [
    { k: a.facts.projects, v: String(projects.length) },
    { k: a.facts.live, v: String(projects.filter((p) => p.status === "Live").length) },
    { k: a.facts.since, v: "2023" },
    { k: a.facts.languages, v: String(languages[lang].length) },
  ];
  const roles = [
    { logo: company.logo, role: t.hero.metaFounder, name: company.name, blurb: a.companyBlurb, url: undefined, round: true },
    { logo: techlix.logo, role: t.hero.techlixRole, name: techlix.name, blurb: "techlixinc.com", url: techlix.url, round: false },
    { logo: studio.emblem, role: t.hero.metaLead, name: studio.name, blurb: a.studioBlurb, url: studio.url, round: false },
  ];

  return (
    <section className="section">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="tag">{a.title}</p>
          </Reveal>
          <div className="lg:col-span-9">
            <h2 className="text-[clamp(1.9rem,4.2vw,3.5rem)] leading-[1.05]">
              <RevealText text={a.heading} stagger={0.03} /> <RevealText text={a.headingMuted} className="text-muted" delay={0.35} />
            </h2>
            <Reveal delay={0.1}>
              <div className="mt-10 grid gap-6 text-fg-2 md:grid-cols-2">
                <p>{a.p1}</p>
                <p>{a.p2}</p>
              </div>
            </Reveal>

            {!compact && (
              <Reveal delay={0.15}>
                <div className="mt-12 grid gap-4 md:grid-cols-3">
                  {roles.map((r) => {
                    const body = (
                      <>
                        <Image
                          src={r.logo}
                          alt=""
                          width={48}
                          height={48}
                          className={`${r.round ? "rounded-full" : "rounded-xl"} bg-[#101012] ring-1 ring-line-strong`}
                        />
                        <p className="tag mt-5 text-[0.62rem]">{r.role}</p>
                        <p className="font-display text-lg font-semibold tracking-tight">{r.name}</p>
                        <p className="mt-1 text-sm text-muted">{r.blurb}</p>
                      </>
                    );
                    return r.url ? (
                      <a key={r.name} href={r.url} target="_blank" rel="noreferrer" className="panel panel-hover p-6">
                        {body}
                      </a>
                    ) : (
                      <div key={r.name} className="panel p-6">
                        {body}
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            )}

            <Reveal delay={0.2}>
              <dl className="mt-12 grid grid-cols-2 border-t border-line sm:grid-cols-4">
                {facts.map((f) => (
                  <div key={f.k} className="border-b border-line py-6 sm:border-b-0">
                    <dd className="font-display text-[clamp(2.4rem,4vw,3.4rem)] font-semibold tracking-tight">{f.v}</dd>
                    <dt className="tag mt-1">{f.k}</dt>
                  </div>
                ))}
              </dl>
              {compact ? (
                <Link href={href(lang, "/about")} className="pill pill-line mt-6">
                  {t.home.aboutLink} <ArrowUpRight size={16} />
                </Link>
              ) : (
                <a href={site.resume} download className="mt-6 inline-flex items-center gap-2 text-fg-2 underline decoration-line-strong underline-offset-4 hover:text-fg hover:decoration-accent">
                  {t.cta.resumeFull} <ArrowUpRight size={15} />
                </a>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
