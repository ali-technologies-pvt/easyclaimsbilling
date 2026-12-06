import { Check, Minus } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { comparison } from "@/data/home";

/** Plain two-column comparison. Stacks into cards on phones. */
export function ComparisonTable() {
  return (
    <Section tone="surface">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-primary text-[clamp(1.875rem,1.2rem+2.4vw,3.25rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-balance">
          {comparison.heading}
        </h2>
        <p className="text-text-muted mt-4 text-lg text-pretty">{comparison.description}</p>
      </div>

      <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-3xl md:mt-14">
        <div className="bg-primary text-background hidden grid-cols-[1fr_1.4fr_1.4fr] gap-4 px-6 py-4 text-sm font-semibold md:grid">
          <span>What matters</span>
          <span>In-house team</span>
          <span>Easyclaims Billing LLC</span>
        </div>
        <ul className="bg-background divide-border divide-y">
          {comparison.rows.map((row) => (
            <li
              key={row.topic}
              className="grid gap-2 px-5 py-4 md:grid-cols-[1fr_1.4fr_1.4fr] md:gap-4 md:px-6 md:py-5"
            >
              <p className="text-primary font-semibold">{row.topic}</p>
              <p className="text-text-muted flex gap-2 text-[0.9375rem]">
                <Minus aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                <span>
                  <span className="text-text-muted/80 text-xs font-semibold md:hidden">
                    In-house:{" "}
                  </span>
                  {row.inHouse}
                </span>
              </p>
              <p className="bg-mint text-primary flex gap-2 rounded-xl px-3 py-2 text-[0.9375rem] font-medium md:bg-transparent md:px-0 md:py-0">
                <Check aria-hidden="true" className="text-accent mt-0.5 size-4 shrink-0" />
                <span>
                  <span className="text-accent text-xs font-semibold md:hidden">Easyclaims: </span>
                  {row.us}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
