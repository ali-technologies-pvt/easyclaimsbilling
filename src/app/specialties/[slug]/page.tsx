import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { SpecialtyCard } from "@/components/cards/SpecialtyCard";
import { CTABanner } from "@/components/sections/CTABanner";
import { PageHero } from "@/components/sections/PageHero";
import { FaqBlock } from "@/components/sections/service/ServiceFAQ";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Faq } from "@/data/faqs";
import { specialtyImage } from "@/data/images";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { specialties } from "@/data/specialties";
import { absoluteUrl } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return specialties.map((s) => ({ slug: s.slug }));
}

const find = (slug: string) => specialties.find((s) => s.slug === slug);

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const specialty = find(slug);
  if (!specialty) return {};
  const title = `${specialty.name} Medical Billing Services`;
  const description = `${specialty.description} Easyclaims Billing supports ${specialty.name.toLowerCase()} practices across the US.`;
  return {
    title,
    description,
    alternates: { canonical: `/specialties/${slug}` },
    openGraph: { title, description, url: `/specialties/${slug}`, type: "website" },
  };
}

const featuredServices = [
  "medical-billing-and-coding",
  "eligibility-verification",
  "ar-management",
  "provider-credentialing",
];

export default async function SpecialtyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const specialty = find(slug);
  if (!specialty) notFound();

  const name = specialty.name;
  const lower = name.toLowerCase();
  const image = specialtyImage(specialty.slug, name);
  const related = services.filter((s) => featuredServices.includes(s.slug));
  const others = specialties
    .filter((s) => s.slug !== slug)
    .slice(specialties.findIndex((s) => s.slug === slug) % (specialties.length - 3))
    .slice(0, 3);

  const help = [
    `Claims checked against ${lower} coding and payer rules before they go out`,
    "Eligibility and prior authorization confirmed ahead of each visit",
    "Denials reviewed by a person, corrected and resubmitted quickly",
    "Aging accounts worked every week until they are paid or resolved",
    "A monthly report in plain language, with the numbers that matter",
    "One named billing contact who knows your practice",
  ];

  const faqs: Faq[] = [
    {
      question: `Do you have experience with ${lower} billing?`,
      answer: `Yes. Our team works with ${lower} practices and keeps up with the coding changes and payer policies that affect them. We start by learning how your practice works so nothing is billed on guesswork.`,
    },
    {
      question: `Can you work inside our current ${lower} software?`,
      answer:
        "In most cases, yes. We work inside the EHR or practice management system you already use, so your staff does not need to learn anything new.",
    },
    {
      question: "How quickly can we get started?",
      answer:
        "Most practices are set up within a few days. Begin with a free billing analysis and we will show you where claims are being held up and what to fix first.",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `${name} medical billing`,
        description: specialty.description,
        provider: { "@type": "Organization", name: site.name, url: site.url },
        areaServed: "US",
        url: absoluteUrl(`/specialties/${slug}`),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          {
            "@type": "ListItem",
            position: 2,
            name: "Specialties",
            item: absoluteUrl("/specialties"),
          },
          { "@type": "ListItem", position: 3, name, item: absoluteUrl(`/specialties/${slug}`) },
        ],
      },
    ],
  };

  return (
    <>
      <PageHero
        crumbs={[{ label: "Specialties", href: "/specialties" }, { label: name }]}
        title={`${name} billing, handled`}
        intro={specialty.description}
        image={image.src ? image : undefined}
      />

      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              title={`How we support ${lower} practices`}
              description="You keep seeing patients. We keep the claims moving and the payments coming in."
            />
          </Reveal>
          <RevealGroup as="ul" className="lg:col-span-7" stagger={0.07}>
            {help.map((item) => (
              <RevealItem
                as="li"
                key={item}
                className="border-border flex gap-4 border-t py-5 last:border-b"
              >
                <CheckCircle2 aria-hidden="true" className="text-accent mt-0.5 size-6 shrink-0" />
                <span className="text-text text-lg">{item}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <Section tone="background">
        <Reveal>
          <SectionHeading
            title="Services most often used together"
            description={`These are the services ${lower} practices ask for first. See all twelve on the services page.`}
          />
        </Reveal>
        <RevealGroup
          as="ul"
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.06}
        >
          {related.map((service) => (
            <RevealItem as="li" key={service.slug}>
              <ServiceCard service={service} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <FaqBlock faqs={faqs} title={`${name} billing questions`} />

      <Section tone="background">
        <Reveal>
          <SectionHeading
            title="Other specialties we support"
            description="Every specialty has its own coding rules. Explore how we support practices like yours."
          />
        </Reveal>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((s) => (
            <li key={s.slug}>
              <SpecialtyCard specialty={s} />
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link
            href="/specialties"
            className="text-accent font-semibold underline-offset-4 hover:underline"
          >
            View all {specialties.length} specialties
          </Link>
        </p>
      </Section>

      <CTABanner />
      <JsonLd data={jsonLd} />
    </>
  );
}
