"use client";

import { useEffect, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";

/** Status pill: availability plus the current time in Cotonou. */
export function Availability({ lang, t, className = "" }: { lang: Locale; t: Dictionary; className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Africa/Porto-Novo",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [lang]);

  const b = t.availability;
  return (
    <p className={`inline-flex items-center gap-3 rounded-full border border-line bg-elev p-1 pr-4 text-sm ${className}`}>
      <span className="inline-flex items-center gap-2 rounded-full bg-ok/15 px-3 py-1.5 font-mono text-[0.66rem] font-medium tracking-[0.14em] text-ok uppercase">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
        </span>
        {b.status}
      </span>
      <span className="text-fg-2">{b.label}</span>
      <span className="hidden items-center gap-3 text-muted sm:inline-flex">
        <span className="h-3.5 w-px bg-line-strong" aria-hidden="true" />
        <span>
          {b.city} <span className="font-mono text-[0.8rem] text-fg-2 tabular-nums">{time ?? "--:--"}</span>
        </span>
      </span>
    </p>
  );
}
