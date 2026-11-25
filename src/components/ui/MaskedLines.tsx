"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type MaskedLinesProps = {
  lines: string[];
  className?: string;
  /** Seconds before the first line starts. */
  delay?: number;
  as?: "h1" | "h2";
};

/** Headline that slides up line by line from behind a mask. Uses transform only. */
export function MaskedLines({ lines, className, delay = 0, as = "h1" }: MaskedLinesProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag className={className} aria-label={lines.join(" ")}>
      {lines.map((line, index) => (
        <span key={line} aria-hidden="true" className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={cn("block")}
            initial={reduce ? false : { y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: delay + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
