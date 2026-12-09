"use client";

import { ThemeProvider } from "next-themes";
import { MotionConfig } from "motion/react";

/** Theme + motion settings. MotionConfig drops transform animations for reduced-motion users. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  );
}
