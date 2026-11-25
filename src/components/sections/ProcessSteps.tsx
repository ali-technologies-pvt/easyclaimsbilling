import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { process } from "@/data/home";
import { images } from "@/data/images";

export function ProcessSteps() {
  const hasPhoto = Boolean(images.aboutTeam.src);
  return (
    <Section tone="background">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        {hasPhoto && (
          <Reveal className="lg:col-span-5">
            <ImageSlot
              image={images.aboutTeam}
              parallax
              sizes="(min-width: 1024px) 480px, 92vw"
              className="rounded-panel mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none"
            />
          </Reveal>
        )}
        <div className={hasPhoto ? "lg:col-span-7" : "lg:col-span-12"}>
          <Reveal>
            <SectionHeading
              eyebrow="How it works"
              title={process.heading}
              description={process.description}
            />
          </Reveal>
          <RevealGroup as="ol" className="mt-10" stagger={0.12}>
            {process.steps.map(({ title, text, icon: Icon }, index) => (
              <RevealItem as="li" key={title} className="relative flex gap-5 pb-9 last:pb-0">
                {index < process.steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="bg-border absolute top-14 bottom-0 left-7 w-px"
                  />
                )}
                <span className="bg-primary text-background relative grid size-14 shrink-0 place-items-center rounded-full">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
                </span>
                <div className="pt-1">
                  <p className="text-small text-accent font-semibold tracking-wide uppercase">
                    Step {index + 1}
                  </p>
                  <h3 className="text-h4 text-primary mt-0.5 font-semibold">{title}</h3>
                  <p className="text-text-muted mt-1.5 max-w-[48ch]">{text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </Section>
  );
}
