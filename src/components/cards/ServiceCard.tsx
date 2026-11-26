import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { cn, tintFor } from "@/lib/utils";
import type { ServiceSummary } from "@/data/services";

export function ServiceCard({ service }: { service: ServiceSummary }) {
  const tint = tintFor(service.slug);
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group border-border bg-background rounded-card shadow-soft ease-out-soft hover:border-secondary/40 hover:shadow-lift flex h-full flex-col border p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1"
    >
      <span
        className={cn(
          "group-hover:bg-primary group-hover:text-background grid size-12 place-items-center rounded-xl transition-colors duration-300",
          tint.bg,
          tint.icon,
        )}
      >
        <Icon name={service.icon} className="size-6" />
      </span>
      <h3 className="text-h4 text-primary mt-5 font-semibold">{service.title}</h3>
      <p className="text-text-muted mt-2 flex-1">{service.shortDescription}</p>
      <span className="text-accent mt-5 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold">
        Learn more
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
