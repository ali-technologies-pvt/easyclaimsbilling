import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CTABanner } from "@/components/sections/CTABanner";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedServices } from "@/components/sections/service/RelatedServices";
import { ServiceBenefits } from "@/components/sections/service/ServiceBenefits";
import { ServiceFeatures } from "@/components/sections/service/ServiceFeatures";
import { FaqBlock } from "@/components/sections/service/ServiceFAQ";
import { serviceHeroImage, serviceImages, serviceOverviewImage } from "@/data/service-images";
import { ServiceOverview } from "@/components/sections/service/ServiceOverview";
import { ServiceSteps } from "@/components/sections/service/ServiceSteps";
import { ServiceWhoFor } from "@/components/sections/service/ServiceWhoFor";
import { SpecialtiesSlider } from "@/components/sections/SpecialtiesSlider";
import { TestimonialSlider } from "@/components/sections/TestimonialSlider";
import { JsonLd } from "@/components/ui/JsonLd";
import { serviceContent } from "@/data/service-content";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const content = serviceContent[slug];
  if (!content) return {};
  const path = `/services/${slug}`;
  return {
    title: { absolute: content.seoTitle },
    description: content.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      title: content.seoTitle,
      description: content.seoDescription,
      url: path,
      type: "website",
      images: [serviceImages[slug]],
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  const content = serviceContent[slug];
  if (!service || !content) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: content.seoDescription,
    url: absoluteUrl(`/services/${slug}`),
    serviceType: service.title,
    areaServed: { "@type": "Country", name: "United States" },
    provider: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
        title={service.title}
        intro={content.heroIntro}
        image={serviceHeroImage(service.slug, service.title)}
      />
      <ServiceOverview
        content={content}
        image={serviceOverviewImage(service.slug, service.title)}
      />
      <ServiceFeatures content={content} title={service.title} />
      <ServiceSteps content={content} />
      <ServiceBenefits content={content} />
      <ServiceWhoFor content={content} />
      <SpecialtiesSlider
        tone="surface"
        title={`${service.title} for your specialty`}
        description="Pick your specialty to see how we support practices like yours."
      />
      <TestimonialSlider tone="background" />
      <FaqBlock
        faqs={content.faqs}
        title={`${service.title}: your questions answered`}
        tone="surface"
      />
      <RelatedServices slugs={content.related} />
      <CTABanner />
      <JsonLd data={serviceJsonLd} />
    </>
  );
}
