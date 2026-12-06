import type { Metadata } from "next";
import { Suspense } from "react";
import { CTABanner } from "@/components/sections/CTABanner";
import { PageHero } from "@/components/sections/PageHero";
import { SpecialtiesExplorer } from "@/components/sections/specialty/SpecialtiesExplorer";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { images } from "@/data/images";
import { site } from "@/data/site";
import { specialties } from "@/data/specialties";
import { absoluteUrl } from "@/lib/seo";

const title = "Medical Billing for 55 Specialties";
const description =
  "Find your specialty and see how Easyclaims Billing handles its codes, payer rules and denials, from cardiology and dermatology to home health and urgent care.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/specialties" },
  openGraph: { title, description, url: "/specialties", type: "website" },
};

export default function SpecialtiesPage() {
  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${site.name} specialties`,
    itemListElement: specialties.map((s, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: s.name,
      url: absoluteUrl(`/specialties/${s.slug}`),
    })),
  };
  return (
    <>
      <PageHero
        crumbs={[{ label: "Specialties" }]}
        title="Billing that speaks your specialty"
        intro="Every specialty has its own codes, rules and payer habits. Search for yours and see how we keep claims clean and payments on time."
        image={images.specialtiesHero}
      />
      <Section tone="surface">
        <Suspense fallback={<div className="min-h-96" />}>
          <SpecialtiesExplorer />
        </Suspense>
      </Section>
      <CTABanner />
      <JsonLd data={listJsonLd} />
    </>
  );
}
