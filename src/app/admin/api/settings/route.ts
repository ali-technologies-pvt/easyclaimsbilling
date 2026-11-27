import { NextResponse } from "next/server";
import { z } from "zod";
import { adminSettings } from "@/db/schema";
import { adminForApi } from "@/lib/admin/guard";
import { getDb } from "@/lib/db";

const noStore = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  const auth = await adminForApi(request, { write: true });
  if ("response" in auth) return auth.response;

  const body = z
    .object({ visitorAlerts: z.boolean() })
    .safeParse(await request.json().catch(() => null));
  const db = getDb();
  if (!body.success || !db)
    return NextResponse.json({ ok: false }, { status: 400, headers: noStore });

  const value = body.data.visitorAlerts ? "on" : "off";
  await db
    .insert(adminSettings)
    .values({ key: "visitor_alerts", value })
    .onConflictDoUpdate({ target: adminSettings.key, set: { value } });
  return NextResponse.json({ ok: true }, { headers: noStore });
}
