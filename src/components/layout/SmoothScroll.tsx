"use client";

import type Lenis from "lenis";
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

    let frame = 0;
    let cancelled = false;

    // Smooth scrolling is a nicety, so it loads after the page is interactive.
    const start = async () => {
      const { default: LenisClass } = await import("lenis");
      if (cancelled) return;
      const lenis = new LenisClass({ lerp: 0.1, smoothWheel: true });
      lenisRef.current = lenis;
      frame = requestAnimationFrame(function raf(time) {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      });
    };
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 600));
    const handle = idle(() => void start());

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback && typeof handle === "number")
        window.cancelIdleCallback(handle);
      cancelAnimationFrame(frame);
      lenisRef.current?.destroy();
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
