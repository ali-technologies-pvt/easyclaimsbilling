import { and, eq, lt, sql } from "drizzle-orm";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { z } from "zod";
import { adminSettings, pageviews, visitorSessions } from "@/db/schema";
import { notifyAdmins } from "@/lib/admin/push";
import { getDb } from "@/lib/db";
import { isSameOrigin } from "@/lib/security";
import {
  browserFrom,
  countryName,
  deviceFrom,
  isBot,
  referrerHost,
  trackablePath,
} from "@/lib/visitors";

const schema = z.object({
  sid: z.string().regex(/^[a-z0-9]{16,40}$/),
  type: z.enum(["view", "ping"]),
  path: z.string().max(300),
  ref: z.string().max(300).optional(),
});

const headers = { "Cache-Control": "no-store" };
const done = () => new Response(null, { status: 204, headers });

/**
 * Anonymous visit tracking for the admin "live visitors" view.
 * Stores a random per-tab id, the page path, device type and rough location from Cloudflare.
 * It never stores an IP address, a cookie or anything typed into a form.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return done();
  if (isBot(request.headers.get("user-agent"))) return done();

  const text = await request.text().catch(() => "");
  if (!text || text.length > 1000) return done();

  let parsed;
  try {
    parsed = schema.safeParse(JSON.parse(text));
  } catch {
    return done();
  }
  if (!parsed.success) return done();
  const { sid, type, ref } = parsed.data;
  const path = trackablePath(parsed.data.path);
  if (!path) return done();

  const db = getDb();
  if (!db) return done();

  const now = Math.floor(Date.now() / 1000);

  try {
    if (type === "ping") {
      await db.update(visitorSessions).set({ lastSeen: now }).where(eq(visitorSessions.id, sid));
      return done();
    }

    const existing = await db
      .select({ currentPath: visitorSessions.currentPath })
      .from(visitorSessions)
      .where(eq(visitorSessions.id, sid))
      .get();

    if (!existing) {
      const userAgent = request.headers.get("user-agent") ?? "";
      let cf: Record<string, unknown> | undefined;
      try {
        cf = getCloudflareContext().cf as Record<string, unknown> | undefined;
      } catch {
        cf = undefined;
      }
      const code = (cf?.country as string | undefined) ?? request.headers.get("cf-ipcountry");
      const country = countryName(code);
      const city = typeof cf?.city === "string" ? cf.city.slice(0, 80) : null;
      const region = typeof cf?.region === "string" ? cf.region.slice(0, 80) : null;

      await db.batch([
        db.insert(visitorSessions).values({
          id: sid,
          firstSeen: now,
          lastSeen: now,
          country,
          region,
          city,
          device: deviceFrom(userAgent),
          browser: browserFrom(userAgent),
          referrer: referrerHost(ref, request.headers.get("host")),
          landingPath: path,
          currentPath: path,
          pageviews: 1,
        }),
        db.insert(pageviews).values({ sessionId: sid, path, at: now }),
      ]);

      const task = announceVisitor(db, { city, region, country, path });
      try {
        getCloudflareContext().ctx.waitUntil(task);
      } catch {
        void task;
      }
    } else if (existing.currentPath !== path) {
      await db.batch([
        db
          .update(visitorSessions)
          .set({
            lastSeen: now,
            currentPath: path,
            pageviews: sql`${visitorSessions.pageviews} + 1`,
          })
          .where(eq(visitorSessions.id, sid)),
        db.insert(pageviews).values({ sessionId: sid, path, at: now }),
      ]);
    } else {
      await db.update(visitorSessions).set({ lastSeen: now }).where(eq(visitorSessions.id, sid));
    }

    // Keep the tables small: forget visits older than 60 days now and then.
    if (Math.random() < 0.02) {
      const cutoff = now - 60 * 86400;
      await db.delete(pageviews).where(lt(pageviews.at, cutoff));
      await db.delete(visitorSessions).where(and(lt(visitorSessions.lastSeen, cutoff)));
    }
  } catch {
    /* tracking must never break the site */
  }
  return done();
}

/** Optional push alert for a new visitor. Off by default, and at most one every 5 minutes. */
async function announceVisitor(
  db: NonNullable<ReturnType<typeof getDb>>,
  v: { city: string | null; region: string | null; country: string | null; path: string },
) {
  try {
    const rows = await db.select().from(adminSettings).all();
    const settings = Object.fromEntries(rows.map((r) => [r.key, r.value]));
    if (settings.visitor_alerts !== "on") return;
    const now = Math.floor(Date.now() / 1000);
    if (now - Number(settings.last_visitor_push ?? 0) < 300) return;

    await db
      .insert(adminSettings)
      .values({ key: "last_visitor_push", value: String(now) })
      .onConflictDoUpdate({ target: adminSettings.key, set: { value: String(now) } });

    const place = [v.city, v.country].filter(Boolean).join(", ") || "Unknown location";
    await notifyAdmins(
      {
        title: "New visitor on the website",
        body: `${place} is viewing ${v.path}`,
        url: "/admin/visitors",
        tag: "visitor",
      },
      db,
    );
  } catch {
    /* ignore */
  }
}

export function GET() {
  return new Response(null, { status: 405, headers: { ...headers, Allow: "POST" } });
}
