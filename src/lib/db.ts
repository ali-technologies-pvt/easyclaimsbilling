import { getCloudflareContext } from "@opennextjs/cloudflare";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "@/db/schema";

/** The D1 database, or null when no binding exists (plain `next dev` without Wrangler). */
export function getDb() {
  try {
    const { env } = getCloudflareContext();
    return env.DB ? drizzle(env.DB, { schema }) : null;
  } catch {
    return null;
  }
}

/** Reads a secret or variable from the Worker environment, falling back to process.env locally. */
export function getEnv(name: string): string | undefined {
  try {
    const { env } = getCloudflareContext();
    const value = (env as unknown as Record<string, unknown>)[name];
    if (typeof value === "string" && value.trim()) return value.trim();
  } catch {
    /* not running inside a Worker */
  }
  return process.env[name]?.trim() || undefined;
}
