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
    <section className="bg-background overflow-hidden pt-10 pb-24 md:pt-16 lg:pt-20 lg:pb-28">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-small text-accent mb-4 font-semibold tracking-wide uppercase">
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

        <Reveal delay={0.2} className="relative lg:col-span-5">
          {hasPhoto ? (
            <>
              <ImageSlot
                image={images.homeHero}
                priority
                parallax
                sizes="(min-width: 1280px) 520px, (min-width: 1024px) 40vw, 92vw"
                className="rounded-panel aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/5]"
              />
              {/* Glass stats card over the photo. The surface is mostly opaque so text stays readable. */}
              <div className="glass shadow-lift rounded-card absolute right-4 -bottom-10 left-4 p-5 sm:right-auto sm:-left-6 sm:p-6 lg:-left-10">
                <Stats className="grid grid-cols-3 gap-4 sm:gap-8" />
              </div>
            </>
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
