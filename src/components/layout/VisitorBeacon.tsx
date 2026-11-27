"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getVisitorId } from "@/lib/visitor-client";
import { HEARTBEAT_MS } from "@/lib/visitors";

function send(body: Record<string, string | undefined>) {
  fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    keepalive: true,
  }).catch(() => undefined);
}

/**
 * Tells the admin app which page this tab is on, and that it is still open.
 * Runs after the page is idle so it never competes with loading.
 */
export function VisitorBeacon() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    const sid = getVisitorId();
    if (!sid) return;

    const view = () =>
      send({ sid, type: "view", path: pathname, ref: document.referrer || undefined });
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    const handle = idle(view);

    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") send({ sid, type: "ping", path: pathname });
    }, HEARTBEAT_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible") send({ sid, type: "ping", path: pathname });
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      cancelIdle(handle as number);
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [pathname]);

  return null;
}
