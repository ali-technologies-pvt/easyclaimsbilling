import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { Section, type SectionTone } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Faq } from "@/data/faqs";

/** FAQ accordion with FAQPage structured data. Used on service and listing pages. */
export function FaqBlock({
  faqs,
  title,
  description,
  tone = "surface",
}: {
  faqs: Faq[];
  title: string;
  description?: string;
  tone?: SectionTone;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  return (
    <Section tone={tone}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading eyebrow="Questions" title={title} description={description} />
          </div>
        </Reveal>
        <Reveal className="lg:col-span-8" delay={0.1}>
          <FAQAccordion items={faqs} />
        </Reveal>
      </div>
      <JsonLd data={data} />
    </Section>
  );
}
