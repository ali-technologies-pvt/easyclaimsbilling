import { desc } from "drizzle-orm";
import { visitorSessions } from "@/db/schema";
import { LiveVisitors } from "@/components/admin/LiveVisitors";
import { LocalTime } from "@/components/admin/LocalTime";
import { PageTitle, Panel } from "@/components/admin/ui";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function VisitorsPage() {
  const db = getDb();
  const recent = db
    ? await db
        .select()
        .from(visitorSessions)
        .orderBy(desc(visitorSessions.firstSeen))
        .limit(60)
        .all()
    : [];

  return (
    <>
      <PageTitle title="Visitors" />
      <Panel title="Live now">
        <LiveVisitors showTotals />
      </Panel>

      <Panel title="Recent visits" className="mt-6">
        {recent.length === 0 ? (
          <p className="text-text-muted text-sm">
            Visits appear here once people open the website.
          </p>
        ) : (
          <ul className="divide-border divide-y">
            {recent.map((v) => (
              <li key={v.id} className="flex items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="text-text truncate font-medium">
                    {[v.city, v.country].filter(Boolean).join(", ") || "Unknown location"}
                  </p>
                  <p className="text-text-muted truncate text-sm">
                    Landed on <span className="text-text font-medium">{v.landingPath}</span> ·{" "}
                    {v.pageviews} page{v.pageviews === 1 ? "" : "s"}
                  </p>
                  <p className="text-text-muted text-xs">
                    {v.browser} on {v.device} · {v.referrer ? `from ${v.referrer}` : "direct"}
                  </p>
                </div>
                <span className="text-text-muted shrink-0 text-xs">
                  <LocalTime seconds={v.firstSeen} />
                </span>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </>
  );
}
