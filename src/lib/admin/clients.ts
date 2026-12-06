import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { clients } from "@/db/schema";
import type { getDb } from "@/lib/db";

type Db = NonNullable<ReturnType<typeof getDb>>;

export const clientStages = ["onboarding", "active", "paused", "ended"] as const;
export type ClientStage = (typeof clientStages)[number];

export const clientStageLabel: Record<ClientStage, string> = {
  onboarding: "Onboarding",
  active: "Active",
  paused: "Paused",
  ended: "Ended",
};

/** Shared by the admin form and the API route. */
export const clientSchema = z.object({
  practice: z.string().trim().min(2).max(120),
  contactName: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email().max(160),
  phone: z.string().trim().max(40).optional(),
  specialty: z.string().trim().max(80).optional(),
  ehr: z.string().trim().max(80).optional(),
  plan: z.string().trim().max(160).optional(),
  stage: z.enum(clientStages),
  notes: z.string().trim().max(4000).optional(),
  sourceLead: z
    .string()
    .regex(/^(contact|demo)-\d{1,9}$/)
    .optional(),
});
export type ClientInput = z.infer<typeof clientSchema>;

export type Client = {
  id: number;
  practice: string;
  contactName: string;
  email: string;
  phone: string | null;
  specialty: string | null;
  ehr: string | null;
  plan: string | null;
  stage: ClientStage;
  notes: string | null;
  sourceLead: string | null;
  createdAt: number;
  updatedAt: number;
};

const seconds = (date: Date) => Math.floor(date.getTime() / 1000);
const toStage = (value: string): ClientStage =>
  (clientStages as readonly string[]).includes(value) ? (value as ClientStage) : "onboarding";

const toClient = (row: typeof clients.$inferSelect): Client => ({
  ...row,
  stage: toStage(row.stage),
  createdAt: seconds(row.createdAt),
  updatedAt: seconds(row.updatedAt),
});

export async function listClients(db: Db, limit = 500): Promise<Client[]> {
  const rows = await db.select().from(clients).orderBy(desc(clients.createdAt)).limit(limit).all();
  return rows.map(toClient);
}

export async function getClient(db: Db, id: number): Promise<Client | null> {
  const row = await db.select().from(clients).where(eq(clients.id, id)).get();
  return row ? toClient(row) : null;
}

/** Empty strings become null so the database never stores blank values. */
export const blankToNull = (value: string | undefined) => (value ? value : null);
