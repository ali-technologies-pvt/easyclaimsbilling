"use client";

import { useEffect } from "react";

/** Registers the admin service worker and keeps the browser's install prompt for the Settings screen. */
export function AdminPwa() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/admin/sw.js", { scope: "/admin", updateViaCache: "none" })
        .catch(() => undefined);
    }
    const keep = (event: Event) => {
      event.preventDefault();
      (window as unknown as { __installPrompt?: Event }).__installPrompt = event;
      window.dispatchEvent(new Event("admin-install-ready"));
    };
    window.addEventListener("beforeinstallprompt", keep);
    return () => window.removeEventListener("beforeinstallprompt", keep);
  }, []);
  return null;
}
