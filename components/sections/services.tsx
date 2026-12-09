import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceIcons as icons } from "@/components/service-icons";
import { ServicePicker } from "@/components/service-picker";
import { stack } from "@/lib/site";
import { href, type Dictionary, type Locale } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { RevealText } from "@/components/reveal-text";

function Capabilities({ t, limit }: { t: Dictionary; limit?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {t.capabilities.slice(0, limit).map((c, i) => {
        const Icon = icons[c.icon];
        return (
          <Reveal key={c.title} delay={i * 0.06} className="h-full">
            <div className="panel panel-hover flex h-full flex-col p-7">
              <span className="tag">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-10 grid h-12 w-12 place-items-center rounded-2xl border border-line-strong text-accent">
                <Icon size={22} />
              </span>
              <h3 className="mt-6 text-[1.45rem]">{c.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{c.body}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/** Capabilities only, with a link to the Services page (home). */
export function ServicesPreview({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section className="section border-t border-line">
      <div className="container-page">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="tag">{t.pages.services.title}</p>
            <h2 className="mt-5 text-[clamp(2.2rem,5vw,4.2rem)]">
              <RevealText text={t.home.servicesHeading} />
            </h2>
          </Reveal>
          <Link href={href(lang, "/services")} className="pill pill-line">
            {t.cta.viewAll} <ArrowUpRight size={16} />
          </Link>
        </div>
        <Capabilities t={t} limit={4} />
      </div>
    </section>
  );
}

/** Full services: capabilities, how I work, toolbox. */
export function Services({ t }: { t: Dictionary }) {
  const s = t.pages.services;
  return (
    <section className="section">
      <div className="container-page">
        <ServicePicker t={t} />

        <Reveal className="mt-24">
          <div className="rounded-[18px] border border-line">
            <p className="tag border-b border-line px-6 py-4">{t.included.title}</p>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3">
              {t.included.items.map((it, i) => (
                <li key={it} className="flex items-center gap-4 border-b border-line px-6 py-5 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-last-child(-n+3)]:border-b-0">
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-lg font-semibold tracking-tight">{it}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-24 grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <p className="tag">{s.howTitle}</p>
            <h2 className="mt-5 text-[clamp(1.8rem,3.4vw,2.8rem)]">
              <RevealText text={s.howHeading} />
            </h2>
          </Reveal>
          <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {t.workflow.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.06}>
                <li className="border-t border-line-strong pt-5">
                  <span className="font-display text-5xl font-semibold tracking-tight text-muted">0{i + 1}</span>
                  <h3 className="mt-3 text-xl">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{w.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-24">
          <p className="tag mb-6">{t.pages.about.toolbox}</p>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {stack.map((g) => (
              <div key={g.group}>
                <dt className="tag">{t.stackGroups[g.group]}</dt>
                <dd className="mt-3 flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <span key={it} className="rounded-full border border-line px-3 py-1 text-[0.8rem] text-fg-2 transition-colors hover:border-fg-2 hover:text-fg">
                      {it}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
