import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyUs } from "@/data/home";
import { images } from "@/data/images";

/** Editorial layout: a tall photo on the left, plain statements in hairline rows on the right. */
export function WhyUs() {
  return (
    <Section tone="surface">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <ImageSlot
            image={images.homeWhy}
            parallax
            sizes="(min-width: 1024px) 560px, 92vw"
            className="rounded-panel aspect-[4/3.6] w-full lg:aspect-[4/4.4]"
          />
        </Reveal>
        <div className="lg:col-span-7">
          <Reveal>
            <SectionHeading title={whyUs.heading} description={whyUs.description} />
          </Reveal>
          <RevealGroup as="ul" className="mt-12" stagger={0.08}>
            {whyUs.benefits.map(({ title, text }) => (
              <RevealItem
                as="li"
                key={title}
                className="border-border grid gap-2 border-t py-8 last:border-b md:grid-cols-5 md:gap-8"
              >
                <h3 className="text-h4 text-primary font-semibold md:col-span-2">{title}</h3>
                <p className="text-text-muted md:col-span-3">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </Section>
  );
}
