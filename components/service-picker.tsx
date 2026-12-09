"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { site } from "@/lib/site";
import { fill, type Dictionary } from "@/lib/i18n";
import { serviceIcons } from "./service-icons";
import { RevealText } from "./reveal-text";

/** "What do you need?": pick a need, see the matching service and get in touch about it. */
export function ServicePicker({ t }: { t: Dictionary }) {
  const [active, setActive] = useState(0);
  const s = t.pages.services;
  const c = t.capabilities[active];
  const Icon = serviceIcons[c.icon];
  const message = fill(s.pickMessage, { service: c.title });
  const phone = site.whatsapp.replace(/^.*wa\.me\//, "");

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <p className="tag">{s.pickTag}</p>
        <h2 className="mt-5 text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.05]">
          <RevealText text={s.pickHeading} />
        </h2>
        <ul className="mt-8 border-b border-line" role="tablist" aria-orientation="vertical">
          {t.capabilities.map((cap, i) => {
            const on = i === active;
            return (
              <li key={cap.title} className="border-t border-line">
                <button
                  type="button"
                  role="tab"
                  id={`need-${i}`}
                  aria-selected={on}
                  aria-controls="need-panel"
                  onClick={() => setActive(i)}
                  className={`group flex w-full items-center gap-4 px-3 py-4 text-left transition-colors ${
                    on ? "bg-fg text-bg" : "hover:bg-elev"
                  }`}
                >
                  <span className={`font-mono text-xs ${on ? "opacity-60" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 font-display text-[1.15rem] font-semibold tracking-tight">{cap.need}</span>
                  <ArrowRight
                    size={18}
                    className={`shrink-0 transition-transform ${on ? "translate-x-0" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"}`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="lg:col-span-7">
        <div id="need-panel" role="tabpanel" aria-labelledby={`need-${active}`} className="panel sticky top-28 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="p-7 sm:p-10"
            >
              <div className="flex items-start justify-between gap-6">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent text-accent-ink">
                  <Icon size={26} />
                </span>
                <span className="font-display text-6xl leading-none font-semibold tracking-tight text-line-strong">
                  {String(active + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-8 text-[clamp(1.8rem,3vw,2.6rem)]">{c.title}</h3>
              <p className="lead mt-4">{c.body}</p>
              <p className="tag mt-10">{s.pickIncludes}</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {c.includes.map((it) => (
                  <li key={it} className="flex items-center gap-3 rounded-xl border border-line bg-bg px-4 py-3 text-fg-2">
                    <Check size={15} className="shrink-0 text-accent" /> {it}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(`${t.cta.workOn}: ${c.title}`)}&body=${encodeURIComponent(message)}`}
                  className="pill pill-accent"
                >
                  {t.cta.workOn} <ArrowUpRight size={16} />
                </a>
                <a href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className="pill pill-line">
                  {s.pickWhatsapp}
                </a>
                {site.booking && (
                  <a href={site.booking} target="_blank" rel="noreferrer" className="pill pill-line">
                    {t.cta.book}
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
