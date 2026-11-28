import type { Metadata } from "next";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { CTABanner } from "@/components/sections/CTABanner";
import { FullService } from "@/components/sections/FullService";
import { EhrSection } from "@/components/sections/EhrSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { Hero } from "@/components/sections/Hero";
import { KeyBenefits } from "@/components/sections/KeyBenefits";
import { LogoSection } from "@/components/sections/LogoSection";
import { MissionBand } from "@/components/sections/MissionBand";
import { PlatformBand } from "@/components/sections/PlatformBand";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ResultsBand } from "@/components/sections/ResultsBand";
import { StatementReveal } from "@/components/sections/StatementReveal";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { SpecialtiesMarquee } from "@/components/sections/SpecialtiesMarquee";
import { TestimonialSlider } from "@/components/sections/TestimonialSlider";
import { WhyUs } from "@/components/sections/WhyUs";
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
      <StatementReveal />
      <ResultsBand />
      <ServicesShowcase />
      <FullService />
      <SpecialtiesMarquee />
      <WhyUs />
      <ComparisonTable />
      <KeyBenefits />
      <ProcessSteps />
      <PlatformBand />
      <EhrSection />
      <MissionBand />
      <LogoSection
        tone="background"
        title="Top Insurance Payers We Work With"
        description="We submit and follow up claims with the plans your patients carry, from Medicare to the large commercial carriers."
        items={payers}
        label="Insurance payers"
      />
      <TestimonialSlider tone="mint" />
      <FAQSection />
      <CTABanner />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
