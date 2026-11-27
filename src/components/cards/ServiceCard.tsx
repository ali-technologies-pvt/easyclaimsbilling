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
      className="group border-border bg-background shadow-soft ease-out-soft hover:border-secondary/40 hover:shadow-lift flex h-full gap-4 rounded-3xl border p-5 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 sm:flex-col sm:gap-0 sm:p-6"
    >
      <span
        className={cn(
          "group-hover:bg-primary group-hover:text-background grid size-11 shrink-0 place-items-center rounded-xl transition-colors duration-300 sm:size-12",
          tint.bg,
          tint.icon,
        )}
      >
        <Icon name={service.icon} className="size-6" />
      </span>
      <div className="flex flex-1 flex-col">
        <h3 className="text-h4 text-primary font-semibold sm:mt-5">{service.title}</h3>
        <p className="text-text-muted mt-1.5 flex-1 sm:mt-2">{service.shortDescription}</p>
        <span className="text-accent mt-3 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold sm:mt-5">
          Learn more
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
