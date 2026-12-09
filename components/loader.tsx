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
  const bar = useRef<HTMLSpanElement>(null);
  const raf = useRef(0);

  const leave = useCallback(() => {
    setPhase("leaving");
    window.setTimeout(() => setPhase("hidden"), 650);
  }, []);

  useEffect(() => {
    if (skip.current) return;
    shownThisLoad = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("hidden");
      return;
    }
    const start = performance.now();
    const ms = 900;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / ms);
      if (bar.current) bar.current.style.transform = `scaleX(${1 - Math.pow(1 - p, 3)})`;
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else window.setTimeout(leave, 120);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [leave]);

  if (phase === "hidden") return null;

  return (
    <div className="loader" data-phase={phase} role="status" aria-live="polite" aria-label={t.ui.loading}>
      <div className="loader-inner">
        <span className="flex items-center gap-3">
          <Image src={company.logo} alt="" width={32} height={32} priority className="rounded-full" />
          <span className="font-display text-[1.15rem] font-semibold tracking-tight">
            Emmanuel<span className="text-accent">.Dev</span>
          </span>
        </span>
        <span className="loader-line">
          <span ref={bar} />
        </span>
      </div>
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
