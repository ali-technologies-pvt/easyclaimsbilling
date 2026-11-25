import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

/**
 * Phase 1 home page: a plain starting point that exercises the foundation
 * (sections, buttons, headings, reveals). Phase 2 replaces it with the full homepage.
 */
export default function HomePage() {
  return (
    <>
      <Section tone="background" className="pt-16 md:pt-24">
        <SectionHeading
          as="h1"
          eyebrow="Medical billing for US practices"
          title="Get paid faster, with fewer denials."
          description="Easyclaims Billing takes care of claims, follow-up and payer calls so you can spend your day with patients, not paperwork."
        />
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={site.cta.primary.href} size="lg" arrow>
            {site.cta.primary.label}
          </Button>
          <Button href={site.cta.secondary.href} variant="secondary" size="lg">
            {site.cta.secondary.label}
          </Button>
        </div>
      </Section>

      <Section tone="surface">
        <Reveal>
          <SectionHeading
            title="Built around how your practice works"
            description="Every practice bills a little differently. We learn yours first, then fit our process to it."
          />
        </Reveal>
        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            [
              "We start with a free review",
              "We look at your claims and payments and show you where money is slipping away.",
            ],
            [
              "You keep your current systems",
              "We work inside the EHR and tools you already use, so nothing changes for your team.",
            ],
            [
              "You see results every month",
              "Clear reports show what was billed, what was paid and what we are chasing.",
            ],
          ].map(([title, text]) => (
            <RevealItem
              key={title}
              className="rounded-card border-border bg-background shadow-soft hover:shadow-lift border p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1"
            >
              <h3 className="text-h4 text-primary font-semibold">{title}</h3>
              <p className="text-text-muted mt-2">{text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section tone="tint">
        <Reveal>
          <SectionHeading
            align="center"
            title="Talk to a person, not a ticket system"
            description="You get a named billing expert who knows your practice and answers when you call."
          />
        </Reveal>
      </Section>
    </>
  );
}
