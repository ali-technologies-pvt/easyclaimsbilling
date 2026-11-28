import Image from "next/image";
import type { LogoItem } from "@/data/payers";

/**
 * Endlessly scrolling row of logos. Moves with transform only, pauses on hover
 * or keyboard focus, and becomes a static wrapped grid for reduced motion.
 */
export function LogoMarquee({ items, label }: { items: LogoItem[]; label: string }) {
  const row = (hidden: boolean) => (
    <ul
      className="marquee-row flex shrink-0 items-center gap-6 pr-6"
      aria-hidden={hidden || undefined}
      aria-label={hidden ? undefined : label}
    >
      {items.map((item) => (
        <li
          key={item.name}
          className="border-border bg-background rounded-card grid h-24 w-56 shrink-0 place-items-center border px-4"
        >
          <Image
            src={item.src}
            alt={hidden ? "" : item.name}
            width={231}
            height={81}
            className="h-16 w-auto max-w-full object-contain"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee group relative overflow-hidden" data-marquee>
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
