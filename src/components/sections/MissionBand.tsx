import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FullBleedPhoto } from "@/components/ui/FullBleedPhoto";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/data/images";
import { site } from "@/data/site";

/** A full-width photo with one short promise. */
export function MissionBand() {
  if (!images.missionBand.src) return null;
  return (
    <section className="on-dark text-background relative isolate flex min-h-[34rem] items-center overflow-hidden py-24 lg:min-h-[40rem]">
      <FullBleedPhoto image={images.missionBand} parallax sizes="100vw" className="-z-20" />
      <div aria-hidden="true" className="bg-primary/50 absolute inset-0 -z-10" />
      <Container>
        <Reveal>
          <h2 className="max-w-3xl text-[clamp(2.25rem,1.3rem+3.2vw,4.25rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-balance">
            The paperwork is ours. The patients are yours.
          </h2>
          <p className="text-background/90 mt-6 max-w-xl text-lg md:text-xl">
            Let us take billing off your desk and give your team back its time.
          </p>
          <Button href={site.cta.primary.href} variant="inverse" size="lg" className="mt-9" arrow>
            {site.cta.primary.label}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
