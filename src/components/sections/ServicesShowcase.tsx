import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FullBleedPhoto } from "@/components/ui/FullBleedPhoto";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images, type ImageKey } from "@/data/images";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

/** The three services most clients start with get a large photo tile. */
const featured: { slug: string; image: ImageKey; className: string }[] = [
  {
    slug: "revenue-cycle-management",
    image: "homeCta",
    className: "min-h-[24rem] lg:col-span-7 lg:row-span-2 lg:min-h-[40rem]",
  },
  {
    slug: "medical-billing-and-coding",
    image: "svcNotes",
    className: "min-h-[17rem] lg:col-span-5",
  },
  {
    slug: "no-cost-billing-analysis",
    image: "homeResults",
    className: "min-h-[17rem] lg:col-span-5",
  },
];

export function ServicesShowcase() {
  const featuredSlugs = featured.map((f) => f.slug);
  const rest = services.filter((s) => !featuredSlugs.includes(s.slug));

  return (
    <Section tone="background" className="pt-24 md:pt-32">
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

      <RevealGroup className="mt-14 grid gap-6 lg:grid-cols-12" stagger={0.1}>
        {featured.map(({ slug, image, className }) => {
          const service = services.find((s) => s.slug === slug);
          if (!service) return null;
          return (
            <RevealItem key={slug} className={cn("relative", className)}>
              <Link
                href={`/services/${slug}`}
                className="group on-dark rounded-panel absolute inset-0 flex flex-col justify-end overflow-hidden"
              >
                <div className="ease-out-soft absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
                  <FullBleedPhoto image={images[image]} sizes="(min-width: 1024px) 60vw, 100vw" />
                </div>
                <span className="bg-primary text-background rounded-card relative m-4 flex items-end justify-between gap-6 p-6 md:m-6 md:max-w-[26rem]">
                  <span>
                    <span className="text-h4 block font-semibold">{service.title}</span>
                    <span className="text-background/90 mt-1.5 block">
                      {service.shortDescription}
                    </span>
                  </span>
                  <span className="bg-background text-primary ease-out-soft grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    <ArrowUpRight aria-hidden="true" className="size-5" />
                  </span>
                </span>
              </Link>
            </RevealItem>
          );
        })}
      </RevealGroup>

      <RevealGroup
        as="ul"
        className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3"
        stagger={0.04}
      >
        {rest.map((service) => (
          <RevealItem as="li" key={service.slug} className="border-border border-t">
            <Link
              href={`/services/${service.slug}`}
              className="group/row flex items-start gap-4 py-6"
            >
              <Icon name={service.icon} className="text-accent mt-1 size-6 shrink-0" />
              <span className="ease-out-soft flex-1 transition-transform duration-300 group-hover/row:translate-x-1">
                <span className="text-primary block text-lg font-semibold">{service.title}</span>
                <span className="text-text-muted mt-1 block">{service.shortDescription}</span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="text-primary ease-out-soft mt-1 size-5 shrink-0 transition-transform duration-300 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5"
              />
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
