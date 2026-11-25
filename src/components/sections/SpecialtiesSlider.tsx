import { SpecialtyCard } from "@/components/cards/SpecialtyCard";
import { Button } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import { Reveal } from "@/components/ui/Reveal";
import { Section, type SectionTone } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { specialties } from "@/data/specialties";

type SpecialtiesSliderProps = {
  tone?: SectionTone;
  title?: string;
  description?: string;
};

/** Reusable on the homepage and on every service page. */
export function SpecialtiesSlider({
  tone = "surface",
  title = "Billing built for your specialty",
  description = "Every specialty has its own codes, rules and payer habits. We know yours.",
}: SpecialtiesSliderProps) {
  return (
    <Section tone={tone} className="overflow-hidden">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal>
          <SectionHeading eyebrow="Specialties" title={title} description={description} />
        </Reveal>
        <Reveal delay={0.1}>
          <Button href="/specialties" variant="secondary" arrow>
            View all {specialties.length} specialties
          </Button>
        </Reveal>
      </div>
      <div className="mt-10">
        <Carousel
          label="Specialties"
          slideClassName="basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
          slides={specialties.map((specialty) => (
            <SpecialtyCard key={specialty.slug} specialty={specialty} />
          ))}
        />
      </div>
    </Section>
  );
}
