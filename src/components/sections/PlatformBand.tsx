import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { platform } from "@/data/home";

/** Light band: what you get in one place, plus the kinds of tools we work inside. */
export function PlatformBand() {
  return (
    <Section tone="surface">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <h2 className="text-primary text-[clamp(1.875rem,1.2rem+2.4vw,3.25rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-balance">
            {platform.heading}
          </h2>
          <p className="text-text-muted mt-4 text-lg text-pretty">{platform.text}</p>
          <p className="text-primary mt-8 text-sm font-semibold">Tools we work inside</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {platform.tools.map((tool) => (
              <li
                key={tool}
                className="border-primary/25 text-primary rounded-full border px-3.5 py-1.5 text-sm"
              >
                {tool}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <ul className="grid gap-3 sm:grid-cols-2">
            {platform.items.map((item) => (
              <li
                key={item}
                className="bg-background text-primary flex items-start gap-3 rounded-2xl p-4 font-medium"
              >
                <span className="bg-accent text-background mt-0.5 grid size-6 shrink-0 place-items-center rounded-full">
                  <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
