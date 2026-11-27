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
    <section className="bg-background py-14 sm:py-20 md:py-28">
      <Container className="grid gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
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

        <RevealGroup
          as="ul"
          className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:col-span-7"
          stagger={0.08}
        >
          {whyUs.benefits.map(({ title, text, icon: BenefitIcon }, index) => {
            const tint = tintAt(index + 1);
            return (
              <RevealItem as="li" key={title} className="h-full">
                <div
                  className={cn(
                    "flex h-full items-start gap-4 rounded-3xl p-5 sm:min-h-72 sm:flex-col sm:items-stretch sm:gap-0 sm:p-7",
                    tint.bg,
                  )}
                >
                  <span
                    className={cn(
                      "bg-background grid size-12 shrink-0 place-items-center rounded-2xl sm:size-14",
                      tint.icon,
                    )}
                  >
                    <BenefitIcon
                      aria-hidden="true"
                      className="size-6 sm:size-7"
                      strokeWidth={1.75}
                    />
                  </span>
                  <div className="sm:mt-auto sm:pt-10">
                    <h3 className="text-h4 text-primary font-semibold">{title}</h3>
                    <p className="text-text-muted mt-1.5 sm:mt-2">{text}</p>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </section>
  );
}
