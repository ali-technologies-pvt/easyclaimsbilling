import { UserRound } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ServiceContent } from "@/data/service-content";

export function ServiceWhoFor({ content }: { content: ServiceContent }) {
  return (
    <Section tone="background">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <SectionHeading
            eyebrow="Who it is for"
            title="Is this right for your practice?"
            description="If one of these sounds familiar, we can probably help."
          />
        </Reveal>
        <RevealGroup as="ul" className="grid gap-5 sm:grid-cols-2 lg:col-span-8" stagger={0.08}>
          {content.whoFor.map((item) => (
            <RevealItem
              as="li"
              key={item.title}
              className="border-border bg-surface rounded-card flex gap-4 border p-6"
            >
              <UserRound aria-hidden="true" className="text-secondary mt-0.5 size-6 shrink-0" />
              <div>
                <h3 className="text-h4 text-primary font-semibold">{item.title}</h3>
                <p className="text-text-muted mt-1.5">{item.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
