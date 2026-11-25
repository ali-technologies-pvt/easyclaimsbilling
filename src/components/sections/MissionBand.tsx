import { Button } from "@/components/ui/Button";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/data/images";
import { site } from "@/data/site";

/** A wide, uncluttered photo break with one short promise. */
export function MissionBand() {
  if (!images.missionBand.src) return null;
  return (
    <section className="bg-background relative">
      <div className="relative max-sm:pb-8">
        <Reveal>
          <ImageSlot
            image={images.missionBand}

            sizes="100vw"
            className="aspect-[4/3] w-full rounded-none border-0 sm:aspect-[16/9] lg:aspect-[2/1]"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="on-dark bg-primary text-background rounded-panel shadow-lift relative z-10 mx-4 -mt-16 p-8 sm:absolute sm:bottom-10 sm:left-10 sm:mx-0 sm:mt-0 sm:max-w-lg sm:p-10 lg:bottom-14 lg:left-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))]">
            <h2 className="text-h3 md:text-h2 font-semibold text-balance">
              The paperwork is ours. The patients are yours.
            </h2>
            <p className="text-background/85 mt-3">
              Let us take billing off your desk and give your team back its time.
            </p>
            <Button href={site.cta.primary.href} variant="inverse" className="mt-6" arrow>
              {site.cta.primary.label}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
