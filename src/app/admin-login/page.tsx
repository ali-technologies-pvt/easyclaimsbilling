import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { checkAdmin } from "@/lib/admin/access";
import { headers } from "next/headers";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Admin sign in" },
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const check = await checkAdmin(await headers());
  if (check.ok) redirect("/admin");

  return (
    <main className="bg-surface grid min-h-dvh place-items-center px-5">
      <div className="border-border bg-background rounded-panel shadow-soft w-full max-w-sm border p-8">
        <Image
          src="/admin-icons/icon-192.png"
          alt=""
          width={44}
          height={44}
          className="rounded-xl"
        />
        <h1 className="text-primary mt-4 text-2xl font-semibold">Easyclaims Admin</h1>
        <p className="text-text-muted mt-1 text-base">Sign in to see leads and clients.</p>
        <LoginForm />
      </div>
    </main>
  );
}
