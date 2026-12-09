"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { company, nav } from "@/lib/site";
import { href, type Dictionary, type Locale } from "@/lib/i18n";
import { ThemeToggle } from "./theme-toggle";
import { LangSwitch } from "./lang-switch";
import { MobileMenu } from "./mobile-menu";

export function Header({ lang, t }: { lang: Locale; t: Dictionary }) {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "surface border-x-0 border-t-0" : "border-transparent"
      }`}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <Link href={href(lang)} className="flex items-center gap-3" aria-label="Emmanuel.Dev">
          <Image src={company.logo} alt={`${company.name} logo`} width={36} height={36} className="rounded-full ring-1 ring-line-strong" />
          <span className="font-display text-[1.1rem] font-semibold tracking-tight">
            Emmanuel<span className="text-accent">.Dev</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-6">
            {nav.map((item) => {
              const to = href(lang, item.path);
              const active = pathname === to || pathname.startsWith(`${to}/`);
              return (
                <li key={item.key}>
                  <Link
                    href={to}
                    aria-current={active ? "page" : undefined}
                    className={`relative text-[0.92rem] transition-colors hover:text-fg ${active ? "text-fg" : "text-fg-2"}`}
                  >
                    {t.nav[item.key]}
                    {active && <span className="absolute -bottom-2 left-0 h-px w-full bg-accent" aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} label={t.ui.language} />
          <ThemeToggle label={t.ui.theme} />
          <Link href={href(lang, "/contact")} className="pill pill-solid hidden min-h-10 px-5 text-sm md:inline-flex">
            {t.cta.talk} <ArrowUpRight size={15} />
          </Link>
          <MobileMenu lang={lang} t={t} />
        </div>
      </div>
    </header>
  );
}
