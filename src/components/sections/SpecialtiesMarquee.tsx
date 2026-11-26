import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpecialtyIcon } from "@/components/ui/SpecialtyIcon";
import { specialties } from "@/data/specialties";

const half = Math.ceil(specialties.length / 2);
const rows = [specialties.slice(0, half), specialties.slice(half)];

function Row({ items, reverse }: { items: typeof specialties; reverse?: boolean }) {
  const list = (hidden: boolean) => (
    <ul
      className="marquee-row flex shrink-0 items-center gap-4 pr-4"
      aria-hidden={hidden || undefined}
    >
      {items.map((s) => (
        <li key={s.slug} className="shrink-0">
          <Link
            href={`/specialties/${s.slug}`}
            tabIndex={hidden ? -1 : undefined}
            className="bg-background text-primary shadow-soft ease-out-soft hover:shadow-lift inline-flex items-center gap-3 rounded-full py-2 pr-6 pl-2 text-lg font-semibold whitespace-nowrap transition-[transform,box-shadow] duration-300 hover:-translate-y-1"
          >
            <SpecialtyIcon name={s.name} className="size-11 rounded-full" />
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
        style={{ "--marquee-duration": reverse ? "220s" : "200s" } as React.CSSProperties}
      >
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}

export function SpecialtiesMarquee() {
  return (
    <Section tone="sky" className="overflow-hidden">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal>
          <SectionHeading
            title="Billing built for your specialty"
            description="Every specialty has its own codes, rules and payer habits. We know yours."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <Button href="/specialties" variant="primary" arrow>
            View all {specialties.length} specialties
          </Button>
        </Reveal>
      </div>
      <div className="-mx-5 mt-14 flex flex-col gap-4 sm:-mx-8">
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
