import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "@/components/ui/StatCounter";
import { resultStats } from "@/data/home";

export function ResultsBand() {
  return (
    <Section tone="dark">
      <Reveal>
        <SectionHeading
          inverted
          title="Numbers that show up in your bank account"
          description="Faster payments and fewer rejections come from small, careful habits repeated on every claim."
        />
      </Reveal>
      <RevealGroup
        as="dl"
        className="border-background/20 mt-16 grid grid-cols-2 gap-y-12 border-t pt-10 lg:grid-cols-4"
        stagger={0.1}
      >
        {resultStats.map((stat) => (
          <RevealItem
            key={stat.label}
            className="lg:border-background/20 lg:pl-8 lg:first:border-l-0 lg:first:pl-0 lg:[&:not(:first-child)]:border-l"
          >
            <dd className="text-[clamp(2.75rem,1.6rem+4.6vw,5.5rem)] leading-none font-semibold tracking-tight">
              <StatCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
            </dd>
            <dt className="text-background/85 mt-4 max-w-[18ch]">{stat.label}</dt>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
