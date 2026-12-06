import { LogoSlider } from "@/components/ui/LogoSlider";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { ehrs } from "@/data/ehrs";

/** Navy band with a slider of EHR and practice management systems. */
export function EhrSection() {
  return (
    <Section tone="dark">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[clamp(1.875rem,1.2rem+2.4vw,3.25rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-balance">
            Compatible with the EHR and PMS platforms you already use
          </h2>
          <p className="text-background/85 mt-4 text-lg text-pretty">
            No new software to learn. We work inside your system, from large hospital platforms to
            small practice tools.
          </p>
        </div>
      </Reveal>
      <Reveal delay={0.1} className="mt-10 md:mt-14">
        <LogoSlider
          items={ehrs}
          label="EHR and practice management systems"
          tone="dark"
          showNames
          viewAllLabel="View all software"
        />
      </Reveal>
    </Section>
  );
}
