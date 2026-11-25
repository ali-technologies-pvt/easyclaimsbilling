import { Check, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/data/images";
import { site } from "@/data/site";
import { ContactForm } from "./ContactForm";

const promises = [
  "A free review of your claims and payments",
  "A clear plan, in plain language",
  "No obligation to switch",
];

/** Final call to action with a short contact form. */
export function CTABanner() {
  const hasPhoto = Boolean(images.homeCta.src);
  return (
    <section
      id="free-analysis"
      className="on-dark bg-primary text-background relative isolate overflow-hidden py-20 md:py-28"
    >
      {hasPhoto && (
        <>
          <ImageSlot
            image={images.homeCta}
            parallax
            sizes="100vw"
            className="absolute inset-0 -z-20 rounded-none border-0"
          />
          <div aria-hidden="true" className="bg-primary/85 absolute inset-0 -z-10" />
        </>
      )}
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <SectionHeading
            as="h2"
            inverted
            eyebrow="Your next step"
            title="Let us show you where your revenue is leaking"
            description="Tell us a little about your practice. A billing expert will review your numbers and walk you through what can improve."
          />
          <ul className="mt-8 space-y-3">
            {promises.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check aria-hidden="true" className="text-background mt-1 size-5 shrink-0" />
                <span className="text-background/90">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={site.phone.href}
            className="mt-10 inline-flex min-h-11 items-center gap-3 text-lg font-semibold transition-opacity hover:opacity-80"
          >
            <Phone aria-hidden="true" className="size-5" />
            Or call us at {site.phone.display}
          </a>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="bg-background text-text rounded-panel shadow-lift p-6 sm:p-8">
            <h3 className="text-h4 text-primary mb-1 font-semibold">
              Request your free billing analysis
            </h3>
            <p className="text-text-muted text-small mb-6">It takes about a minute.</p>
            <ContactForm />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
