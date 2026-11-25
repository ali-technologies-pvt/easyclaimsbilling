import { ServiceCard } from "@/components/cards/ServiceCard";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

export function ServicesOverview() {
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
      <RevealGroup
        as="ul"
        className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        stagger={0.06}
      >
        {services.map((service) => (
          <RevealItem as="li" key={service.slug}>
            <ServiceCard service={service} />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
