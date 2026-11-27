import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { pushSubscriptions } from "@/db/schema";
import { vapidPublicKey } from "@/lib/admin/push";
import { adminForApi } from "@/lib/admin/guard";
import { getDb } from "@/lib/db";

const noStore = { "Cache-Control": "no-store" };

const subscribeSchema = z.object({
  endpoint: z.string().url().max(1000).startsWith("https://"),
  keys: z.object({ p256dh: z.string().max(200), auth: z.string().max(100) }),
});

/** Public key the browser needs to subscribe, and whether alerts are set up on the server. */
export async function GET(request: Request) {
  const auth = await adminForApi(request);
  if ("response" in auth) return auth.response;
  return NextResponse.json({ publicKey: vapidPublicKey() ?? null }, { headers: noStore });
}

export async function POST(request: Request) {
  const auth = await adminForApi(request, { write: true });
  if ("response" in auth) return auth.response;

  const body = subscribeSchema.safeParse(await request.json().catch(() => null));
  const db = getDb();
  if (!body.success || !db)
    return NextResponse.json({ ok: false }, { status: 400, headers: noStore });

  const { endpoint, keys } = body.data;
  await db
    .insert(pushSubscriptions)
    .values({ endpoint, p256dh: keys.p256dh, auth: keys.auth, email: auth.user.email })
    .onConflictDoUpdate({
      target: pushSubscriptions.endpoint,
      set: { p256dh: keys.p256dh, auth: keys.auth, email: auth.user.email },
    });
  return NextResponse.json({ ok: true }, { headers: noStore });
}

export async function DELETE(request: Request) {
  const auth = await adminForApi(request, { write: true });
  if ("response" in auth) return auth.response;

  const body = z
    .object({ endpoint: z.string().max(1000) })
    .safeParse(await request.json().catch(() => null));
  const db = getDb();
  if (!body.success || !db)
    return NextResponse.json({ ok: false }, { status: 400, headers: noStore });

  await db.delete(pushSubscriptions).where(eq(pushSubscriptions.endpoint, body.data.endpoint));
  return NextResponse.json({ ok: true }, { headers: noStore });
}
