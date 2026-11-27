import { Download } from "lucide-react";
import { LocalTime } from "@/components/admin/LocalTime";
import { PageTitle, Panel } from "@/components/admin/ui";
import { listSubscribers } from "@/lib/admin/leads";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function SubscribersPage() {
  const db = getDb();
  const subscribers = db ? await listSubscribers(db) : [];
  return (
    <>
      <PageTitle title="Newsletter subscribers">
        <a
          href="/admin/api/export?type=subscribers"
          className="border-border text-text hover:border-primary/40 rounded-control bg-background inline-flex min-h-11 items-center gap-2 border px-4 text-sm font-semibold"
        >
          <Download aria-hidden className="size-4" /> Download CSV
        </a>
      </PageTitle>
      <Panel>
        {subscribers.length === 0 ? (
          <p className="text-text-muted text-sm">No subscribers yet.</p>
        ) : (
          <ul className="divide-border divide-y">
            {subscribers.map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3 py-3">
                <a
                  href={`mailto:${s.email}`}
                  className="text-text hover:text-accent min-h-6 truncate font-medium"
                >
                  {s.email}
                </a>
                <span className="text-text-muted shrink-0 text-xs">
                  <LocalTime seconds={s.createdAt} />
                </span>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </>
  );
}
