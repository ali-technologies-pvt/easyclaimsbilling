import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";
import { cn, tintAt } from "@/lib/utils";

/** All 12 services as colorful tiles. Every tile is a link to its own page. */
export function ServicesShowcase() {
  return (
    <Section tone="background" className="pt-4 md:pt-8">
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

      <RevealGroup
        as="ul"
        className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        stagger={0.05}
      >
        {services.map((service, index) => {
          const tint = tintAt(index + Math.floor(index / 4));
          return (
            <RevealItem as="li" key={service.slug} className="h-full">
              <Link
                href={`/services/${service.slug}`}
                className={cn(
                  "group ease-out-soft flex h-full min-h-60 flex-col rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1",
                  tint.bg,
                )}
              >
                <span className="flex items-start justify-between">
                  <span
                    className={cn(
                      "bg-background grid size-12 place-items-center rounded-2xl",
                      tint.icon,
                    )}
                  >
                    <Icon name={service.icon} className="size-6" />
                  </span>
                  <span className="bg-background text-primary group-hover:bg-primary group-hover:text-background ease-out-soft grid size-10 place-items-center rounded-full transition-[background-color,color,transform] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight aria-hidden="true" className="size-5" />
                  </span>
                </span>
                <span className="text-primary mt-auto block pt-8 text-xl leading-snug font-semibold">
                  {service.title}
                </span>
                <span className="text-text-muted mt-2 block text-[0.9375rem]">
                  {service.shortDescription}
                </span>
              </Link>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
