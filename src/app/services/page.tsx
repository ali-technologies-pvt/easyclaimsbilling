import type { Metadata } from "next";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { CTABanner } from "@/components/sections/CTABanner";
import { PageHero } from "@/components/sections/PageHero";
import { FaqBlock } from "@/components/sections/service/ServiceFAQ";
import { SpecialtiesSlider } from "@/components/sections/SpecialtiesSlider";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { servicesFaqs } from "@/data/faqs";
import { images } from "@/data/images";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";

const title = "Medical Billing and Practice Growth Services";
const description =
  "Explore 12 services from Easyclaims Billing, including billing and coding, credentialing, A/R management and more, built for US medical practices.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services", type: "website" },
};

export default function ServicesPage() {
  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${site.name} services`,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: absoluteUrl(`/services/${service.slug}`),
    })),
  };

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        title="Everything your practice needs to get paid"
        intro="From the first insurance check to the final payment, our services cover the full billing journey. Choose what you need, and we handle the rest."
        image={images.servicesHero}
      />
      <Section tone="surface">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Our services"
            title="Twelve ways we take work off your plate"
            description="Every service is run by people who know your specialty and your payers."
          />
        </Reveal>
        <RevealGroup
          as="ul"
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.06}
        >
          {services.map((service) => (
            <RevealItem as="li" key={service.slug}>
              <ServiceCard service={service} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
      <SpecialtiesSlider tone="background" />
      <FaqBlock
        faqs={servicesFaqs}
        title="Choosing the right service"
        description="A few quick answers before you decide."
      />
      <CTABanner />
      <JsonLd data={listJsonLd} />
    </>
  );
}
