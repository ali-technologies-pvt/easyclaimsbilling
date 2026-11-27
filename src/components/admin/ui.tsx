import Link from "next/link";
import type { ReactNode } from "react";
import { leadTypeLabel, type Lead, type LeadStatus } from "@/lib/admin/leads";
import { cn } from "@/lib/utils";
import { LocalTime } from "@/components/admin/LocalTime";

export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-primary text-3xl font-semibold tracking-tight">{title}</h1>
      {children}
    </div>
  );
}

export function Panel({
  title,
  action,
  children,
  className,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn("border-border bg-background rounded-panel shadow-soft border p-5", className)}
    >
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="text-primary text-lg font-semibold">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

const statusStyle: Record<LeadStatus, string> = {
  new: "bg-highlight text-primary",
  contacted: "bg-sky text-primary",
  closed: "bg-surface text-text-muted border border-border",
};

export function StatusPill({ status }: { status: LeadStatus }) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
        statusStyle[status],
      )}
    >
      {status}
    </span>
  );
}

export function LeadRow({ lead }: { lead: Lead }) {
  return (
    <li>
      <Link
        href={`/admin/leads/${lead.key}`}
        className="hover:bg-surface rounded-control -mx-2 flex items-start gap-3 px-2 py-3 transition-colors"
      >
        <div className="min-w-0 flex-1">
          <p className="text-text flex items-center gap-2 font-semibold">
            <span className="truncate">{lead.name}</span>
            {lead.status === "new" && (
              <span className="bg-accent size-2 shrink-0 rounded-full" aria-hidden />
            )}
          </p>
          <p className="text-text-muted truncate text-sm">
            {lead.practice} · {leadTypeLabel[lead.type]}
          </p>
          {lead.message && (
            <p className="text-text-muted mt-0.5 line-clamp-1 text-sm">{lead.message}</p>
          )}
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5 text-xs">
          <StatusPill status={lead.status} />
          <span className="text-text-muted">
            <LocalTime seconds={lead.createdAt} />
          </span>
        </div>
      </Link>
    </li>
  );
}
