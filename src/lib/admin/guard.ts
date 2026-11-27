import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { checkAdmin, type AdminUser } from "@/lib/admin/access";
import { isSameOrigin } from "@/lib/security";

/** For admin pages (server components). Returns the signed-in user or the reason for refusing. */
export async function adminForPage() {
  return checkAdmin(await headers());
}

/**
 * For admin API routes. Returns the user, or a ready-made refusal response.
 * Anything that changes data must also come from this site (CSRF defence).
 */
export async function adminForApi(
  request: Request,
  { write = false }: { write?: boolean } = {},
): Promise<{ user: AdminUser } | { response: NextResponse }> {
  const noStore = { "Cache-Control": "no-store" };
  const check = await checkAdmin(request.headers);
  if (!check.ok) {
    const status = check.reason === "not-configured" ? 503 : 401;
    return { response: NextResponse.json({ ok: false }, { status, headers: noStore }) };
  }
  if (write && !isSameOrigin(request)) {
    return { response: NextResponse.json({ ok: false }, { status: 403, headers: noStore }) };
  }
  return { user: check.user };
}
