"use client";

import { motion } from "motion/react";
import { site } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";
import { WhatsappIcon } from "./icons";

/** Floating WhatsApp shortcut, bottom right on every page. Black and white: inverts with the theme (foreground fill, background-colored icon). */
export function WhatsappButton({ t }: { t: Dictionary }) {
  const phone = site.whatsapp.replace(/^.*wa\.me\//, "");
  return (
    <motion.a
      href={`https://wa.me/${phone}?text=${encodeURIComponent(t.ui.whatsappMessage)}`}
      target="_blank"
      rel="noreferrer"
      aria-label={t.ui.whatsappFab}
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group fixed right-4 bottom-4 z-30 flex h-14 items-center gap-0 overflow-hidden rounded-full bg-fg pr-[18px] pl-[18px] text-bg transition-[gap,padding] duration-300 hover:gap-2.5 hover:pr-5 sm:right-6 sm:bottom-6"
    >
      <WhatsappIcon size={22} />
      <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-[max-width] duration-300 group-hover:max-w-[12rem]">
        {t.ui.whatsappFab}
      </span>
    </motion.a>
  );
}
