import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import type { ServiceSummary } from "@/data/services";

/** Quiet row-style card for the remaining services. */
export function CompactServiceCard({ service }: { service: ServiceSummary }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group border-border bg-background rounded-card ease-out-soft hover:border-primary hover:shadow-soft flex h-full items-center gap-4 border p-4 pr-5 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5"
    >
      <span className="bg-surface text-secondary group-hover:bg-primary group-hover:text-background grid size-12 shrink-0 place-items-center rounded-xl transition-colors duration-300">
        <Icon name={service.icon} className="size-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="text-primary block font-semibold">{service.title}</span>
        <span className="text-small text-text-muted mt-0.5 line-clamp-2 block">
          {service.shortDescription}
        </span>
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="text-text-muted group-hover:text-primary size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}
