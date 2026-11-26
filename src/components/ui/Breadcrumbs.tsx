import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/ui/JsonLd";
import { absoluteUrl } from "@/lib/seo";

export type Crumb = { label: string; href?: string };

/** Visible breadcrumb trail plus BreadcrumbList structured data. */
export function Breadcrumbs({ items, inverted = false }: { items: Crumb[]; inverted?: boolean }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={`text-small flex flex-wrap items-center gap-1.5 ${inverted ? "text-background/80" : "text-text-muted"}`}
      >
        {all.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {index > 0 && <ChevronRight aria-hidden="true" className="size-4" />}
            {item.href ? (
              <Link
                href={item.href}
                className={`underline-offset-4 hover:underline ${inverted ? "hover:text-background" : "hover:text-primary"}`}
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className={`font-medium ${inverted ? "text-background" : "text-primary"}`}
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={data} />
    </nav>
  );
}
