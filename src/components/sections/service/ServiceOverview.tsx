import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ImageEntry } from "@/data/images";
import type { ServiceContent } from "@/data/service-content";

export function ServiceOverview({
  content,
  image,
}: {
  content: ServiceContent;
  image: ImageEntry;
}) {
  return (
    <Section tone="background">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <ImageSlot
            image={image}
            parallax
            sizes="(min-width: 1024px) 560px, 92vw"
            className="aspect-[4/3] w-full rounded-3xl"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <SectionHeading
            eyebrow="Overview"
            title={content.overviewHeading}
            description="A closer look at what this service covers and how it works for your practice."
          />
          <div className="text-text-muted mt-6 space-y-4 text-lg text-pretty">
            {content.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
