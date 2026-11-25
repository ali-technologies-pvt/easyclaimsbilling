"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Hides its children on the listed paths (used to avoid two CTAs stacked on one page). */
export function HideOnPaths({ paths, children }: { paths: string[]; children: ReactNode }) {
  const pathname = usePathname();
  return paths.includes(pathname) ? null : <>{children}</>;
}
