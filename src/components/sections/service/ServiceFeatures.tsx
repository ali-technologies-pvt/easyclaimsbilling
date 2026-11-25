import { Check } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ServiceContent } from "@/data/service-content";

export function ServiceFeatures({ content, title }: { content: ServiceContent; title: string }) {
  return (
    <Section tone="background">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="What is included"
          title={`What you get with ${title}`}
          description="Each piece is done by people who know your payers and your specialty."
        />
      </Reveal>
      <RevealGroup
        as="ul"
        className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        stagger={0.07}
      >
        {content.features.map((feature, index) => (
          <RevealItem
            as="li"
            key={feature.title}
            className={`border-border bg-background rounded-card shadow-soft ease-out-soft hover:shadow-lift border p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 ${
              content.features.length % 3 === 1 && index === content.features.length - 1
                ? "lg:col-span-3"
                : ""
            }`}
          >
            <span className="bg-surface text-accent grid size-10 place-items-center rounded-full">
              <Check aria-hidden="true" className="size-5" strokeWidth={2} />
            </span>
            <h3 className="text-h4 text-primary mt-4 font-semibold">{feature.title}</h3>
            <p className="text-text-muted mt-2">{feature.text}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
