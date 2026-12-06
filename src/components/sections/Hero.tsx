import { BadgeCheck, CheckCircle2, ClipboardCheck, TrendingUp } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { FadeImage } from "@/components/ui/FadeImage";
import { MaskedLines } from "@/components/ui/MaskedLines";
import { StatCounter } from "@/components/ui/StatCounter";
import { heroStats } from "@/data/home";
import { images } from "@/data/images";
import { site } from "@/data/site";

const delay = (value: string) => ({ "--delay": value }) as CSSProperties;

const checklist = [
  "Claims checked before sending",
  "Denials worked within days",
  "Weekly payment reports",
];

export function Hero() {
  const main = images.homeHero;
  const second = images.heroInset;
  return (
    <section className="px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="bg-sky relative mx-auto max-w-[1760px] overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem]">
        {images.heroBackdrop.src && (
          <Image
            src={images.heroBackdrop.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
        <div aria-hidden="true" className="bg-sky/80 absolute inset-0" />
        <div className="relative grid items-center gap-10 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:gap-8 lg:px-14 lg:py-20">
          <div className="lg:col-span-6">
            <MaskedLines
              delay={0.1}
              lines={["Get paid faster,", "with less denials."]}
              className="text-primary text-[clamp(2.5rem,1.1rem+3.6vw,4.5rem)] leading-[1.06] font-semibold tracking-[-0.02em]"
            />
            <p
              className="rise-in text-text-muted mt-6 max-w-[34rem] text-lg text-pretty md:text-xl"
              style={delay("0.5s")}
            >
              We take care of your claims, follow-up and payer calls, so you can spend your day with
              patients instead of paperwork.
            </p>
            <div
              className="rise-in mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              style={delay("0.62s")}
            >
              <Button href={site.cta.primary.href} size="lg" arrow className="w-full sm:w-auto">
                {site.cta.primary.label}
              </Button>
              <Button
                href={site.cta.secondary.href}
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                {site.cta.secondary.label}
              </Button>
            </div>
            <div className="rise-in mt-10" style={delay("0.74s")}>
              <ul className="border-primary/15 grid grid-cols-3 gap-4 border-t pt-6">
                {heroStats.map((stat) => (
                  <li key={stat.label}>
                    <p className="text-primary text-2xl leading-none font-semibold sm:text-3xl">
                      <StatCounter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-text-muted mt-1.5 text-xs leading-snug sm:text-sm">
                      {stat.label}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[34rem] pb-12 lg:col-span-6 lg:max-w-none">
            <div className="grid grid-cols-2 items-start gap-3 sm:gap-4">
              {/* Left leaf, sits lower */}
              <div
                className="rise-in relative mt-10 aspect-[3/4] overflow-hidden rounded-[3.5rem_0_3.5rem_0] sm:mt-32 sm:rounded-[5.5rem_0_5.5rem_0]"
                style={delay("0.45s")}
              >
                {second.src && (
                  <FadeImage
                    src={second.src}
                    alt={second.alt}
                    fill
                    sizes="(min-width: 1024px) 20vw, 42vw"
                    className="object-cover object-[35%_50%]"
                  />
                )}
              </div>
              {/* Right leaf, sits higher */}
              <div
                className="rise-in relative aspect-[3/4] overflow-hidden rounded-[0_3.5rem_0_3.5rem] sm:rounded-[0_5.5rem_0_5.5rem]"
                style={delay("0.3s")}
              >
                {main.src && (
                  <FadeImage
                    src={main.src}
                    alt={main.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 20vw, 42vw"
                    className="object-cover object-[50%_20%]"
                  />
                )}
              </div>
            </div>

            {/* Floating cards (decorative preview, not real data) */}
            <div
              aria-hidden="true"
              className="rise-in bg-background text-text shadow-lift absolute top-0 left-0 hidden w-44 rounded-2xl p-3.5 sm:block sm:w-52 sm:p-4"
              style={delay("0.8s")}
            >
              <p className="text-primary flex items-center gap-2 text-sm font-semibold">
                <ClipboardCheck className="text-accent size-4" /> Claim checklist
              </p>
              <ul className="mt-2.5 space-y-1.5">
                {checklist.map((item) => (
                  <li key={item} className="text-text-muted flex items-start gap-1.5 text-xs">
                    <CheckCircle2 className="text-accent mt-px size-3.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div
              aria-hidden="true"
              className="rise-in bg-primary text-background shadow-lift absolute bottom-2 left-3 hidden w-44 rounded-2xl p-3.5 sm:block sm:w-52 sm:p-4"
              style={delay("0.92s")}
            >
              <p className="text-background/80 flex items-center gap-1.5 text-xs">
                <TrendingUp className="text-highlight size-4" /> Claim 4823
              </p>
              <p className="mt-1 text-lg leading-tight font-semibold">Resubmitted and paid</p>
              <p className="text-background/80 mt-0.5 text-xs">Fixed in 6 days</p>
            </div>
            <div
              aria-hidden="true"
              className="rise-in bg-background text-text shadow-lift absolute right-0 bottom-0 w-52 rounded-2xl p-3.5 sm:w-56 sm:p-4"
              style={delay("1.04s")}
            >
              <p className="text-text-muted text-xs">Paid this month</p>
              <p className="text-primary mt-0.5 text-xl font-semibold tabular-nums">
                $48,200 <span className="text-text-muted text-xs font-medium">/ $52,000</span>
              </p>
              <div className="bg-mint mt-2 h-2 overflow-hidden rounded-full">
                <div className="bg-accent h-full w-[92%] rounded-full" />
              </div>
              <p className="text-accent mt-2 flex items-center gap-1 text-xs font-semibold">
                <BadgeCheck className="size-3.5" /> Denial fixed and paid
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
