import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators/contact";

/**
 * TEMPORARY Phase 2 stub so the homepage form can be tested.
 * It validates input but does NOT store or email anything yet.
 * Phase 6 replaces it with the full SECURITY.md route (Turnstile, rate limit, D1, Resend).
 */
const generic = { ok: false, error: "Something went wrong. Please try again." };

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json(generic, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json(generic, { status: 400 });

  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json(generic, { status: 405, headers: { Allow: "POST" } });
}
