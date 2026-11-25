"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useRef, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { FadeImage } from "@/components/ui/FadeImage";
import { images } from "@/data/images";
import { services } from "@/data/services";
import { site } from "@/data/site";

const COLUMNS = 3;

type MegaMenuProps = {
  id: string;
  onNavigate: () => void;
};

/** Wide panel listing all 12 services plus a featured card. */
export function MegaMenu({ id, onNavigate }: MegaMenuProps) {
  const gridRef = useRef<HTMLUListElement>(null);
  const featured = images.megaMenuFeatured;

  // Arrow keys move through the grid. Escape is handled by the header.
  function onKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    const links = Array.from(gridRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (index === -1) return;

    const moves: Record<string, number> = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowDown: COLUMNS,
      ArrowUp: -COLUMNS,
    };
    let next: number | undefined;
    if (event.key in moves) next = index + moves[event.key];
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = links.length - 1;
    if (next === undefined) return;

    event.preventDefault();
    links[Math.min(Math.max(next, 0), links.length - 1)]?.focus();
  }

  return (
    <div
      id={id}
      role="region"
      aria-label="Services menu"
      className="glass shadow-lift rounded-panel bg-background/90 p-4 sm:p-6"
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div>
          <ul
            ref={gridRef}
            onKeyDown={onKeyDown}
            className="grid grid-cols-3 gap-x-2 gap-y-1"
            aria-label="All services"
          >
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  onClick={onNavigate}
                  className="group hover:bg-surface focus-visible:bg-surface flex h-full items-start gap-3 rounded-xl p-3 transition-colors duration-200"
                >
                  <span className="bg-surface text-secondary group-hover:bg-primary group-hover:text-background group-focus-visible:bg-primary group-focus-visible:text-background mt-0.5 grid size-10 shrink-0 place-items-center rounded-lg transition-[transform,background-color,color] duration-200">
                    <Icon name={service.icon} className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="text-primary block text-[0.9375rem] leading-snug font-semibold">
                      {service.title}
                    </span>
                    <span className="text-small text-text-muted mt-0.5 block leading-snug">
                      {service.shortDescription}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-border mt-3 border-t pt-3 pl-3">
            <Link
              href="/services"
              onClick={onNavigate}
              className="group text-small text-accent hover:text-primary inline-flex items-center gap-2 py-2 font-semibold transition-colors"
            >
              View all services
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        <aside className="rounded-card bg-primary text-background relative flex min-h-64 flex-col justify-end overflow-hidden p-6">
          {featured.src && (
            <>
              <FadeImage
                src={featured.src}
                alt={featured.alt}
                fill
                sizes="300px"
                className="object-cover"
              />
              <div aria-hidden="true" className="bg-primary/70 absolute inset-0" />
            </>
          )}
          <div className="relative">
            <p className="text-h4 leading-snug font-semibold text-balance">
              Not sure where your revenue is leaking?
            </p>
            <p className="text-small text-background/85 mt-2">
              A billing expert reviews your numbers and shows you what to fix. No cost, no
              obligation.
            </p>
            <Button
              href={site.cta.primary.href}
              variant="inverse"
              arrow
              onClick={onNavigate}
              className="mt-5 w-full"
            >
              {site.cta.primary.label}
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
