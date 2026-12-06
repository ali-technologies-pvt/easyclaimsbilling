import { NextResponse } from "next/server";
import { adminForApi } from "@/lib/admin/guard";
import { listClients } from "@/lib/admin/clients";
import { listLeads, listSubscribers } from "@/lib/admin/leads";
import { getDb } from "@/lib/db";

/** Spreadsheet programs run cells that start with these characters as formulas. */
function cell(value: string | number | null | undefined): string {
  let text = value == null ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

const iso = (seconds: number) => new Date(seconds * 1000).toISOString();

export async function GET(request: Request) {
  const auth = await adminForApi(request);
  if ("response" in auth) return auth.response;

  const db = getDb();
  const type = new URL(request.url).searchParams.get("type");
  const kind = type === "subscribers" ? "subscribers" : type === "clients" ? "clients" : "leads";
  const lines: string[] = [];

  if (kind === "leads") {
    lines.push(
      [
        "Received (UTC)",
        "Type",
        "Status",
        "Name",
        "Email",
        "Phone",
        "Practice",
        "Specialty",
        "Message",
        "Notes",
      ]
        .map(cell)
        .join(","),
    );
    for (const l of db ? await listLeads(db, 1000) : []) {
      lines.push(
        [
          iso(l.createdAt),
          l.type,
          l.status,
          l.name,
          l.email,
          l.phone,
          l.practice,
          l.specialty,
          l.message,
          l.notes,
        ]
          .map(cell)
          .join(","),
      );
    }
  } else if (kind === "clients") {
    lines.push(
      [
        "Added (UTC)",
        "Stage",
        "Practice",
        "Contact",
        "Email",
        "Phone",
        "Specialty",
        "EHR",
        "Plan",
        "Notes",
      ]
        .map(cell)
        .join(","),
    );
    for (const c of db ? await listClients(db, 2000) : []) {
      lines.push(
        [
          iso(c.createdAt),
          c.stage,
          c.practice,
          c.contactName,
          c.email,
          c.phone,
          c.specialty,
          c.ehr,
          c.plan,
          c.notes,
        ]
          .map(cell)
          .join(","),
      );
    }
  } else {
    lines.push(["Subscribed (UTC)", "Email"].map(cell).join(","));
    for (const s of db ? await listSubscribers(db, 5000) : [])
      lines.push([iso(s.createdAt), s.email].map(cell).join(","));
  }

  return new NextResponse(lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="easyclaims-${kind}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
