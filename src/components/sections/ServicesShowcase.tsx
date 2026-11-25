import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images, type ImageKey } from "@/data/images";
import { services } from "@/data/services";
import { StackCard } from "./StackCard";

/** The three services most clients start with get a large stacking photo card. */
const featured: { slug: string; image: ImageKey }[] = [
  { slug: "revenue-cycle-management", image: "homeCta" },
  { slug: "medical-billing-and-coding", image: "svcNotes" },
  { slug: "no-cost-billing-analysis", image: "homeResults" },
];

export function ServicesShowcase() {
  const featuredSlugs = featured.map((f) => f.slug);
  const rest = services.filter((s) => !featuredSlugs.includes(s.slug));

  return (
    <Section tone="background" className="pt-16 md:pt-24">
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

      <div className="mt-14">
        {featured.map(({ slug, image }, index) => {
          const service = services.find((item) => item.slug === slug);
          if (!service) return null;
          return (
            <StackCard
              key={slug}
              href={`/services/${slug}`}
              title={service.title}
              description={service.shortDescription}
              image={images[image]}
              index={index}
              last={index === featured.length - 1}
            />
          );
        })}
      </div>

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
