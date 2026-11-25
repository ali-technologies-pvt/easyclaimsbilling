"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Hides its children on the listed paths (used to avoid two CTAs stacked on one page). */
export function HideOnPaths({
  paths,
  prefixes = [],
  children,
}: {
  paths: string[];
  /** Also hide on any path that starts with one of these, e.g. "/services/". */
  prefixes?: string[];
  children: ReactNode;
}) {
  const pathname = usePathname();
  const hidden = paths.includes(pathname) || prefixes.some((prefix) => pathname.startsWith(prefix));
  return hidden ? null : <>{children}</>;
}
