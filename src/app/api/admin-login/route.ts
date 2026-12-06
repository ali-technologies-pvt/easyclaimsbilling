import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createSessionToken,
  credentialsValid,
  SESSION_COOKIE,
  SESSION_SECONDS,
} from "@/lib/admin/session";
import { getDb } from "@/lib/db";
import { clientIp, isProduction, isSameOrigin, withinRateLimit } from "@/lib/security";

const noStore = { "Cache-Control": "no-store" };
const schema = z.object({ username: z.string().max(100), password: z.string().max(200) });
const fail = (status: number) => NextResponse.json({ ok: false }, { status, headers: noStore });

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail(403);
  const body = schema.safeParse(await request.json().catch(() => null));
  if (!body.success) return fail(400);

  const db = getDb();
  if (db && !(await withinRateLimit(db, "admin-login", clientIp(request), 8, 900))) {
    return fail(429);
  }

  if (!(await credentialsValid(body.data.username, body.data.password))) return fail(401);

  const response = NextResponse.json({ ok: true }, { headers: noStore });
  response.cookies.set(SESSION_COOKIE, await createSessionToken(), {
    httpOnly: true,
    secure: isProduction,
    sameSite: "strict",
    path: "/admin",
    maxAge: SESSION_SECONDS,
  });
  return response;
}
