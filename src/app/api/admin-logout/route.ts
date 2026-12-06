import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/admin/session";
import { isProduction, isSameOrigin } from "@/lib/security";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ ok: false }, { status: 403 });
  const response = NextResponse.redirect(new URL("/admin-login", request.url), 303);
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: isProduction,
    sameSite: "strict",
    path: "/admin",
    maxAge: 0,
  });
  response.headers.set("Cache-Control", "no-store");
  return response;
}
