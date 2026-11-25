import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { heroStats } from "@/data/home";
import { images } from "@/data/images";
import { site } from "@/data/site";

const reassurance = [
  "Free analysis, no obligation",
  "Works inside your current EHR",
  "A named expert for your account",
];

function Stats({ className }: { className?: string }) {
  return (
    <dl className={className}>
      {heroStats.map((stat) => (
        <div key={stat.label}>
          <dd className="text-h3 text-primary font-bold">
            <StatCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
          </dd>
          <dt className="text-text-muted sm:text-small mt-1 text-xs leading-snug">{stat.label}</dt>
        </div>
      ))}
    </dl>
  );
}

export function Hero() {
  const hasPhoto = Boolean(images.homeHero.src);

  return (
    <section className="bg-background overflow-hidden pt-10 pb-28 md:pt-16 lg:pt-20 lg:pb-36">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="text-small text-accent mb-5 font-semibold tracking-wide uppercase">
              Medical billing for US practices
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="text-display text-primary font-bold text-balance">
              Get paid faster, with fewer denials.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="text-text-muted mt-6 max-w-[36rem] text-lg text-pretty md:text-xl">
              We take care of your claims, follow-up and payer calls, so you can spend your day with
              patients instead of paperwork.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href={site.cta.primary.href} size="lg" arrow>
                {site.cta.primary.label}
              </Button>
              <Button href={site.cta.secondary.href} variant="secondary" size="lg">
                {site.cta.secondary.label}
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.32}>
            <ul className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
              {reassurance.map((item) => (
                <li key={item} className="text-small text-text-muted flex items-center gap-2">
                  <Check aria-hidden="true" className="text-accent size-4 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="relative lg:col-span-6">
          {hasPhoto ? (
            <div className="relative mx-auto max-w-[34rem] lg:ml-auto lg:max-w-none lg:pl-16">
              <ImageSlot
                image={images.homeHero}
                priority
                parallax
                sizes="(min-width: 1280px) 560px, (min-width: 1024px) 46vw, 92vw"
                className="rounded-panel aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/5]"
              />
              {/* Second, smaller photo overlapping the first, for depth. */}
              <div className="absolute top-[50%] -left-4 hidden w-40 sm:block lg:left-0 lg:w-52">
                <ImageSlot
                  image={images.heroInset}
                  sizes="220px"
                  className="border-background rounded-card shadow-lift aspect-[4/3] w-full border-4"
                />
              </div>
              {/* Glass stats card. The surface is mostly opaque so text stays readable. */}
              <div className="glass shadow-lift rounded-card absolute right-4 -bottom-12 left-4 p-5 sm:left-auto sm:w-[22rem] sm:p-6 lg:-right-4">
                <Stats className="grid grid-cols-3 gap-4" />
              </div>
            </div>
          ) : (
            <div className="border-border bg-surface rounded-panel shadow-soft border p-8">
              <Stats className="lg:[&>div+div]:border-border grid gap-6 sm:grid-cols-3 lg:grid-cols-1 lg:[&>div+div]:border-t lg:[&>div+div]:pt-6" />
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
