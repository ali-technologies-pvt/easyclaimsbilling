import type { Metadata } from "next";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQSection } from "@/components/sections/FAQSection";
import { Hero } from "@/components/sections/Hero";
import { MissionBand } from "@/components/sections/MissionBand";
import { LogoSection } from "@/components/sections/LogoSection";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ResultsBand } from "@/components/sections/ResultsBand";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { SpecialtiesSlider } from "@/components/sections/SpecialtiesSlider";
import { TestimonialSlider } from "@/components/sections/TestimonialSlider";
import { WhyUs } from "@/components/sections/WhyUs";
import { ehrs } from "@/data/ehrs";
import { homeFaqs } from "@/data/faqs";
import { payers } from "@/data/payers";

export const metadata: Metadata = {
  title: { absolute: "Easyclaims Billing | Medical Billing for US Practices" },
  description:
    "Get paid faster with fewer denials. Easyclaims Billing handles claims, follow-up and payer calls for US practices, so you can focus on patients.",
  alternates: { canonical: "/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

/**
 * Section order answers the visitor's questions in turn:
 * What do you do? Why you? How does it work? Is it safe and proven? What do I do next?
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <WhyUs />
      <SpecialtiesSlider tone="surface" />
      <ProcessSteps />
      <MissionBand />
      <LogoSection
        tone="surface"
        title="Top Insurance Payers We Work With"
        description="We know how each payer reads a claim, so yours are sent the way they like to see them."
        items={payers}
        label="Insurance payers"
      />
      <LogoSection
        tone="background"
        title="We Know the Ins and Outs of All Major EHRs/EMRs"
        description="Keep the system your team already uses. We work inside it."
        items={ehrs}
        label="EHR and EMR systems"
      />
      <ResultsBand />
      <TestimonialSlider />
      <FAQSection />
      <CTABanner />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
