import { ProgressLine } from "@/components/ui/ProgressLine";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { process } from "@/data/home";

/** Four steps across the page, with a line that fills as you scroll. */
export function ProcessSteps() {
  return (
    <Section tone="teal" className="relative z-10 -mt-10 rounded-t-[2.5rem]">
      <Reveal>
        <SectionHeading inverted title={process.heading} description={process.description} />
      </Reveal>
      <ProgressLine axis="x" inverted className="mt-16">
        <RevealGroup
          as="ol"
          className="grid gap-12 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10"
          stagger={0.12}
        >
          {process.steps.map(({ title, text }, index) => (
            <RevealItem as="li" key={title}>
              <span className="text-background text-[clamp(3.5rem,2.5rem+3vw,5.5rem)] leading-none font-semibold tabular-nums">
                {index + 1}
              </span>
              <h3 className="text-h4 text-background mt-5 font-semibold">{title}</h3>
              <p className="text-background/90 mt-2">{text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </ProgressLine>
    </Section>
  );
}
