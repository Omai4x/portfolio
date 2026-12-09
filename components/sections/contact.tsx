import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { site } from "@/lib/site";
import { href, type Dictionary, type Locale } from "@/lib/i18n";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/icons";
import { CopyEmail } from "@/components/copy-email";
import { ContactForm } from "@/components/contact-form";
import { Availability } from "@/components/availability";
import { Reveal } from "@/components/reveal";
import { RevealText } from "@/components/reveal-text";
import { RevealMedia } from "@/components/reveal-media";

const links = [
  { label: "WhatsApp", value: site.whatsappLabel, href: site.whatsapp, Icon: WhatsappIcon },
  { label: "LinkedIn", value: "Emmanuel Okechukwu", href: site.linkedin, Icon: LinkedinIcon },
  { label: "GitHub", value: "@Omai4x", href: site.github, Icon: GithubIcon },
];

/** Closing call to action: a flat accent band with direct channels. */
export function ContactCta({ lang, t }: { lang: Locale; t: Dictionary }) {
  const c = t.pages.contact;
  const rows = [
    ...(site.booking ? [{ label: "Cal.com", value: t.cta.book, href: site.booking }] : []),
    { label: t.cta.talk, value: t.nav.contact, href: href(lang, "/contact"), internal: true },
    { label: "Email", value: site.email.replace("@", "\u200b@"), href: `mailto:${site.email}?subject=${encodeURIComponent(t.cta.workOn)}` },
    { label: "WhatsApp", value: site.whatsappLabel, href: site.whatsapp },
    { label: "LinkedIn", value: "Emmanuel Okechukwu", href: site.linkedin },
  ];
  return (
    <RevealMedia from="inset" className="mt-16">
    <section className="bg-accent text-accent-ink">
      <div className="container-page grid gap-14 py-20 sm:py-28 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <p className="flex items-center gap-2 font-mono text-[0.72rem] tracking-[0.14em] uppercase">
            <span className="h-2 w-2 rounded-full bg-accent-ink" aria-hidden="true" />
            {t.hero.available}
          </p>
          <h2 className="mt-8 text-[clamp(2.8rem,6.2vw,5.8rem)] leading-[0.9] tracking-[-0.045em]">
            <RevealText text={c.heading} />
            <br />
            <RevealText text={c.headingMuted} className="opacity-60" delay={0.25} />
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
                    <span className="mt-1 block font-display text-[clamp(1.05rem,1.7vw,1.35rem)] font-semibold tracking-tight [overflow-wrap:anywhere]">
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
    </RevealMedia>
  );
}

/** The contact page body: the form, then direct channels. */
export function Contact({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section className="section">
      <div className="container-page grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <ContactForm t={t} />
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <ul className="grid gap-3">
            {site.booking && (
              <li>
                <a
                  href={site.booking}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-[18px] bg-accent p-5 text-accent-ink transition-opacity hover:opacity-90"
                >
                  <span>
                    <span className="block font-display text-lg font-semibold tracking-tight">{t.cta.book}</span>
                    <span className="mt-1 block text-sm opacity-80">{t.cta.bookHint}</span>
                  </span>
                  <CalendarDays size={22} className="shrink-0 transition-transform group-hover:scale-110" />
                </a>
              </li>
            )}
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
            <li className="rounded-[18px] border border-line p-5 text-sm text-fg-2">
              <Availability t={t} />
              <p className="mt-4 text-muted">{t.pages.contact.intro}</p>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
