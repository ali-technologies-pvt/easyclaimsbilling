import { NextResponse } from "next/server";
import { adminForApi } from "@/lib/admin/guard";
import { notifyAdmins } from "@/lib/admin/push";

export async function POST(request: Request) {
  const auth = await adminForApi(request, { write: true });
  if ("response" in auth) return auth.response;
  await notifyAdmins({
    title: "Test alert",
    body: "Alerts are working on this device.",
    url: "/admin/settings",
    tag: "test",
  });
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
