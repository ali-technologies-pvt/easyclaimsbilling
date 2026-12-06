import { Download, Plus } from "lucide-react";
import Link from "next/link";
import { LocalTime } from "@/components/admin/LocalTime";
import { PageTitle, Panel } from "@/components/admin/ui";
import { clientStageLabel, clientStages, listClients } from "@/lib/admin/clients";
import { getDb } from "@/lib/db";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ClientsPage({
  searchParams,
}: {
  searchParams: Promise<{ stage?: string }>;
}) {
  const { stage } = await searchParams;
  const filter = clientStages.find((s) => s === stage);
  const db = getDb();
  const all = db ? await listClients(db) : [];
  const clients = filter ? all.filter((c) => c.stage === filter) : all;

  const tabs = [
    { label: "All", href: "/admin/clients", value: undefined },
    ...clientStages.map((s) => ({
      label: clientStageLabel[s],
      href: `/admin/clients?stage=${s}`,
      value: s,
    })),
  ];

  return (
    <>
      <PageTitle title="Clients">
        <div className="flex flex-wrap gap-2">
          <a
            href="/admin/api/export?type=clients"
            className="border-border text-text hover:border-primary/40 rounded-control bg-background inline-flex min-h-11 items-center gap-2 border px-4 text-sm font-semibold"
          >
            <Download aria-hidden className="size-4" /> Download CSV
          </a>
          <Link
            href="/admin/clients/new"
            className="bg-primary text-background hover:bg-secondary rounded-control inline-flex min-h-11 items-center gap-2 px-4 text-sm font-semibold"
          >
            <Plus aria-hidden className="size-4" /> Add client
          </Link>
        </div>
      </PageTitle>

      <div className="mb-4 flex flex-wrap gap-2" aria-label="Filter clients">
        {tabs.map((tab) => {
          const count = tab.value ? all.filter((c) => c.stage === tab.value).length : all.length;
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
        {clients.length === 0 ? (
          <p className="text-text-muted text-sm">
            No clients yet. Add one by hand, or open a lead and choose Convert to client.
          </p>
        ) : (
          <ul className="divide-border divide-y">
            {clients.map((client) => (
              <li key={client.id}>
                <Link
                  href={`/admin/clients/${client.id}`}
                  className="hover:bg-surface rounded-control -mx-2 flex items-start gap-3 px-2 py-3 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-text truncate font-semibold">{client.practice}</p>
                    <p className="text-text-muted truncate text-sm">
                      {[client.contactName, client.specialty, client.plan]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    <p className="text-text-muted text-xs">
                      Added <LocalTime seconds={client.createdAt} />
                    </p>
                  </div>
                  <span className="bg-sky text-primary rounded-full px-2.5 py-0.5 text-xs font-semibold">
                    {clientStageLabel[client.stage]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </>
  );
}
