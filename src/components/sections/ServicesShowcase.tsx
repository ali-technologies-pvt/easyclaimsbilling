import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";
import { ServicesCarousel } from "./ServicesCarousel";

/** All services in a centered-focus carousel. Each card links to its own page. */
export function ServicesShowcase() {
  return (
    <section className="bg-canvas overflow-hidden pt-4 pb-20 md:pt-8 md:pb-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <h2 className="text-primary text-h2 mb-3 font-semibold">Our Services</h2>
            <SectionHeading
              as="h3"
              title="Everything your practice needs to get paid"
              description="From the first eligibility check to the final payment, we cover every step of your revenue cycle."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/services" variant="secondary" arrow>
              View all services
            </Button>
          </Reveal>
        </div>
      </Container>
      <div className="mx-auto mt-10 max-w-[1760px] px-2 sm:px-4">
        <ServicesCarousel services={services} />
      </div>
    </section>
  );
}
