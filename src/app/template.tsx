"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect } from "react";

/** True after the first page has mounted, so only later navigations animate. */
let hasNavigated = false;

/**
 * Re-mounts on every navigation, so pages after the first fade and slide in.
 * The first page is never hidden, so it can paint before any JavaScript runs.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  // Read once on mount. The server and the first client render both see `false`.
  const animateIn = !reduce && hasNavigated;

  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <motion.div
      initial={animateIn ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
