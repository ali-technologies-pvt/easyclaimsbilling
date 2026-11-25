import { ImageSlot } from "@/components/ui/ImageSlot";
import { ProgressLine } from "@/components/ui/ProgressLine";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { process } from "@/data/home";
import { images } from "@/data/images";

export function ProcessSteps() {
  return (
    <Section tone="teal">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <SectionHeading inverted title={process.heading} description={process.description} />
            </Reveal>
            <Reveal delay={0.1} className="mt-10 hidden lg:block">
              <ImageSlot
                image={images.svcNotes}
                parallax
                sizes="(min-width: 1024px) 480px, 92vw"
                className="rounded-panel aspect-[4/3] w-full"
              />
            </Reveal>
          </div>
        </div>

        <ProgressLine inverted className="lg:col-span-7">
          <ol>
            {process.steps.map(({ title, text }, index) => (
              <li key={title} className="pb-14 pl-8 last:pb-0 md:pl-12">
                <Reveal>
                  <span className="text-background text-[clamp(3rem,2rem+3vw,4.5rem)] leading-none font-semibold tabular-nums">
                    {index + 1}
                  </span>
                  <h3 className="text-h3 text-background mt-3 font-semibold">{title}</h3>
                  <p className="text-background/90 mt-2 max-w-[48ch] text-lg">{text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </ProgressLine>
      </div>
    </Section>
  );
}
