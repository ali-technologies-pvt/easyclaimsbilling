import { Inbox, Mail, UserPlus } from "lucide-react";
import Link from "next/link";
import { LiveVisitors } from "@/components/admin/LiveVisitors";
import { LeadRow, PageTitle, Panel } from "@/components/admin/ui";
import { listLeads, listSubscribers } from "@/lib/admin/leads";
import { getDb } from "@/lib/db";
import { nowSeconds } from "@/lib/visitors";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const db = getDb();
  const [leads, subscribers] = db
    ? await Promise.all([listLeads(db, 100), listSubscribers(db, 1000)])
    : [[], []];
  const fresh = leads.filter((l) => l.status === "new");
  const weekAgo = nowSeconds() - 7 * 86400;

  const stats = [
    {
      label: "New leads",
      value: fresh.length,
      icon: UserPlus,
      href: "/admin/leads?status=new",
      tone: "bg-highlight",
    },
    {
      label: "Leads this week",
      value: leads.filter((l) => l.createdAt > weekAgo).length,
      icon: Inbox,
      href: "/admin/leads",
      tone: "bg-mint",
    },
    {
      label: "Subscribers",
      value: subscribers.length,
      icon: Mail,
      href: "/admin/subscribers",
      tone: "bg-sky",
    },
  ];

  return (
    <>
      <PageTitle title="Overview" />

      {!db && (
        <p className="bg-sky text-primary rounded-control mb-6 p-3 text-sm">
          No database is connected in this environment, so there is no data to show. On the live
          site this fills in automatically.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon, href, tone }) => (
          <Link
            key={label}
            href={href}
            className={`${tone} text-primary rounded-panel p-5 transition-transform hover:-translate-y-0.5`}
          >
            <Icon aria-hidden className="size-5" />
            <p className="mt-4 text-4xl font-semibold tabular-nums">{value}</p>
            <p className="text-sm font-medium">{label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel
          title="Live on the website"
          action={
            <Link
              href="/admin/visitors"
              className="text-accent text-sm font-semibold hover:underline"
            >
              All visitors
            </Link>
          }
        >
          <LiveVisitors limit={5} />
        </Panel>

        <Panel
          title="Latest leads"
          action={
            <Link href="/admin/leads" className="text-accent text-sm font-semibold hover:underline">
              See all
            </Link>
          }
        >
          {leads.length === 0 ? (
            <p className="text-text-muted text-sm">
              No leads yet. Every contact and billing analysis form lands here.
            </p>
          ) : (
            <ul className="divide-border divide-y">
              {leads.slice(0, 6).map((lead) => (
                <LeadRow key={lead.key} lead={lead} />
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}
