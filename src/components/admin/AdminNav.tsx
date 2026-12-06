"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Inbox, LayoutDashboard, Mail, Radio, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/leads", label: "Leads", icon: Inbox },
  { href: "/admin/clients", label: "Clients", icon: Briefcase },
  { href: "/admin/visitors", label: "Visitors", icon: Radio },
  { href: "/admin/subscribers", label: "Subscribers", icon: Mail },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminNav({ variant }: { variant: "top" | "bottom" }) {
  const pathname = usePathname();
  const active = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  if (variant === "top") {
    return (
      <nav aria-label="Admin" className="hidden items-center gap-1 md:flex">
        {items.map(({ href, label, icon: Icon, exact }) => (
          <Link
            key={href}
            href={href}
            aria-current={active(href, exact) ? "page" : undefined}
            className={cn(
              "rounded-control flex min-h-10 items-center gap-2 px-3 text-[0.9375rem] font-medium transition-colors",
              active(href, exact)
                ? "bg-background/15 text-background"
                : "text-background/75 hover:bg-background/10 hover:text-background",
            )}
          >
            <Icon aria-hidden className="size-4" />
            {label}
          </Link>
        ))}
      </nav>
    );
  }

  return (
    <nav
      aria-label="Admin"
      className="border-border bg-background fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {items.map(({ href, label, icon: Icon, exact }) => (
        <Link
          key={href}
          href={href}
          aria-current={active(href, exact) ? "page" : undefined}
          className={cn(
            "flex min-h-14 flex-col items-center justify-center gap-0.5 text-[0.625rem] font-medium",
            active(href, exact) ? "text-primary" : "text-text-muted",
          )}
        >
          <Icon aria-hidden className={cn("size-5", active(href, exact) && "text-accent")} />
          {label}
        </Link>
      ))}
    </nav>
  );
}
