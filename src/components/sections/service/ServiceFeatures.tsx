import { Check } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { cn, tintAt } from "@/lib/utils";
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
        className="mt-8 grid gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        stagger={0.07}
      >
        {content.features.map((feature, index) => (
          <RevealItem
            as="li"
            key={feature.title}
            className={cn(
              "ease-out-soft flex items-start gap-4 rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1 sm:block sm:p-7",
              tintAt(index + Math.floor(index / 2)).bg,
              content.features.length % 3 === 1 &&
                index === content.features.length - 1 &&
                "lg:col-span-3",
            )}
          >
            <span className="bg-background text-accent grid size-10 shrink-0 place-items-center rounded-full sm:size-11">
              <Check aria-hidden="true" className="size-5" strokeWidth={2} />
            </span>
            <div>
              <h3 className="text-h4 text-primary font-semibold sm:mt-4">{feature.title}</h3>
              <p className="text-text-muted mt-1.5 sm:mt-2">{feature.text}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
