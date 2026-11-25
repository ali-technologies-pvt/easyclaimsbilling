"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images, type ImageKey } from "@/data/images";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

/** Photos shown in the preview panel. Services share them in turn. */
const previews: ImageKey[] = [
  "svcMonitor",
  "svcNotes",
  "svcHands",
  "homeWhy",
  "aboutHero",
  "megaMenuFeatured",
];

/** Services that have a more fitting photo than the rotating default. */
const bySlug: Record<string, ImageKey> = {
  "dental-billing": "svcHands",
  "provider-credentialing": "svcNotes",
  "prior-authorization": "svcNotes",
  "healthcare-bi": "svcMonitor",
};

export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const activeKey: ImageKey = bySlug[services[active].slug] ?? previews[active % previews.length];

  return (
    <Section tone="background">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal>
          <SectionHeading
            title="Everything your practice needs to get paid"
            description="From the first eligibility check to the final payment, we cover every step of your revenue cycle."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <Button href="/services" variant="secondary" arrow>
            View all services
          </Button>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <ul className="lg:col-span-7">
          {services.map((service, index) => (
            <li key={service.slug} className="border-border border-t last:border-b">
              <Link
                href={`/services/${service.slug}`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className="group/row relative flex items-center justify-between gap-6 overflow-hidden py-5 md:py-6"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "bg-accent-bright ease-out-soft absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 transition-transform duration-500",
                    active === index && "scale-x-100",
                  )}
                />
                <span className="ease-out-soft transition-transform duration-300 group-hover/row:translate-x-2 group-focus-visible/row:translate-x-2">
                  <span className="text-h3 text-primary block font-semibold">{service.title}</span>
                  <span className="text-text-muted mt-1 block max-w-[46ch]">
                    {service.shortDescription}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="text-primary ease-out-soft size-6 shrink-0 transition-transform duration-300 group-hover/row:translate-x-1 group-hover/row:-translate-y-1"
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-28">
            <div
              aria-hidden="true"
              className="rounded-panel bg-tint relative aspect-[4/5] w-full overflow-hidden"
            >
              {previews.map((key) => (
                <div
                  key={key}
                  className={cn(
                    "ease-out-soft absolute inset-0 transition-opacity duration-500",
                    activeKey === key ? "opacity-100" : "opacity-0",
                  )}
                >
                  <ImageSlot
                    image={images[key]}
                    sizes="(min-width: 1280px) 480px, 40vw"
                    className="size-full border-0"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
