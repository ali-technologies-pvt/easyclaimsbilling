"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ProgressLineProps = {
  children: ReactNode;
  className?: string;
  inverted?: boolean;
  /** "y" draws a vertical line on the left, "x" a horizontal line on top. */
  axis?: "x" | "y";
};

/** A line that fills as the reader scrolls through the content beside it. */
export function ProgressLine({
  children,
  className,
  inverted = false,
  axis = "y",
}: ProgressLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: axis === "y" ? ["start 65%", "end 55%"] : ["start 85%", "end 70%"],
  });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const horizontal = axis === "x";

  return (
    <div ref={ref} className={cn("relative", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "absolute",
          horizontal ? "top-0 right-0 left-0 h-px" : "top-0 bottom-0 left-0 w-px",
          inverted ? "bg-background/30" : "bg-border",
        )}
      />
      <motion.span
        aria-hidden="true"
        className={cn(
          "absolute",
          horizontal
            ? "top-0 right-0 left-0 h-0.5 origin-left"
            : "top-0 bottom-0 left-0 w-0.5 origin-top",
          inverted ? "bg-background" : "bg-accent-bright",
        )}
        style={horizontal ? { scaleX: reduce ? 1 : progress } : { scaleY: reduce ? 1 : progress }}
      />
      {children}
    </div>
  );
}
