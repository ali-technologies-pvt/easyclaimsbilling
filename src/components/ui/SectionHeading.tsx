"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Kept for data compatibility. Not shown: labels above headings add noise. */
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Use on dark sections so text stays readable. */
  inverted?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function SectionHeading({
  title,
  description,
  align = "left",
  inverted = false,
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  const reduce = useReducedMotion();
  const words = title.split(" ");
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <Tag
        aria-label={title}
        className={cn(
          "font-semibold text-balance",
          Tag === "h1" ? "text-h1" : "text-h2",
          inverted ? "text-background" : "text-primary",
        )}
      >
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            aria-hidden="true"
            className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top"
          >
            <motion.span
              className="inline-block"
              initial={reduce ? false : { y: "110%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, delay: i * 0.05, ease }}
            >
              {word}
              {i < words.length - 1 ? "\u00a0" : ""}
            </motion.span>
          </span>
        ))}
      </Tag>
      {description && (
        <p
          className={cn(
            "mt-4 max-w-[62ch] text-lg text-pretty",
            align === "center" && "mx-auto",
            inverted ? "text-background/95" : "text-text-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
