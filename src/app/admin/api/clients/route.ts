import { NextResponse } from "next/server";
import { clients } from "@/db/schema";
import { adminForApi } from "@/lib/admin/guard";
import { blankToNull, clientSchema } from "@/lib/admin/clients";
import { getDb } from "@/lib/db";

const noStore = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  const auth = await adminForApi(request, { write: true });
  if ("response" in auth) return auth.response;

  const body = clientSchema.safeParse(await request.json().catch(() => null));
  const db = getDb();
  if (!body.success || !db) {
    return NextResponse.json({ ok: false }, { status: 400, headers: noStore });
  }
  const d = body.data;
  const row = await db
    .insert(clients)
    .values({
      practice: d.practice,
      contactName: d.contactName,
      email: d.email,
      phone: blankToNull(d.phone),
      specialty: blankToNull(d.specialty),
      ehr: blankToNull(d.ehr),
      plan: blankToNull(d.plan),
      stage: d.stage,
      notes: blankToNull(d.notes),
      sourceLead: d.sourceLead ?? null,
    })
    .returning({ id: clients.id })
    .get();
  return NextResponse.json({ ok: true, id: row.id }, { headers: noStore });
}
