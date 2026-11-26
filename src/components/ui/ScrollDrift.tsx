"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

type ScrollDriftProps = {
  children: ReactNode;
  /** Pixels the content slides sideways across the full scroll through the screen. Negative moves left. */
  distance: number;
  className?: string;
};

/** Slides its content sideways as the page scrolls past. Transform only. */
export function ScrollDrift({ children, distance, className }: ScrollDriftProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], [-distance / 2, distance / 2]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={reduce ? undefined : { x }}>{children}</motion.div>
    </div>
  );
}
