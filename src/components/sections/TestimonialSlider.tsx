import { Quote } from "lucide-react";
import { Carousel } from "@/components/ui/Carousel";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { Section, type SectionTone } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images, type ImageKey } from "@/data/images";
import { testimonials, type Testimonial } from "@/data/testimonials";

const initials = (name: string) =>
  name
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

function Portrait({ testimonial }: { testimonial: Testimonial }) {
  const key = `testimonial${testimonial.id.toUpperCase()}` as ImageKey;
  const image = images[key];
  if (image?.src) {
    return <ImageSlot image={image} sizes="56px" className="size-14 shrink-0 rounded-full" />;
  }
  return (
    <span
      aria-hidden="true"
      className="bg-primary text-background grid size-14 shrink-0 place-items-center rounded-full text-lg font-semibold"
    >
      {initials(testimonial.name)}
    </span>
  );
}

export function TestimonialSlider({ tone = "surface" }: { tone?: SectionTone }) {
  return (
    <Section tone={tone} className="overflow-hidden">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="Kind words"
          title="Practices that sleep better at night"
          description="Here is what providers and managers say about working with us."
        />
      </Reveal>
      <div className="mt-12">
        <Carousel
          label="Testimonials"
          autoplayMs={7000}
          slideClassName="basis-full lg:basis-1/2"
          slides={testimonials.map((t) => (
            <figure
              key={t.id}
              className="border-border bg-background rounded-panel shadow-soft flex h-full flex-col border p-8"
            >
              <Quote aria-hidden="true" className="text-accent-bright size-8" strokeWidth={1.5} />
              <blockquote className="text-text mt-4 flex-1 text-lg md:text-xl">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <Portrait testimonial={t} />
                <span>
                  <span className="text-primary block font-semibold">{t.name}</span>
                  <span className="text-small text-text-muted block">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        />
      </div>
    </Section>
  );
}
