"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { useRef, type ReactNode } from "react";

/** A vertical line that fills as the reader scrolls through the content beside it. */
export function ProgressLine({
  children,
  className,
  inverted = false,
}: {
  children: ReactNode;
  className?: string;
  inverted?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-0 bottom-0 left-0 w-px",
          inverted ? "bg-background/30" : "bg-border",
        )}
      />
      <motion.span
        aria-hidden="true"
        className={cn(
          "absolute top-0 bottom-0 left-0 w-0.5 origin-top",
          inverted ? "bg-background" : "bg-accent-bright",
        )}
        style={{ scaleY: reduce ? 1 : scaleY }}
      />
      {children}
    </div>
  );
}
