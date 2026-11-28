import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { ehrs } from "@/data/ehrs";

/** Navy band with a slow slider of EHR and practice management systems. */
export function EhrSection() {
  const row = (hidden: boolean) => (
    <ul
      className="marquee-row flex shrink-0 items-stretch gap-4 pr-4"
      aria-hidden={hidden || undefined}
      aria-label={hidden ? undefined : "EHR and practice management systems"}
    >
      {ehrs.map((item) => (
        <li
          key={item.name}
          className="bg-background text-primary flex h-44 w-44 shrink-0 flex-col items-center justify-center gap-3 rounded-3xl px-3 sm:h-48 sm:w-52"
        >
          <Image
            src={item.src}
            alt={hidden ? "" : item.name}
            width={116}
            height={116}
            className="size-20 object-contain sm:size-24"
          />
          <span className="text-sm font-semibold sm:text-base">{item.name}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <Section tone="dark" className="overflow-hidden">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-[clamp(1.875rem,1.2rem+2.4vw,3.25rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-balance">
            Compatible with the EHR and PMS platforms you already use
          </h2>
          <p className="text-background/85 mt-4 text-lg text-pretty">
            No new software to learn. We work inside your system, from large hospital platforms to
            small practice tools.
          </p>
        </div>
      </Reveal>
      <Reveal delay={0.1} className="mt-10 md:mt-14">
        <div
          className="marquee relative left-1/2 w-screen -translate-x-1/2 overflow-hidden"
          data-marquee
        >
          <div className="marquee-track flex w-max">
            {row(false)}
            {row(true)}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
