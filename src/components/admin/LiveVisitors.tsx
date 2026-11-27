"use client";

import { Globe, Laptop, Smartphone, Tablet } from "lucide-react";
import { useEffect, useState } from "react";
import { ago } from "@/lib/visitors";

type Live = {
  id: string;
  country: string | null;
  region: string | null;
  city: string | null;
  device: string | null;
  browser: string | null;
  referrer: string | null;
  landingPath: string;
  currentPath: string;
  pageviews: number;
  firstSeen: number;
  lastSeen: number;
};
type Payload = { now: number; live: Live[]; day: { visitors: number; pageviews: number } };

const deviceIcon = { mobile: Smartphone, tablet: Tablet, desktop: Laptop } as const;

/** Polls the server every few seconds. `limit` keeps the overview short. */
export function LiveVisitors({
  limit,
  showTotals = false,
}: {
  limit?: number;
  showTotals?: boolean;
}) {
  const [data, setData] = useState<Payload | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let stopped = false;
    async function load() {
      if (document.visibilityState === "hidden") return;
      try {
        const response = await fetch("/admin/api/visitors", { cache: "no-store" });
        if (!response.ok) throw new Error("bad response");
        const payload = (await response.json()) as Payload;
        if (!stopped) {
          setData(payload);
          setFailed(false);
        }
      } catch {
        if (!stopped) setFailed(true);
      }
    }
    void load();
    const timer = window.setInterval(load, 5000);
    document.addEventListener("visibilitychange", load);
    return () => {
      stopped = true;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", load);
    };
  }, []);

  const rows = data ? (limit ? data.live.slice(0, limit) : data.live) : [];

  return (
    <div>
      <div className="flex flex-wrap items-end gap-x-8 gap-y-2">
        <p
          className="text-primary text-5xl leading-none font-semibold tabular-nums"
          aria-live="polite"
        >
          {data ? data.live.length : "–"}
          <span className="text-text-muted ml-2 text-base font-normal">on the website now</span>
        </p>
        {showTotals && data && (
          <p className="text-text-muted text-sm">
            Last 24 hours: <b className="text-text">{data.day.visitors}</b> visitors,{" "}
            <b className="text-text">{data.day.pageviews}</b> page views
          </p>
        )}
      </div>

      {failed && <p className="text-danger mt-3 text-sm">Could not refresh. Trying again.</p>}

      {data && rows.length === 0 && (
        <p className="text-text-muted mt-5 text-sm">
          No one is on the site at the moment. New visitors appear here within seconds.
        </p>
      )}

      {rows.length > 0 && (
        <ul className="divide-border mt-5 divide-y">
          {rows.map((v) => {
            const Icon = deviceIcon[(v.device as keyof typeof deviceIcon) ?? "desktop"] ?? Globe;
            const place = [v.city, v.country].filter(Boolean).join(", ") || "Unknown location";
            return (
              <li key={v.id} className="flex items-start gap-3 py-3">
                <span className="bg-mint text-primary mt-0.5 grid size-9 shrink-0 place-items-center rounded-full">
                  <Icon aria-hidden className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-text truncate font-medium">{place}</p>
                  <p className="text-text-muted truncate text-sm">
                    Viewing <span className="text-text font-medium">{v.currentPath}</span>
                  </p>
                  <p className="text-text-muted text-xs">
                    {v.browser} on {v.device}
                    {v.referrer ? ` · from ${v.referrer}` : " · direct"} · {v.pageviews} page
                    {v.pageviews === 1 ? "" : "s"}
                  </p>
                </div>
                <span className="text-text-muted shrink-0 text-xs">
                  {data ? ago(v.lastSeen, data.now) : ""}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
