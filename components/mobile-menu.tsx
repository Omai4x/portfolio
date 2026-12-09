"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { href, type Dictionary, type Locale } from "@/lib/i18n";

export function MobileMenu({ lang, t }: { lang: Locale; t: Dictionary }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? t.ui.menuClose : t.ui.menuOpen}
        className="icon-pill"
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>
      {open &&
        createPortal(
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t border-line bg-bg px-5 pt-4 pb-10"
          >
            <ul>
              {nav.map((item) => (
                <li key={item.key} className="border-b border-line">
                  <Link
                    href={href(lang, item.path)}
                    className="flex items-center justify-between py-4 font-display text-2xl font-semibold tracking-tight"
                  >
                    {t.nav[item.key]}{" "}
                    <ArrowUpRight size={18} className="text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <Link
                href={href(lang, "/contact")}
                className="pill pill-solid w-full"
              >
                {t.cta.talk} <ArrowUpRight size={16} />
              </Link>
              <a href={site.resume} download className="pill pill-line w-full">
                {t.cta.resume}
              </a>
            </div>
          </nav>,
          // Rendered on <body>: the scrolled header's backdrop blur would otherwise
          // trap this fixed panel inside the 72px header.
          document.body,
        )}
    </div>
  );
}
