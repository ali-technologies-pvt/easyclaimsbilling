import { LogoSlider } from "@/components/ui/LogoSlider";
import { Reveal } from "@/components/ui/Reveal";
import { Section, type SectionTone } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { LogoItem } from "@/data/payers";

type LogoSectionProps = {
  tone: SectionTone;
  title: string;
  description: string;
  items: LogoItem[];
  label: string;
};

/** Heading plus a logo marquee. Used for payers and EHRs. */
export function LogoSection({ tone, title, description, items, label }: LogoSectionProps) {
  return (
    <Section tone={tone} className="overflow-hidden py-16 md:py-20">
      <Reveal>
        <SectionHeading align="center" title={title} description={description} />
      </Reveal>
      <Reveal delay={0.1} className="mt-10">
        <LogoSlider items={items} label={label} viewAllLabel="View all insurances" />
      </Reveal>
    </Section>
  );
}
