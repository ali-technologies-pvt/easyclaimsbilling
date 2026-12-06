import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { forbidden, redirect } from "next/navigation";
import { AdminNav } from "@/components/admin/AdminNav";
import { AdminPwa } from "@/components/admin/AdminPwa";
import { adminForPage } from "@/lib/admin/guard";
import { passwordLoginConfigured } from "@/lib/admin/session";

export const metadata: Metadata = {
  title: { absolute: "Easyclaims Admin" },
  robots: { index: false, follow: false },
  icons: { icon: "/admin-icons/icon-192.png", apple: "/admin-icons/icon-192.png" },
  appleWebApp: { capable: true, title: "Easyclaims", statusBarStyle: "default" },
};

// The browser address bar color must be a literal value, so it matches --color-primary here.
export const viewport: Viewport = { themeColor: "#052259" };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const check = await adminForPage();

  if (!check.ok) {
    // Missing or invalid Cloudflare Access token: answer 403.
    if (check.reason === "login") redirect("/admin-login");
    if (check.reason === "unauthorized") forbidden();
    return (
      <div className="bg-surface grid min-h-dvh place-items-center px-5">
        <div className="border-border bg-background rounded-panel shadow-soft max-w-md border p-8 text-center">
          <h1 className="text-primary text-2xl font-semibold">Admin is not switched on yet</h1>
          <p className="text-text-muted mt-3 text-base">
            Set up Cloudflare Access for this site and add ACCESS_TEAM_DOMAIN and ACCESS_AUD. Until
            then the admin stays closed on purpose.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-dvh pb-24 md:pb-10">
      <link rel="manifest" href="/admin/manifest.webmanifest" crossOrigin="use-credentials" />
      <AdminPwa />
      <header className="on-dark bg-primary text-background sticky top-0 z-40 pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4">
          <Link href="/admin" className="flex items-center gap-2.5 font-semibold">
            <Image
              src="/admin-icons/icon-192.png"
              alt=""
              width={28}
              height={28}
              className="rounded-md"
            />
            Easyclaims Admin
          </Link>
          <div className="flex items-center gap-2">
            <AdminNav variant="top" />
            {passwordLoginConfigured() && (
              <form action="/api/admin-logout" method="post">
                <button
                  type="submit"
                  className="text-background/75 hover:bg-background/10 hover:text-background rounded-control min-h-10 px-3 text-[0.9375rem] font-medium transition-colors"
                >
                  Sign out
                </button>
              </form>
            )}
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-4 py-6 sm:py-8">{children}</div>
      <AdminNav variant="bottom" />
    </div>
  );
}
