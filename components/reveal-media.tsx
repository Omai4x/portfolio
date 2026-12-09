"use client";

import { motion } from "motion/react";

type Props = { children: React.ReactNode; className?: string; delay?: number; from?: "bottom" | "inset" };

const ease = [0.76, 0, 0.24, 1] as const;

/** Opens an image like a curtain while it settles from a slight zoom. */
export function RevealMedia({ children, className = "", delay = 0, from = "bottom" }: Props) {
  const hidden = from === "inset" ? "inset(6% 5% 6% 5% round 28px)" : "inset(100% 0% 0% 0% round 18px)";
  const shown = from === "inset" ? "inset(0% 0% 0% 0% round 0px)" : "inset(0% 0% 0% 0% round 18px)";
  return (
    <motion.div
      data-reveal-media
      className={`flex flex-col ${className}`}
      initial={{ clipPath: hidden }}
      whileInView={{ clipPath: shown }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.3, delay, ease }}
    >
      <motion.div
        className="flex flex-1 flex-col"
        initial={{ scale: from === "inset" ? 1 : 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.6, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
