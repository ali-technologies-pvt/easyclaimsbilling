import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { process } from "@/data/home";

export function ProcessSteps() {
  return (
    <Section tone="background">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="How it works"
          title={process.heading}
          description={process.description}
        />
      </Reveal>
      <RevealGroup
        as="ol"
        className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        stagger={0.12}
      >
        {process.steps.map(({ title, text, icon: Icon }, index) => (
          <RevealItem as="li" key={title} className="relative">
            {/* Connector line between steps on wide screens */}
            {index < process.steps.length - 1 && (
              <span
                aria-hidden="true"
                className="bg-border absolute top-7 left-16 hidden h-px w-[calc(100%-3rem)] lg:block"
              />
            )}
            <span className="bg-primary text-background relative grid size-14 place-items-center rounded-full">
              <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
            </span>
            <p className="text-small text-accent mt-5 font-semibold tracking-wide uppercase">
              Step {index + 1}
            </p>
            <h3 className="text-h4 text-primary mt-1 font-semibold">{title}</h3>
            <p className="text-text-muted mt-2">{text}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
