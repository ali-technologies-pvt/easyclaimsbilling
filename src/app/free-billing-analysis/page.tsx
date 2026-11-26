import type { Metadata } from "next";
import { Check } from "lucide-react";
import { LazyContactForm } from "@/components/sections/LazyContactForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { formNotice } from "@/data/site";

const title = "Request a Free Billing Analysis";
const description =
  "See where your practice is losing money. Request a free billing analysis from Easyclaims Billing and get a clear plan in plain language, with no obligation.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/free-billing-analysis" },
  openGraph: { title, description, url: "/free-billing-analysis", type: "website" },
};

const steps = [
  {
    title: "You tell us about your practice",
    text: "Share your specialty, size and current billing setup. It takes about a minute.",
  },
  {
    title: "We review your numbers",
    text: "A billing expert looks at your claims, denials and payment times to find what is holding you back.",
  },
  {
    title: "We walk you through a plan",
    text: "You get a clear summary and next steps. Use it with us, or on your own.",
  },
];

const included = [
  "Review of denial patterns and payment delays",
  "A look at your coding and claim accuracy",
  "Check of how long you wait to be paid",
  "A short, readable report with priorities",
];

export default function FreeAnalysisPage() {
  return (
    <>
      <section className="bg-background pt-8 pb-10 md:pt-12">
        <Container>
          <Breadcrumbs items={[{ label: "Free billing analysis" }]} />
          <div className="mt-10 max-w-3xl">
            <h1 className="text-h1 text-primary font-semibold text-balance">
              See where your revenue is leaking
            </h1>
            <p className="text-text-muted mt-5 text-xl text-pretty">
              Our free analysis shows what is slowing your payments and what to fix first. There is
              no cost and no obligation to switch.
            </p>
          </div>
        </Container>
      </section>
      <Section tone="background" className="pt-10 md:pt-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <h2 className="text-h3 text-primary font-semibold">What you will get</h2>
            </Reveal>
            <ul className="mt-6 space-y-3">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check aria-hidden="true" className="text-accent mt-1 size-5 shrink-0" />
                  <span className="text-text text-lg">{item}</span>
                </li>
              ))}
            </ul>
            <ol className="mt-12 space-y-6">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="bg-primary text-background grid size-9 shrink-0 place-items-center rounded-full font-semibold tabular-nums">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-h4 text-primary font-semibold">{step.title}</h3>
                    <p className="text-text-muted mt-1">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <Reveal className="lg:col-span-6" delay={0.1}>
            <div className="border-border bg-background rounded-panel shadow-lift border p-6 sm:p-8">
              <h2 className="text-h3 text-primary font-semibold">Request your analysis</h2>
              <p className="text-text-muted text-small mt-1 mb-6">{formNotice}</p>
              <LazyContactForm endpoint="/api/demo" />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
