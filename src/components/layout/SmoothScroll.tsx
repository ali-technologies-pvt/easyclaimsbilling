"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";

type Controls = { stop: () => void; start: () => void };

const SmoothScrollContext = createContext<Controls>({
  stop: () => {
    document.documentElement.style.overflow = "hidden";
  },
  start: () => {
    document.documentElement.style.overflow = "";
  },
});

/** Lets overlays (like the mobile drawer) pause page scrolling. */
export const useScrollLock = () => useContext(SmoothScrollContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.075, smoothWheel: true, wheelMultiplier: 0.9 });
    lenisRef.current = lenis;

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New page, start at the top.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname]);

  const controls = useMemo<Controls>(
    () => ({
      stop: () => {
        if (lenisRef.current) lenisRef.current.stop();
        else document.documentElement.style.overflow = "hidden";
      },
      start: () => {
        if (lenisRef.current) lenisRef.current.start();
        else document.documentElement.style.overflow = "";
      },
    }),
    [],
  );

  return <SmoothScrollContext.Provider value={controls}>{children}</SmoothScrollContext.Provider>;
}
