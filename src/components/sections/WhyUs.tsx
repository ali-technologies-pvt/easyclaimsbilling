import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyUs } from "@/data/home";
import { images } from "@/data/images";

export function WhyUs() {
  const hasPhoto = Boolean(images.homeWhy.src);
  return (
    <Section tone="background">
      <div className={hasPhoto ? "grid items-center gap-14 lg:grid-cols-2 lg:gap-20" : ""}>
        {hasPhoto && (
          <Reveal>
            <ImageSlot
              image={images.homeWhy}
              parallax
              sizes="(min-width: 1024px) 560px, 92vw"
              className="rounded-panel aspect-square w-full"
            />
          </Reveal>
        )}
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="Why Easyclaims Billing"
              title={whyUs.heading}
              description={whyUs.description}
            />
          </Reveal>
          <RevealGroup
            as="ul"
            className={
              hasPhoto
                ? "mt-10 grid gap-8 sm:grid-cols-2"
                : "mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
            }
            stagger={0.1}
          >
            {whyUs.benefits.map(({ title, text, icon: Icon }) => (
              <RevealItem as="li" key={title}>
                <span className="bg-surface text-secondary grid size-12 place-items-center rounded-xl">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
                </span>
                <h3 className="text-h4 text-primary mt-4 font-semibold">{title}</h3>
                <p className="text-text-muted mt-2">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </Section>
  );
}
