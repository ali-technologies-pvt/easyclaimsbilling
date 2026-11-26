import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ServiceContent } from "@/data/service-content";

/** Vertical timeline: a numbered marker on a line, one step per row. */
export function ServiceSteps({ content }: { content: ServiceContent }) {
  return (
    <Section tone="sky">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="How it works"
              title="A clear path, one step at a time"
              description="You always know what is happening and who is doing it."
            />
          </div>
        </Reveal>
        <RevealGroup as="ol" className="lg:col-span-8" stagger={0.12}>
          {content.steps.map((step, index) => (
            <RevealItem as="li" key={step.title} className="relative flex gap-6 pb-10 last:pb-0">
              {index < content.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="bg-primary/20 absolute top-14 bottom-0 left-6 w-px"
                />
              )}
              <span className="bg-primary text-background relative grid size-12 shrink-0 place-items-center rounded-full font-semibold">
                {index + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="text-h4 text-primary font-semibold">{step.title}</h3>
                <p className="text-text-muted mt-2 max-w-[56ch]">{step.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
