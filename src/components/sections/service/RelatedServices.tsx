import { ServiceCard } from "@/components/cards/ServiceCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

export function RelatedServices({ slugs }: { slugs: string[] }) {
  const items = slugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service) => service !== undefined);
  return (
    <Section tone="background">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="Related services"
          title="Services that work well together"
          description="Many practices pair this service with the ones below for a smoother revenue cycle."
        />
      </Reveal>
      <RevealGroup as="ul" className="mt-12 grid gap-5 md:grid-cols-3" stagger={0.1}>
        {items.map((service) => (
          <RevealItem as="li" key={service.slug}>
            <ServiceCard service={service} />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
