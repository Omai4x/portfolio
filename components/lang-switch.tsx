"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";

/** EN / FR toggle that keeps you on the same page. */
export function LangSwitch({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname() || `/${lang}`;
  const rest = pathname.replace(/^\/(en|fr)(?=\/|$)/, "");
  return (
    <div role="group" aria-label={label} className="flex h-10 items-center rounded-full border border-line p-1 font-mono text-[0.7rem] uppercase">
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest}`}
          hrefLang={l}
          aria-current={l === lang ? "true" : undefined}
          className={`grid h-full place-items-center rounded-full px-2.5 transition-colors ${
            l === lang ? "bg-fg text-bg" : "text-muted hover:text-fg"
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
