import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

export type SectionTone =
  "background" | "surface" | "tint" | "dark" | "blue" | "teal" | "mint" | "sky" | "sun";

const tones: Record<SectionTone, string> = {
  background: "bg-background text-text",
  surface: "bg-surface text-text",
  tint: "bg-tint text-text",
  dark: "on-dark bg-primary text-background",
  blue: "on-dark bg-secondary text-background",
  teal: "on-dark bg-accent text-background",
  mint: "bg-mint text-text",
  sky: "bg-sky text-text",
  sun: "bg-sun text-text",
};

type SectionProps = {
  tone?: SectionTone;
  /** Class names for the inner container. */
  containerClassName?: string;
} & ComponentPropsWithoutRef<"section">;

/** Page section with consistent vertical rhythm and an alternating background. */
export function Section({
  tone = "background",
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn("py-20 md:py-28", tones[tone], className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
