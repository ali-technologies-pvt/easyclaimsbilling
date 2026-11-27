/** Seconds without a sign of life before a visitor stops counting as "live". */
export const LIVE_WINDOW_SECONDS = 90;
/** How often an open tab reports in, in milliseconds. */
export const HEARTBEAT_MS = 40_000;

const BOT_PATTERN =
  /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|monitor|uptime|curl|wget|python|go-http|java\//i;

export function isBot(userAgent: string | null): boolean {
  return !userAgent || BOT_PATTERN.test(userAgent);
}

export function deviceFrom(userAgent: string): "mobile" | "tablet" | "desktop" {
  if (/ipad|tablet|kindle|silk/i.test(userAgent)) return "tablet";
  if (/android/i.test(userAgent) && !/mobile/i.test(userAgent)) return "tablet";
  if (/mobi|iphone|ipod|android/i.test(userAgent)) return "mobile";
  return "desktop";
}

export function browserFrom(userAgent: string): string {
  if (/edg\//i.test(userAgent)) return "Edge";
  if (/opr\/|opera/i.test(userAgent)) return "Opera";
  if (/firefox|fxios/i.test(userAgent)) return "Firefox";
  if (/chrome|crios/i.test(userAgent)) return "Chrome";
  if (/safari/i.test(userAgent)) return "Safari";
  return "Other";
}

/** "https://www.google.com/search?q=x" becomes "google.com". Anything unusable becomes null. */
export function referrerHost(value: string | undefined, ownHost: string | null): string | null {
  if (!value) return null;
  try {
    const host = new URL(value).hostname.replace(/^www\./, "");
    if (!host || host === (ownHost ?? "").replace(/^www\./, "").split(":")[0]) return null;
    return host.slice(0, 80);
  } catch {
    return null;
  }
}

/** Keeps only the path: no query string, no hash. Returns null for paths we never track. */
export function trackablePath(value: string): string | null {
  const path = value.split(/[?#]/)[0] ?? "";
  if (!path.startsWith("/") || path.length > 200) return null;
  if (path.startsWith("/admin") || path.startsWith("/api/")) return null;
  return path;
}

const countryNames =
  typeof Intl !== "undefined" ? new Intl.DisplayNames(["en"], { type: "region" }) : null;

export function countryName(code: string | null | undefined): string | null {
  if (!code || code === "XX" || code === "T1") return null;
  try {
    return countryNames?.of(code) ?? code;
  } catch {
    return code;
  }
}

/** "5 s", "3 min", "2 h", "4 d" */
export function ago(fromSeconds: number, nowSeconds = Math.floor(Date.now() / 1000)): string {
  const s = Math.max(0, nowSeconds - fromSeconds);
  if (s < 60) return `${s} s ago`;
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return `${Math.floor(s / 86400)} d ago`;
}

/** Current time in whole seconds. */
export const nowSeconds = () => Math.floor(Date.now() / 1000);
