"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/lib/i18n";
import { company } from "@/lib/site";

type Phase = "loading" | "leaving" | "hidden";

// Survives the remount when the language changes, so the screen shows once per real load.
let shownThisLoad = false;

/** Brand loading screen, shown only on a full load or reload. */
export function Loader({ t }: { t: Dictionary }) {
  const skip = useRef(shownThisLoad);
  const [phase, setPhase] = useState<Phase>(() => (skip.current ? "hidden" : "loading"));
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const raf = useRef(0);

  // Count 0 → 100 over `ms`, then call `done`.
  const run = useCallback((ms: number, done: () => void) => {
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - p, 3);
      const n = Math.round(eased * 100);
      if (count.current) count.current.textContent = String(n).padStart(3, "0");
      if (bar.current) bar.current.style.transform = `scaleX(${eased})`;
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else done();
    };
    raf.current = requestAnimationFrame(tick);
  }, []);

  const leave = useCallback(() => {
    setPhase("leaving");
    window.setTimeout(() => setPhase("hidden"), 700);
  }, []);

  // First load.
  useEffect(() => {
    if (skip.current) return;
    shownThisLoad = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("hidden");
      return;
    }
    run(1100, leave);
    return () => cancelAnimationFrame(raf.current);
  }, [run, leave]);

  if (phase === "hidden") return null;

  return (
    <div className="loader" data-phase={phase} role="status" aria-live="polite" aria-label={t.ui.loading}>
      <div className="loader-panel" />
      <div className="loader-content container-page">
        <div className="flex items-center justify-between">
          <span className="tag">{t.ui.loading}</span>
          <span className="tag">{t.ui.loaderTagline}</span>
        </div>
        <div className="flex flex-col items-center justify-center gap-5">
          <Image src={company.logo} alt="" width={72} height={72} priority className="loader-mark rounded-full ring-1 ring-line-strong" />
          <span className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-tight">
            Emmanuel<span className="text-accent">.Dev</span>
          </span>
        </div>
        <div className="flex items-end justify-between">
          <span ref={count} className="font-display text-[clamp(4rem,12vw,9rem)] leading-[0.8] font-semibold tracking-[-0.05em] tabular-nums">
            000
          </span>
          <span className="tag pb-2">{company.name}</span>
        </div>
      </div>
      <span className="loader-bar">
        <span ref={bar} />
      </span>
    </div>
  );
}

/** Thin progress bar at the top of the screen while an internal page loads. */
export function NavProgress() {
  const pathname = usePathname();
  const [state, setState] = useState<"idle" | "running" | "done">("idle");
  const last = useRef(pathname);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      setState("running");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (pathname === last.current) return;
    last.current = pathname;
    setState("done");
    const id = window.setTimeout(() => setState("idle"), 500);
    return () => window.clearTimeout(id);
  }, [pathname]);

  // Never leave the bar hanging if a navigation is cancelled.
  useEffect(() => {
    if (state !== "running") return;
    const id = window.setTimeout(() => setState("idle"), 8000);
    return () => window.clearTimeout(id);
  }, [state]);

  if (state === "idle") return null;
  return <div className="nav-progress" data-state={state} aria-hidden="true" />;
}
