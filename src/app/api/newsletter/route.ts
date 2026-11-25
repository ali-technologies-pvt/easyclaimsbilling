import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validators/newsletter";

/**
 * TEMPORARY Phase 1 stub so the footer form can be tested.
 * It validates input but does NOT store anything yet.
 * Phase 6 replaces it with the full SECURITY.md route (Turnstile, rate limit, D1, email).
 */
const generic = { ok: false, error: "Something went wrong. Please try again." };

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json(generic, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json(generic, { status: 400 });

  // Honeypot filled in: pretend it worked.
  if (parsed.data.website) return NextResponse.json({ ok: true });

  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json(generic, { status: 405, headers: { Allow: "POST" } });
}
