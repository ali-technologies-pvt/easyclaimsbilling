"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { VisitorBeacon } from "@/components/layout/VisitorBeacon";

/**
 * Wraps every page with the public header and footer. The admin app (/admin) has its own
 * screens, so it gets none of that and no visitor tracking.
 */
export function SiteShell({
  header,
  footer,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return (
      <main id="main" className="flex-1">
        {children}
      </main>
    );
  }

  return (
    <SmoothScroll>
      {header}
      <main id="main" className="flex-1">
        {children}
      </main>
      {footer}
      <VisitorBeacon />
    </SmoothScroll>
  );
}
