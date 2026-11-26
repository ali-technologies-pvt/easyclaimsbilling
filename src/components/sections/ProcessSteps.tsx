import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { process } from "@/data/home";

const colors = ["bg-highlight", "bg-mint", "bg-sky", "bg-surface"];

/** Four steps as colorful cards on a navy band. */
export function ProcessSteps() {
  return (
    <div className="bg-background px-3 sm:px-5">
      <Section
        tone="dark"
        className="mx-auto max-w-[1760px] rounded-[1.75rem] sm:rounded-[2.25rem]"
      >
        <Reveal>
          <SectionHeading inverted title={process.heading} description={process.description} />
        </Reveal>
        <RevealGroup
          as="ol"
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.1}
        >
          {process.steps.map(({ title, text, icon: StepIcon }, index) => (
            <RevealItem as="li" key={title} className="h-full">
              <div className={`${colors[index]} text-primary flex h-full flex-col rounded-3xl p-7`}>
                <span className="flex items-center justify-between">
                  <span className="bg-primary text-background grid size-11 place-items-center rounded-full text-lg font-semibold tabular-nums">
                    {index + 1}
                  </span>
                  <StepIcon aria-hidden="true" className="size-7" strokeWidth={1.75} />
                </span>
                <h3 className="text-h4 mt-12 font-semibold">{title}</h3>
                <p className="mt-2">{text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
    </div>
  );
}
