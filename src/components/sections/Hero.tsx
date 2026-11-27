import { ArrowUpRight, BadgeCheck } from "lucide-react";
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { FadeImage } from "@/components/ui/FadeImage";
import { FullBleedPhoto } from "@/components/ui/FullBleedPhoto";
import { MaskedLines } from "@/components/ui/MaskedLines";
import { StatCounter } from "@/components/ui/StatCounter";
import { heroStats } from "@/data/home";
import { images } from "@/data/images";
import { site } from "@/data/site";

const delay = (value: string) => ({ "--delay": value }) as CSSProperties;

const sampleClaims = [
  { label: "Claim 4821", status: "Paid", amount: "$320" },
  { label: "Claim 4822", status: "Paid", amount: "$150" },
  { label: "Claim 4823", status: "Resubmitted", amount: "$210" },
];

/** Cards under the headline. Each one shows something we actually do. */
function HeroCards() {
  const accepted = heroStats[0];
  const faster = heroStats[1];
  const photo = images.heroInset;
  return (
    <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-5 [&::-webkit-scrollbar]:hidden">
      {/* 1. Sample claims card (decorative preview, not real data) */}
      <li
        aria-hidden="true"
        className="rise-in bg-background text-text w-60 shrink-0 snap-start rounded-3xl p-4 md:w-auto"
        style={delay("0.7s")}
      >
        <div>
          <p className="text-text-muted text-xs">Paid this month</p>
          <p className="text-primary mt-0.5 text-2xl font-semibold tabular-nums">
            $48,200 <span className="text-text-muted text-sm font-medium">/ $52,000</span>
          </p>
          <div className="bg-mint mt-2.5 h-2 overflow-hidden rounded-full">
            <div className="bg-accent h-full w-[92%] rounded-full" />
          </div>
          <ul className="mt-3 space-y-1.5">
            {sampleClaims.map((claim) => (
              <li
                key={claim.label}
                className="bg-surface flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs"
              >
                <span className="text-primary font-medium">{claim.label}</span>
                <span className="text-text-muted">{claim.status}</span>
                <span className="text-primary font-semibold tabular-nums">{claim.amount}</span>
              </li>
            ))}
          </ul>
        </div>
      </li>

      {/* 2. Photo card */}
      <li
        className="rise-in relative min-h-52 w-60 shrink-0 snap-start overflow-hidden rounded-3xl md:w-auto"
        style={delay("0.78s")}
      >
        {photo.src && (
          <FadeImage
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 18vw, 240px"
            className="object-cover"
          />
        )}
        <span className="bg-background text-primary absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold">
          <BadgeCheck aria-hidden="true" className="text-accent size-4" />
          Denial fixed and paid
        </span>
      </li>

      {/* 3. Lime stat */}
      <li
        className="rise-in bg-highlight text-primary flex min-h-52 w-60 shrink-0 snap-start flex-col justify-between rounded-3xl p-5 md:w-auto"
        style={delay("0.86s")}
      >
        <p className="text-sm leading-snug font-medium">{accepted.label}</p>
        <p className="text-[clamp(2.75rem,2rem+2vw,3.5rem)] leading-none font-semibold">
          <StatCounter value={accepted.value} suffix={accepted.suffix} />
        </p>
      </li>

      {/* 4. Statement */}
      <li
        className="rise-in bg-secondary text-background flex min-h-52 w-60 shrink-0 snap-start flex-col justify-between rounded-3xl p-5 md:w-auto"
        style={delay("0.94s")}
      >
        <ArrowUpRight aria-hidden="true" className="text-highlight size-6" />
        <p className="text-lg leading-snug font-semibold text-balance">
          Coding, claims and follow-up, handled by one team that knows your practice.
        </p>
      </li>

      {/* 5. Mint stat */}
      <li
        className="rise-in bg-mint text-primary flex min-h-52 w-60 shrink-0 snap-start flex-col justify-between rounded-3xl p-5 md:w-auto"
        style={delay("1.02s")}
      >
        <p className="text-sm leading-snug font-medium">{faster.label}</p>
        <p className="text-[clamp(2.75rem,2rem+2vw,3.5rem)] leading-none font-semibold">
          <StatCounter value={faster.value} suffix={faster.suffix} />
        </p>
      </li>
    </ul>
  );
}

export function Hero() {
  return (
    <section className="px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="on-dark bg-primary text-background relative mx-auto max-w-[1760px] overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem]">
        <div className="grid lg:grid-cols-12">
          <div className="px-6 pt-10 pb-7 sm:px-10 sm:pt-12 sm:pb-10 lg:col-span-7 lg:px-14 lg:pt-20 lg:pb-16">
            <MaskedLines
              delay={0.1}
              lines={["Get paid faster,", "with fewer denials."]}
              className="[&>*:last-child]:text-highlight text-[clamp(2.5rem,1.1rem+4.4vw,5.25rem)] leading-[1.06] font-semibold tracking-[-0.02em]"
            />
            <p
              className="rise-in text-background/90 mt-7 max-w-[34rem] text-lg text-pretty md:text-xl"
              style={delay("0.5s")}
            >
              We take care of your claims, follow-up and payer calls, so you can spend your day with
              patients instead of paperwork.
            </p>
            <div
              className="rise-in mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center"
              style={delay("0.62s")}
            >
              <Button
                href={site.cta.primary.href}
                variant="highlight"
                size="lg"
                arrow
                className="w-full sm:w-auto"
              >
                {site.cta.primary.label}
              </Button>
              <Button
                href={site.cta.secondary.href}
                variant="outlineLight"
                size="lg"
                className="w-full sm:w-auto"
              >
                {site.cta.secondary.label}
              </Button>
            </div>
          </div>

          <div className="relative mx-4 min-h-[24rem] overflow-hidden rounded-3xl sm:mx-6 sm:min-h-[28rem] lg:col-span-5 lg:mx-0 lg:min-h-[34rem] lg:rounded-none">
            <FullBleedPhoto
              image={images.homeHero}
              priority
              position="50% 14%"
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
          </div>
        </div>

        <div className="relative z-10 p-4 pt-3 sm:p-6 lg:p-8 lg:pt-6">
          <HeroCards />
        </div>
      </div>
    </section>
  );
}
