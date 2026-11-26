import Link from "next/link";
import { blogCategories } from "@/data/blog";
import { cn, slugify } from "@/lib/utils";

/** Category filter links. Each category has its own page so it can be indexed. */
export function BlogCategoryNav({ active }: { active?: string }) {
  const items = [
    { label: "All articles", href: "/blog", on: !active },
    ...blogCategories.map((c) => ({
      label: c,
      href: `/blog/category/${slugify(c)}`,
      on: active === c,
    })),
  ];
  return (
    <nav aria-label="Blog categories">
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={item.on ? "page" : undefined}
              className={cn(
                "rounded-control inline-flex min-h-11 items-center border px-4 font-semibold transition-colors",
                item.on
                  ? "bg-primary text-background border-primary"
                  : "border-border text-primary hover:border-secondary/60 bg-background",
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
