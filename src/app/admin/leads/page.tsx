import { Download } from "lucide-react";
import Link from "next/link";
import { LeadRow, PageTitle, Panel } from "@/components/admin/ui";
import { leadStatuses, listLeads } from "@/lib/admin/leads";
import { getDb } from "@/lib/db";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const filter = leadStatuses.find((s) => s === status);
  const db = getDb();
  const all = db ? await listLeads(db) : [];
  const leads = filter ? all.filter((l) => l.status === filter) : all;

  const tabs = [
    { label: "All", href: "/admin/leads", value: undefined },
    ...leadStatuses.map((s) => ({
      label: s[0]!.toUpperCase() + s.slice(1),
      href: `/admin/leads?status=${s}`,
      value: s,
    })),
  ];

  return (
    <>
      <PageTitle title="Leads">
        <a
          href="/admin/api/export?type=leads"
          className="border-border text-text hover:border-primary/40 rounded-control bg-background inline-flex min-h-11 items-center gap-2 border px-4 text-sm font-semibold"
        >
          <Download aria-hidden className="size-4" /> Download CSV
        </a>
      </PageTitle>

      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Filter leads">
        {tabs.map((tab) => {
          const count = tab.value ? all.filter((l) => l.status === tab.value).length : all.length;
          const active = tab.value === filter;
          return (
            <Link
              key={tab.label}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors",
                active
                  ? "border-primary bg-primary text-background"
                  : "border-border bg-background text-text hover:border-primary/40",
              )}
            >
              {tab.label}
              <span className={cn("text-xs", active ? "text-background/80" : "text-text-muted")}>
                {count}
              </span>
            </Link>
          );
        })}
      </div>

      <Panel>
        {leads.length === 0 ? (
          <p className="text-text-muted text-sm">Nothing here yet.</p>
        ) : (
          <ul className="divide-border divide-y">
            {leads.map((lead) => (
              <LeadRow key={lead.key} lead={lead} />
            ))}
          </ul>
        )}
      </Panel>
    </>
  );
}
