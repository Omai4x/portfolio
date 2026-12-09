import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { nav, site, studio, techlix } from "@/lib/site";
import { href, type Dictionary, type Locale } from "@/lib/i18n";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./icons";
import { RevealText } from "@/components/reveal-text";

const socials = [
  { label: "GitHub", href: site.github, Icon: GithubIcon },
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedinIcon },
  { label: "WhatsApp", href: site.whatsapp, Icon: WhatsappIcon },
];

export function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <footer className="relative overflow-hidden border-t border-line pt-16">
      <div className="container-page">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div>
            <p className="max-w-[36ch] text-fg-2">{t.meta.description}</p>
            <div className="mt-6 flex gap-2">
              {socials.map(({ label, href: url, Icon }) => (
                <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label} className="icon-pill hover:border-accent hover:text-accent">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-2.5 text-sm">
            {nav.map((n) => (
              <Link key={n.key} href={href(lang, n.path)} className="text-muted hover:text-fg">
                {t.nav[n.key]}
              </Link>
            ))}
            <a href={techlix.url} target="_blank" rel="noreferrer" className="text-muted hover:text-fg">
              {techlix.name}
            </a>
            <a href={studio.url} target="_blank" rel="noreferrer" className="text-muted hover:text-fg">
              {studio.name}
            </a>
          </nav>
        </div>

        <p className="mt-16 text-center font-display text-[clamp(3rem,12.5vw,11rem)] leading-[0.8] font-bold tracking-[-0.06em] select-none" aria-hidden="true">
          <RevealText text="Emmanuel" />
          <RevealText text=".Dev" className="text-accent" delay={0.15} />
        </p>

        <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-line py-6 font-mono text-[0.7rem] tracking-wider text-muted uppercase">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <a href="#main" className="inline-flex items-center gap-1.5 hover:text-fg">
            {t.ui.backToTop} <ArrowUp size={12} />
          </a>
        </div>
      </div>
    </footer>
  );
}
