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
            <SectionHeading
              title="Our Services"
              description="Everything your practice needs to get paid, from the first eligibility check to the final payment."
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
