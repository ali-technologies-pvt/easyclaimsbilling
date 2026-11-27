import { desc, gt, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { pageviews, visitorSessions } from "@/db/schema";
import { adminForApi } from "@/lib/admin/guard";
import { getDb } from "@/lib/db";
import { LIVE_WINDOW_SECONDS } from "@/lib/visitors";

const noStore = { "Cache-Control": "no-store" };

/** Who is on the website right now, plus a 24 hour total. Polled by the admin app every few seconds. */
export async function GET(request: Request) {
  const auth = await adminForApi(request);
  if ("response" in auth) return auth.response;

  const db = getDb();
  if (!db)
    return NextResponse.json(
      { live: [], day: { visitors: 0, pageviews: 0 } },
      { headers: noStore },
    );

  const now = Math.floor(Date.now() / 1000);
  const [live, day, views] = await Promise.all([
    db
      .select()
      .from(visitorSessions)
      .where(gt(visitorSessions.lastSeen, now - LIVE_WINDOW_SECONDS))
      .orderBy(desc(visitorSessions.lastSeen))
      .limit(50)
      .all(),
    db
      .select({ n: sql<number>`count(*)` })
      .from(visitorSessions)
      .where(gt(visitorSessions.firstSeen, now - 86400))
      .get(),
    db
      .select({ n: sql<number>`count(*)` })
      .from(pageviews)
      .where(gt(pageviews.at, now - 86400))
      .get(),
  ]);

  return NextResponse.json(
    { now, live, day: { visitors: day?.n ?? 0, pageviews: views?.n ?? 0 } },
    { headers: noStore },
  );
}
