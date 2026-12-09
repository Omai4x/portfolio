import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { href, type Dictionary, type Locale } from "@/lib/i18n";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/icons";
import { CopyEmail } from "@/components/copy-email";
import { Reveal } from "@/components/reveal";

const links = [
  { label: "WhatsApp", value: site.whatsappLabel, href: site.whatsapp, Icon: WhatsappIcon },
  { label: "LinkedIn", value: "Emmanuel Okechukwu", href: site.linkedin, Icon: LinkedinIcon },
  { label: "GitHub", value: "@Omai4x", href: site.github, Icon: GithubIcon },
];

/** Closing call to action: a flat accent band with direct channels. */
export function ContactCta({ lang, t }: { lang: Locale; t: Dictionary }) {
  const c = t.pages.contact;
  const rows = [
    { label: t.cta.talk, value: t.nav.contact, href: href(lang, "/contact"), internal: true },
    { label: "Email", value: site.email, href: `mailto:${site.email}?subject=${encodeURIComponent(t.cta.workOn)}` },
    { label: "WhatsApp", value: site.whatsappLabel, href: site.whatsapp },
    { label: "LinkedIn", value: "Emmanuel Okechukwu", href: site.linkedin },
  ];
  return (
    <section className="mt-16 bg-accent text-accent-ink">
      <div className="container-page grid gap-14 py-20 sm:py-28 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <p className="flex items-center gap-2 font-mono text-[0.72rem] tracking-[0.14em] uppercase">
            <span className="h-2 w-2 rounded-full bg-accent-ink" aria-hidden="true" />
            {t.hero.available}
          </p>
          <h2 className="mt-8 text-[clamp(2.8rem,6.2vw,5.8rem)] leading-[0.9] tracking-[-0.045em]">
            {c.heading}
            <br />
            <span className="opacity-60">{c.headingMuted}</span>
          </h2>
          <p className="mt-8 max-w-[40ch] text-[1.1rem] leading-relaxed opacity-80">{c.intro}</p>
        </Reveal>
        <Reveal delay={0.1} className="self-end lg:col-span-5">
          <ul className="border-b border-current/25">
            {rows.map((r) => {
              const inner = (
                <>
                  <span className="min-w-0">
                    <span className="block font-mono text-[0.68rem] tracking-[0.14em] uppercase opacity-70">{r.label}</span>
                    <span className="mt-1 block font-display text-[clamp(1.05rem,1.7vw,1.35rem)] font-semibold tracking-tight break-all">
                      {r.value}
                    </span>
                  </span>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-current/30 transition-all duration-300 group-hover:bg-accent-ink group-hover:text-accent">
                    <ArrowUpRight size={18} />
                  </span>
                </>
              );
              const cls = "group flex items-center justify-between gap-6 border-t border-current/25 py-5 transition-[padding] duration-300 hover:pl-2";
              return (
                <li key={r.label}>
                  {r.internal ? (
                    <Link href={r.href} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>
                      {inner}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/** The contact page body. */
export function Contact({ t }: { t: Dictionary }) {
  return (
    <section className="section">
      <div className="container-page grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <p className="tag">{t.pages.contact.email}</p>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(t.cta.workOn)}`}
            className="group mt-4 inline-flex items-center gap-3 font-display text-[clamp(1.25rem,2.4vw,2rem)] font-semibold tracking-tight break-all underline decoration-line-strong decoration-2 underline-offset-8 transition-colors hover:decoration-accent"
          >
            {site.email}
            <ArrowUpRight className="h-[0.9em] w-[0.9em] shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`mailto:${site.email}?subject=${encodeURIComponent(t.cta.workOn)}`} className="pill pill-accent">
              <Mail size={16} /> {t.cta.workOn}
            </a>
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="pill pill-line">
              {t.cta.whatsapp} <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="grid gap-3">
            <li className="rounded-[18px] border border-line bg-elev p-5">
              <p className="tag">{t.pages.contact.email}</p>
              <CopyEmail email={site.email} copiedLabel={t.ui.copied} copyLabel={t.ui.copy} />
            </li>
            {links.map(({ label, value, href: url, Icon }) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noreferrer" className="group block rounded-[18px] border border-line bg-elev p-5 transition-colors hover:border-fg-2">
                  <p className="tag flex items-center justify-between">
                    {label}
                    <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-sm">
                    <Icon size={14} /> {value}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
