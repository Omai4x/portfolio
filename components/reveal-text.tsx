"use client";

import { motion } from "motion/react";

type Props = { text: string; className?: string; delay?: number; stagger?: number };

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Heading text that rises word by word from behind a mask. Renders inline spans,
 * so it can sit inside any heading next to other text.
 */
export function RevealText({ text, className = "", delay = 0, stagger = 0.045 }: Props) {
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ delayChildren: delay, staggerChildren: stagger }}
    >
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "110%", rotate: 4 }, shown: { y: "0%", rotate: 0 } }}
            transition={{ duration: 1, ease }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </motion.span>
  );
}
