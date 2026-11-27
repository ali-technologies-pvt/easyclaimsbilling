"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Section, type SectionTone } from "@/components/ui/Section";
import { images, type ImageKey } from "@/data/images";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

/** One large quote at a time, with the person's photo. Quiet, editorial, easy to read. */
export function TestimonialSlider({ tone = "surface" }: { tone?: SectionTone }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const t = testimonials[index];
  const dark = tone === "dark";
  const image = images[`testimonial${t.id.toUpperCase()}` as ImageKey];
  const go = (dir: number) =>
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);

  return (
    <Section
      tone={tone}
      className={cn("overflow-hidden", dark && "relative z-10 -mt-10 rounded-t-[2.5rem]")}
    >
      <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-4">
          <div className="relative mx-auto max-w-sm lg:max-w-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={t.id}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <ImageSlot
                  image={image}
                  sizes="(min-width: 1024px) 380px, 80vw"
                  className="rounded-panel aspect-[16/10] w-full sm:aspect-[4/5]"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <figure className="lg:col-span-8">
          <div aria-live="polite" className="min-h-[15rem] md:min-h-[17rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={t.id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote
                  className={cn(
                    dark ? "text-background" : "text-primary",
                    "text-[clamp(1.5rem,1.1rem+1.7vw,2.5rem)] leading-[1.25] font-medium tracking-tight text-balance",
                  )}
                >
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8">
                  <span
                    className={cn("block font-semibold", dark ? "text-background" : "text-primary")}
                  >
                    {t.name}
                  </span>
                  <span className={cn("block", dark ? "text-background/80" : "text-text-muted")}>
                    {t.role}
                  </span>
                </figcaption>
              </motion.div>
            </AnimatePresence>
          </div>
          <div
            className={cn(
              "mt-10 flex items-center justify-between border-t pt-6",
              dark ? "border-background/25" : "border-border",
            )}
          >
            <p
              className={cn(
                "text-small tabular-nums",
                dark ? "text-background/80" : "text-text-muted",
              )}
            >
              {index + 1} of {testimonials.length}
            </p>
            <div className="flex gap-2">
              {[-1, 1].map((dir) => (
                <button
                  key={dir}
                  type="button"
                  onClick={() => go(dir)}
                  aria-label={dir < 0 ? "Previous testimonial" : "Next testimonial"}
                  className={cn(
                    "rounded-control grid size-12 place-items-center border transition-colors active:scale-95",
                    dark
                      ? "border-background/40 text-background hover:bg-background hover:text-primary"
                      : "border-border text-primary hover:bg-primary hover:text-background",
                  )}
                >
                  {dir < 0 ? (
                    <ArrowLeft aria-hidden="true" className="size-5" />
                  ) : (
                    <ArrowRight aria-hidden="true" className="size-5" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </figure>
      </div>
    </Section>
  );
}
