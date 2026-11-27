import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { contactSubmissions, demoRequests } from "@/db/schema";
import { adminForApi } from "@/lib/admin/guard";
import { leadStatuses, parseLeadKey } from "@/lib/admin/leads";
import { getDb } from "@/lib/db";
import { clean } from "@/lib/security";

const noStore = { "Cache-Control": "no-store" };
const schema = z.object({
  status: z.enum(leadStatuses as [string, ...string[]]).optional(),
  notes: z.string().max(2000).optional(),
});

export async function PATCH(request: Request, { params }: { params: Promise<{ key: string }> }) {
  const auth = await adminForApi(request, { write: true });
  if ("response" in auth) return auth.response;

  const parsedKey = parseLeadKey((await params).key);
  const body = schema.safeParse(await request.json().catch(() => null));
  const db = getDb();
  if (!parsedKey || !body.success || !db) {
    return NextResponse.json({ ok: false }, { status: 400, headers: noStore });
  }

  const changes: { status?: string; notes?: string | null } = {};
  if (body.data.status) changes.status = body.data.status;
  if (body.data.notes !== undefined) changes.notes = clean(body.data.notes) ?? null;
  if (Object.keys(changes).length === 0) {
    return NextResponse.json({ ok: false }, { status: 400, headers: noStore });
  }

  const table = parsedKey.type === "contact" ? contactSubmissions : demoRequests;
  await db.update(table).set(changes).where(eq(table.id, parsedKey.id));
  return NextResponse.json({ ok: true }, { headers: noStore });
}
