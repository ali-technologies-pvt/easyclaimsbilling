import { DrawLine } from "@/components/ui/DrawLine";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "@/components/ui/StatCounter";
import { resultStats } from "@/data/home";

export function ResultsBand() {
  return (
    <Section tone="background">
      <Reveal>
        <SectionHeading
          title="Numbers that show up in your bank account"
          description="Faster payments and fewer rejections come from small, careful habits repeated on every claim."
        />
      </Reveal>
      <RevealGroup
        as="dl"
        className="mt-16 grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4"
        stagger={0.1}
      >
        {resultStats.map((stat) => (
          <RevealItem key={stat.label} className="pt-0">
            <DrawLine className="mb-6" />
            <dd className="text-primary text-[clamp(2.75rem,1.6rem+4.4vw,5.5rem)] leading-none font-semibold tracking-tight">
              <StatCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
            </dd>
            <dt className="text-text-muted mt-4 max-w-[20ch] text-lg">{stat.label}</dt>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
