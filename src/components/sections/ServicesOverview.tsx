import { CompactServiceCard } from "@/components/cards/CompactServiceCard";
import { FeaturedServiceCard } from "@/components/cards/FeaturedServiceCard";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images, type ImageKey } from "@/data/images";
import { services } from "@/data/services";

/** The three services most clients start with get a photo card. */
const featured: { slug: string; image: ImageKey }[] = [
  { slug: "revenue-cycle-management", image: "svcMonitor" },
  { slug: "medical-billing-and-coding", image: "svcNotes" },
  { slug: "no-cost-billing-analysis", image: "svcHands" },
];

export function ServicesOverview() {
  const featuredSlugs = featured.map((item) => item.slug);
  const rest = services.filter((service) => !featuredSlugs.includes(service.slug));

  return (
    <Section tone="surface">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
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

      <RevealGroup as="ul" className="mt-12 grid gap-6 md:grid-cols-3" stagger={0.1}>
        {featured.map(({ slug, image }) => {
          const service = services.find((item) => item.slug === slug);
          if (!service) return null;
          return (
            <RevealItem as="li" key={slug}>
              <FeaturedServiceCard service={service} image={images[image]} />
            </RevealItem>
          );
        })}
      </RevealGroup>

      <RevealGroup as="ul" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
        {rest.map((service) => (
          <RevealItem as="li" key={service.slug}>
            <CompactServiceCard service={service} />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
