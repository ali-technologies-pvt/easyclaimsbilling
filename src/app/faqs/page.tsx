import type { Metadata } from "next";
import { CTABanner } from "@/components/sections/CTABanner";
import { FaqExplorer } from "@/components/sections/faq/FaqExplorer";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { faqGroups } from "@/data/faqs";
import { images } from "@/data/images";

const title = "Medical Billing FAQs";
const description =
  "Answers about pricing, getting started, data security and results. Everything practice owners ask before choosing a medical billing partner.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/faqs" },
  openGraph: { title, description, url: "/faqs", type: "website" },
};

export default function FaqsPage() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups
      .flatMap((g) => g.faqs)
      .map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
  };
  return (
    <>
      <PageHero
        crumbs={[{ label: "FAQs" }]}
        title="Questions practice owners ask us"
        intro="Clear answers about cost, setup, security and results. If yours is missing, we are happy to answer it."
        image={images.heroInset}
      />
      <Section tone="surface">
        <FaqExplorer groups={faqGroups} />
      </Section>
      <CTABanner />
      <JsonLd data={data} />
    </>
  );
}
