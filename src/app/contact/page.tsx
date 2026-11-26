import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { LazyContactForm } from "@/components/sections/LazyContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { images } from "@/data/images";
import { formNotice, site } from "@/data/site";

const title = "Contact Easyclaims Billing";
const description =
  "Talk to a billing expert. Call, email or send a message and we will reply within one business day to discuss how we can help your practice.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact", type: "website" },
};

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.address.lines.join(", "),
)}`;

export default function ContactPage() {
  const details = [
    { icon: Phone, label: "Call us", value: site.phone.display, href: site.phone.href },
    {
      icon: Mail,
      label: "Email us",
      value: site.email.address,
      href: `mailto:${site.email.address}`,
    },
    { icon: MapPin, label: "Visit us", value: site.address.lines.join(", "), href: mapsHref },
    { icon: Clock, label: "Business hours", value: site.hours.text },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        title="Let us talk about your practice"
        intro="Questions about billing, pricing or switching? Send a message or call. A real person replies within one business day."
        image={images.heroInset}
        actions={false}
      />
      <Section tone="background" className="pt-12 md:pt-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <ul className="space-y-6">
              {details.map(({ icon: IconCmp, label, value, href }) => (
                <li key={label} className="flex gap-4">
                  <span className="bg-mint text-accent grid size-12 shrink-0 place-items-center rounded-xl">
                    <IconCmp aria-hidden="true" className="size-6" />
                  </span>
                  <div>
                    <p className="text-small text-text-muted font-semibold">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="text-primary text-lg font-semibold underline-offset-4 hover:underline"
                        {...(href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-primary text-lg font-semibold">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-text-muted mt-8 text-sm">
              Contact details are placeholders until the real ones are added.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <div className="border-border bg-background shadow-soft rounded-3xl border p-6 sm:p-8">
              <h2 className="text-h3 text-primary font-semibold">Send us a message</h2>
              <p className="text-text-muted text-small mt-1 mb-6">{formNotice}</p>
              <LazyContactForm />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
