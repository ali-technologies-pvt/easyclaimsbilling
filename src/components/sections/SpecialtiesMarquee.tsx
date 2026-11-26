import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { specialties } from "@/data/specialties";

const half = Math.ceil(specialties.length / 2);
const rows = [specialties.slice(0, half), specialties.slice(half)];

function Row({ items, reverse }: { items: typeof specialties; reverse?: boolean }) {
  const list = (hidden: boolean) => (
    <ul
      className="marquee-row flex shrink-0 items-center gap-10 pr-10"
      aria-hidden={hidden || undefined}
    >
      {items.map((s) => (
        <li key={s.slug} className="shrink-0">
          <Link
            href={`/specialties/${s.slug}`}
            tabIndex={hidden ? -1 : undefined}
            className={
              "ease-out-soft inline-block text-[clamp(1.75rem,1.2rem+2vw,3rem)] leading-tight font-semibold tracking-tight whitespace-nowrap transition-transform duration-300 hover:-translate-y-1 " +
              (reverse
                ? "text-background/70 hover:text-background"
                : "text-background hover:text-background/70")
            }
          >
            {s.name}
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee fade-edges relative overflow-hidden" data-marquee>
      <div
        className={"marquee-track flex w-max " + (reverse ? "marquee-reverse" : "")}
        style={{ "--marquee-duration": reverse ? "300s" : "260s" } as React.CSSProperties}
      >
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}

export function SpecialtiesMarquee() {
  return (
    <Section tone="blue" className="relative z-10 -mt-10 overflow-hidden rounded-t-[2.5rem]">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal>
          <SectionHeading
            inverted
            title="Billing built for your specialty"
            description="Every specialty has its own codes, rules and payer habits. We know yours."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <Button href="/specialties" variant="inverse" arrow>
            View all {specialties.length} specialties
          </Button>
        </Reveal>
      </div>
      <div className="-mx-5 mt-14 flex flex-col gap-6 sm:-mx-8">
        <ScrollDrift distance={-160}>
          <Row items={rows[0]} />
        </ScrollDrift>
        <ScrollDrift distance={160}>
          <Row items={rows[1]} reverse />
        </ScrollDrift>
      </div>
    </Section>
  );
}
