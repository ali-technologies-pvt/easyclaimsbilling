import { Button } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeFaqs } from "@/data/faqs";
import { site } from "@/data/site";

export function FAQSection() {
  return (
    <Section tone="background">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Questions"
              title="Good questions, honest answers"
              description="Cost, onboarding, data and leaving are the things owners ask us most."
            />
            <p className="text-text-muted mt-8">Still wondering about something?</p>
            <Button href={site.cta.secondary.href} variant="secondary" className="mt-3">
              {site.cta.secondary.label}
            </Button>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-8" delay={0.1}>
          <FAQAccordion items={homeFaqs} />
        </Reveal>
      </div>
    </Section>
  );
}
