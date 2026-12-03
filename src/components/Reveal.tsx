"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  noFade?: boolean;
}

/**
 * Matches Framer's viewport-triggered slide animations:
 * - Standard sections: opacity 0.001 -> 1, translateY(50px) -> 0px
 * - Editorial H2 (About): noFade=true, y=90 (opacity 1 throughout, translateY(90px) -> 0px)
 * - Project detail pagination CTA: y=160 (opacity 0.001 -> 1, translateY(160px) -> 0px)
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 50,
  noFade = false,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: noFade ? 1 : 0.001, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 24,
        mass: 1,
        delay,
      }}
      style={{ willChange: "transform" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
