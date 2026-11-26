import { eq, lt, sql } from "drizzle-orm";
import { rateLimits } from "@/db/schema";
import { getDb, getEnv } from "@/lib/db";

export const isProduction = process.env.NODE_ENV === "production";

/** The only message visitors ever see when something fails. */
export const genericError = {
  ok: false,
  error: "Something went wrong. Please try again.",
} as const;

/** POST requests must come from this site. Browsers always send Origin on form posts. */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin) return !isProduction;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Removes control characters and trims. Output is escaped separately wherever it is rendered. */
export function clean(value: string | undefined | null): string | undefined {
  if (!value) return undefined;
  const stripped = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
  return stripped || undefined;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sha256(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function clientIp(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

/**
 * Cloudflare Turnstile check. In production a missing secret fails closed.
 * Locally, with no secret set, the check is skipped so forms can be tested.
 */
export async function verifyTurnstile(token: string | undefined, ip: string): Promise<boolean> {
  const secret = getEnv("TURNSTILE_SECRET_KEY");
  if (!secret) return !isProduction;
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token, remoteip: ip });
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
    });
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch {
    return false;
  }
}

type Db = NonNullable<ReturnType<typeof getDb>>;

/**
 * Counts requests per visitor and route in D1. Returns true while the visitor is within the limit.
 * The IP is hashed, so raw addresses are never stored.
 */
export async function withinRateLimit(
  db: Db,
  route: string,
  ip: string,
  limit = 5,
  windowSeconds = 600,
): Promise<boolean> {
  const key = `${route}:${(await sha256(ip)).slice(0, 32)}`;
  const now = Math.floor(Date.now() / 1000);
  const cutoff = now - windowSeconds;

  await db
    .insert(rateLimits)
    .values({ key, count: 1, windowStart: now })
    .onConflictDoUpdate({
      target: rateLimits.key,
      set: {
        count: sql`CASE WHEN ${rateLimits.windowStart} < ${cutoff} THEN 1 ELSE ${rateLimits.count} + 1 END`,
        windowStart: sql`CASE WHEN ${rateLimits.windowStart} < ${cutoff} THEN ${now} ELSE ${rateLimits.windowStart} END`,
      },
    });

  const row = await db.select().from(rateLimits).where(eq(rateLimits.key, key)).get();
  // Tidy up stale rows now and then so the table stays small.
  if (Math.random() < 0.05) {
    await db.delete(rateLimits).where(lt(rateLimits.windowStart, now - windowSeconds * 6));
  }
  return (row?.count ?? 1) <= limit;
}
