import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { z } from "zod";
import { notifyAdmins, type PushAlert } from "@/lib/admin/push";
import { getDb } from "@/lib/db";
import {
  clientIp,
  genericError,
  isProduction,
  isSameOrigin,
  verifyTurnstile,
  withinRateLimit,
} from "@/lib/security";

type Db = NonNullable<ReturnType<typeof getDb>>;

type HandlerOptions<S extends z.ZodType> = {
  request: Request;
  /** Short name used for the rate limit key. */
  route: string;
  schema: S;
  /** Saves the submission. May return the new row id so the alert can link to it. */
  save: (db: Db, data: z.infer<S>) => Promise<number | void>;
  notify: (data: z.infer<S>) => Promise<void>;
  /** Push alert for the admin app. */
  alert?: (data: z.infer<S>, id: number | void) => PushAlert;
};

const MAX_BODY_BYTES = 10_000;

/**
 * Shared flow for every form route, following SECURITY.md:
 * origin check, size limit, honeypot, validation, Turnstile, rate limit, save, then email.
 */
export async function handleFormPost<S extends z.ZodType>({
  request,
  route,
  schema,
  save,
  notify,
  alert,
}: HandlerOptions<S>) {
  const fail = (status: number) => NextResponse.json(genericError, { status });

  if (!isSameOrigin(request)) return fail(403);

  const text = await request.text().catch(() => "");
  if (!text || text.length > MAX_BODY_BYTES) return fail(400);

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return fail(400);
  }
  if (typeof body !== "object" || body === null) return fail(400);

  // Honeypot: real visitors never fill this. Pretend it worked so bots learn nothing.
  const trap = (body as Record<string, unknown>).website;
  if (typeof trap === "string" && trap.length > 0) return NextResponse.json({ ok: true });

  const parsed = schema.safeParse(body);
  if (!parsed.success) return fail(400);

  const ip = clientIp(request);
  const token = (body as Record<string, unknown>).turnstileToken;
  const human = await verifyTurnstile(typeof token === "string" ? token : undefined, ip);
  if (!human) return fail(403);

  const db = getDb();
  if (!db) {
    // Without a database, only local development may carry on.
    if (isProduction) return fail(500);
    return NextResponse.json({ ok: true });
  }

  let savedId: number | void;
  try {
    if (!(await withinRateLimit(db, route, ip))) {
      return NextResponse.json(genericError, { status: 429, headers: { "Retry-After": "600" } });
    }
    savedId = await save(db, parsed.data);
  } catch {
    return fail(500);
  }

  // Email and phone alerts never block the response and never fail the request.
  const task = Promise.all([
    notify(parsed.data).catch(() => undefined),
    alert ? notifyAdmins(alert(parsed.data, savedId), db) : undefined,
  ]);
  try {
    getCloudflareContext().ctx.waitUntil(task);
  } catch {
    void task;
  }

  return NextResponse.json({ ok: true });
}

export function methodNotAllowed() {
  return NextResponse.json(genericError, { status: 405, headers: { Allow: "POST" } });
}
