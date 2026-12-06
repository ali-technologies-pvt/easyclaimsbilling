import { asc, eq } from "drizzle-orm";
import { ArrowLeft, Mail, Phone, UserPlus } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageviews, visitorSessions } from "@/db/schema";
import { LeadControls } from "@/components/admin/LeadControls";
import { LocalTime } from "@/components/admin/LocalTime";
import { PageTitle, Panel, StatusPill } from "@/components/admin/ui";
import { getLead, leadTypeLabel } from "@/lib/admin/leads";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function LeadPage({ params }: { params: Promise<{ key: string }> }) {
  const db = getDb();
  const lead = db ? await getLead(db, (await params).key) : null;
  if (!db || !lead) notFound();

  const [session, views] = lead.visitorId
    ? await Promise.all([
        db.select().from(visitorSessions).where(eq(visitorSessions.id, lead.visitorId)).get(),
        db
          .select()
          .from(pageviews)
          .where(eq(pageviews.sessionId, lead.visitorId))
          .orderBy(asc(pageviews.at))
          .limit(40)
          .all(),
      ])
    : [undefined, []];

  const place = session
    ? [session.city, session.region, session.country].filter(Boolean).join(", ")
    : "";

  return (
    <>
      <Link
        href="/admin/leads"
        className="text-accent mb-3 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold hover:underline"
      >
        <ArrowLeft aria-hidden className="size-4" /> All leads
      </Link>
      <PageTitle title={lead.name}>
        <StatusPill status={lead.status} />
      </PageTitle>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <Panel title={leadTypeLabel[lead.type]}>
            <p className="text-text-muted -mt-2 mb-4 text-sm">
              Received <LocalTime seconds={lead.createdAt} />
            </p>
            <dl className="grid gap-x-6 gap-y-3 text-base sm:grid-cols-2">
              <div>
                <dt className="text-text-muted text-sm">Practice</dt>
                <dd className="text-text font-medium">{lead.practice}</dd>
              </div>
              <div>
                <dt className="text-text-muted text-sm">Specialty</dt>
                <dd className="text-text font-medium">{lead.specialty ?? "Not given"}</dd>
              </div>
              <div>
                <dt className="text-text-muted text-sm">Email</dt>
                <dd>
                  <a
                    href={`mailto:${lead.email}`}
                    className="text-accent inline-flex min-h-10 items-center gap-1.5 font-medium break-all hover:underline"
                  >
                    <Mail aria-hidden className="size-4 shrink-0" />
                    {lead.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-text-muted text-sm">Phone</dt>
                <dd>
                  {lead.phone ? (
                    <a
                      href={`tel:${lead.phone}`}
                      className="text-accent inline-flex min-h-10 items-center gap-1.5 font-medium hover:underline"
                    >
                      <Phone aria-hidden className="size-4" />
                      {lead.phone}
                    </a>
                  ) : (
                    <span className="text-text-muted">Not given</span>
                  )}
                </dd>
              </div>
            </dl>
            {lead.message && (
              <div className="border-border mt-5 border-t pt-4">
                <p className="text-text-muted text-sm">Message</p>
                <p className="text-text mt-1 whitespace-pre-wrap">{lead.message}</p>
              </div>
            )}
          </Panel>

          <Panel title="Before they wrote to you">
            {!session ? (
              <p className="text-text-muted text-sm">
                No visit history for this lead. This happens when the visitor blocks tracking or
                used the form before tracking was switched on.
              </p>
            ) : (
              <>
                <p className="text-text-muted mb-3 text-sm">
                  {[
                    place || "Location unknown",
                    `${session.browser} on ${session.device}`,
                    session.referrer ? `came from ${session.referrer}` : "came directly",
                  ].join(" · ")}
                </p>
                <ol className="border-border space-y-3 border-l pl-4">
                  {views.map((v) => (
                    <li key={v.id} className="relative">
                      <span
                        className="bg-accent absolute top-2 -left-[1.3125rem] size-2 rounded-full"
                        aria-hidden
                      />
                      <p className="text-text font-medium">{v.path}</p>
                      <p className="text-text-muted text-xs">
                        <LocalTime seconds={v.at} />
                      </p>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </Panel>
        </div>

        <Panel title="Follow up" className="h-fit lg:col-span-2">
          <LeadControls leadKey={lead.key} status={lead.status} notes={lead.notes ?? ""} />
          <Link
            href={`/admin/clients/new?lead=${lead.key}`}
            className="border-primary text-primary hover:bg-primary hover:text-background rounded-control mt-6 inline-flex min-h-11 items-center gap-2 border px-5 text-sm font-semibold transition-colors"
          >
            <UserPlus aria-hidden className="size-4" /> Convert to client
          </Link>
        </Panel>
      </div>
    </>
  );
}
