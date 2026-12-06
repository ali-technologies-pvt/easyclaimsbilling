import { eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { clients } from "@/db/schema";
import { adminForApi } from "@/lib/admin/guard";
import { blankToNull, clientSchema } from "@/lib/admin/clients";
import { getDb } from "@/lib/db";

const noStore = { "Cache-Control": "no-store" };
const parseId = (value: string) => (/^\d{1,9}$/.test(value) ? Number(value) : null);

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await adminForApi(request, { write: true });
  if ("response" in auth) return auth.response;

  const id = parseId((await params).id);
  const body = clientSchema
    .omit({ sourceLead: true })
    .safeParse(await request.json().catch(() => null));
  const db = getDb();
  if (id === null || !body.success || !db) {
    return NextResponse.json({ ok: false }, { status: 400, headers: noStore });
  }
  const d = body.data;
  await db
    .update(clients)
    .set({
      practice: d.practice,
      contactName: d.contactName,
      email: d.email,
      phone: blankToNull(d.phone),
      specialty: blankToNull(d.specialty),
      ehr: blankToNull(d.ehr),
      plan: blankToNull(d.plan),
      stage: d.stage,
      notes: blankToNull(d.notes),
      updatedAt: sql`(unixepoch())` as unknown as Date,
    })
    .where(eq(clients.id, id));
  return NextResponse.json({ ok: true }, { headers: noStore });
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await adminForApi(request, { write: true });
  if ("response" in auth) return auth.response;

  const id = parseId((await params).id);
  const db = getDb();
  if (id === null || !db) {
    return NextResponse.json({ ok: false }, { status: 400, headers: noStore });
  }
  await db.delete(clients).where(eq(clients.id, id));
  return NextResponse.json({ ok: true }, { headers: noStore });
}
