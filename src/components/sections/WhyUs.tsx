import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyUs } from "@/data/home";
import { images } from "@/data/images";
import { site } from "@/data/site";
import { cn, tintAt } from "@/lib/utils";

/** Heading and photo on the left, four colorful benefit cards on the right. */
export function WhyUs() {
  return (
    <section className="bg-background py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeading title={whyUs.heading} description={whyUs.description} />
          </Reveal>
          <Reveal className="mt-8">
            <Button href={site.cta.secondary.href} arrow>
              {site.cta.secondary.label}
            </Button>
          </Reveal>
          <Reveal className="mt-10 hidden lg:block">
            <ImageSlot
              image={images.homeWhy}
              sizes="(min-width: 1024px) 40vw, 100vw"
              position="75% 30%"
              className="aspect-[4/3] w-full rounded-3xl border-0"
            />
          </Reveal>
        </div>

        <RevealGroup as="ul" className="grid gap-4 sm:grid-cols-2 lg:col-span-7" stagger={0.08}>
          {whyUs.benefits.map(({ title, text, icon: BenefitIcon }, index) => {
            const tint = tintAt(index + 1);
            return (
              <RevealItem as="li" key={title} className="h-full">
                <div className={cn("flex h-full min-h-72 flex-col rounded-3xl p-7", tint.bg)}>
                  <span
                    className={cn(
                      "bg-background grid size-14 place-items-center rounded-2xl",
                      tint.icon,
                    )}
                  >
                    <BenefitIcon aria-hidden="true" className="size-7" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-h4 text-primary mt-auto pt-10 font-semibold">{title}</h3>
                  <p className="text-text-muted mt-2">{text}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </section>
  );
}
