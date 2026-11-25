import { Button } from "@/components/ui/Button";
import { FullBleedPhoto } from "@/components/ui/FullBleedPhoto";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyUs } from "@/data/home";
import { images } from "@/data/images";
import { site } from "@/data/site";

/** Half-bleed layout: the photo runs to the screen edge, the text sits on a tinted panel. */
export function WhyUs() {
  return (
    <section className="bg-surface text-text">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[22rem] lg:min-h-full">
          <FullBleedPhoto
            image={images.homeWhy}
            parallax
            position="78% 30%"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
        <div className="px-5 py-20 sm:px-8 lg:py-28 lg:pr-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))] lg:pl-20">
          <Reveal>
            <SectionHeading title={whyUs.heading} description={whyUs.description} />
          </Reveal>
          <RevealGroup as="ul" className="mt-10" stagger={0.08}>
            {whyUs.benefits.map(({ title, text }) => (
              <RevealItem as="li" key={title} className="border-border border-t py-6 last:border-b">
                <h3 className="text-h4 text-primary font-semibold">{title}</h3>
                <p className="text-text-muted mt-1.5 max-w-[52ch]">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-10">
            <Button href={site.cta.secondary.href} arrow>
              {site.cta.secondary.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
