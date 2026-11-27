import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "@/components/ui/StatCounter";
import type { ServiceContent } from "@/data/service-content";

export function ServiceBenefits({ content }: { content: ServiceContent }) {
  return (
    <div className="bg-background px-3 py-6 sm:px-5">
      <Section
        tone="dark"
        className="mx-auto max-w-[1760px] rounded-[1.75rem] sm:rounded-[2.25rem]"
      >
        <Reveal>
          <SectionHeading
            inverted
            align="center"
            eyebrow="Benefits and results"
            title="What changes for your practice"
            description="Typical outcomes our clients aim for. Your own numbers will depend on your payers and volume."
          />
        </Reveal>
        <RevealGroup
          as="dl"
          className="mt-8 grid gap-4 sm:mt-14 md:grid-cols-3 lg:gap-6"
          stagger={0.1}
        >
          {content.stats.map((stat) => (
            <RevealItem
              key={stat.label}
              className="bg-highlight text-primary first:bg-highlight [&:nth-child(2)]:bg-mint [&:nth-child(3)]:bg-sky rounded-3xl p-8 text-center"
            >
              <dd className="text-h2 font-semibold">
                <StatCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </dd>
              <dt className="mt-2">{stat.label}</dt>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
    </div>
  );
}
