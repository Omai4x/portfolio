"use client";

import { motion } from "motion/react";

type Props = { children: React.ReactNode; delay?: number; y?: number; className?: string };

const ease = [0.16, 1, 0.3, 1] as const;

/** Drifts content up out of a soft blur, once, as it enters the viewport. */
export function Reveal({ children, delay = 0, y = 40, className }: Props) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
