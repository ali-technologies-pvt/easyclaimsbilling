import { desc, eq } from "drizzle-orm";
import { contactSubmissions, demoRequests, newsletterSubscribers } from "@/db/schema";
import type { getDb } from "@/lib/db";

type Db = NonNullable<ReturnType<typeof getDb>>;

export type LeadType = "contact" | "demo";
export type LeadStatus = "new" | "contacted" | "closed";
export const leadStatuses: LeadStatus[] = ["new", "contacted", "closed"];

export const leadTypeLabel: Record<LeadType, string> = {
  contact: "Contact message",
  demo: "Free billing analysis",
};

export type Lead = {
  key: string;
  type: LeadType;
  id: number;
  name: string;
  email: string;
  phone: string | null;
  practice: string;
  specialty: string | null;
  message: string | null;
  status: LeadStatus;
  notes: string | null;
  visitorId: string | null;
  /** Seconds since the Unix epoch. */
  createdAt: number;
};

const toStatus = (value: string): LeadStatus =>
  leadStatuses.includes(value as LeadStatus) ? (value as LeadStatus) : "new";
const seconds = (date: Date) => Math.floor(date.getTime() / 1000);

export function parseLeadKey(key: string): { type: LeadType; id: number } | null {
  const match = /^(contact|demo)-(\d{1,9})$/.exec(key);
  return match ? { type: match[1] as LeadType, id: Number(match[2]) } : null;
}

type Row = typeof contactSubmissions.$inferSelect;
const toLead = (type: LeadType, row: Row): Lead => ({
  key: `${type}-${row.id}`,
  type,
  id: row.id,
  name: row.name,
  email: row.email,
  phone: row.phone,
  practice: row.practice,
  specialty: row.specialty,
  message: row.message,
  status: toStatus(row.status),
  notes: row.notes,
  visitorId: row.visitorId,
  createdAt: seconds(row.createdAt),
});

/** Contact messages and billing analysis requests in one list, newest first. */
export async function listLeads(db: Db, limit = 200): Promise<Lead[]> {
  const [contacts, demos] = await Promise.all([
    db
      .select()
      .from(contactSubmissions)
      .orderBy(desc(contactSubmissions.createdAt))
      .limit(limit)
      .all(),
    db.select().from(demoRequests).orderBy(desc(demoRequests.createdAt)).limit(limit).all(),
  ]);
  return [
    ...contacts.map((r) => toLead("contact", r)),
    ...demos.map((r) => toLead("demo", r)),
  ].sort((a, b) => b.createdAt - a.createdAt);
}

export async function getLead(db: Db, key: string): Promise<Lead | null> {
  const parsed = parseLeadKey(key);
  if (!parsed) return null;
  const table = parsed.type === "contact" ? contactSubmissions : demoRequests;
  const row = await db.select().from(table).where(eq(table.id, parsed.id)).get();
  return row ? toLead(parsed.type, row) : null;
}

export async function listSubscribers(db: Db, limit = 500) {
  const rows = await db
    .select()
    .from(newsletterSubscribers)
    .orderBy(desc(newsletterSubscribers.createdAt))
    .limit(limit)
    .all();
  return rows.map((r) => ({ id: r.id, email: r.email, createdAt: seconds(r.createdAt) }));
}
