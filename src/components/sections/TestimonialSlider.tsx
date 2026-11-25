"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Section, type SectionTone } from "@/components/ui/Section";
import { images, type ImageKey } from "@/data/images";
import { testimonials } from "@/data/testimonials";

/** One large quote at a time, with the person's photo. Quiet, editorial, easy to read. */
export function TestimonialSlider({ tone = "surface" }: { tone?: SectionTone }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const t = testimonials[index];
  const image = images[`testimonial${t.id.toUpperCase()}` as ImageKey];
  const go = (dir: number) =>
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);

  return (
    <Section tone={tone} className="overflow-hidden">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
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
                  className="rounded-panel aspect-[4/5] w-full"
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
                <blockquote className="text-primary text-[clamp(1.5rem,1.1rem+1.7vw,2.5rem)] leading-[1.25] font-medium tracking-tight text-balance">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8">
                  <span className="text-primary block font-semibold">{t.name}</span>
                  <span className="text-text-muted block">{t.role}</span>
                </figcaption>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="border-border mt-10 flex items-center justify-between border-t pt-6">
            <p className="text-text-muted text-small tabular-nums">
              {index + 1} of {testimonials.length}
            </p>
            <div className="flex gap-2">
              {[-1, 1].map((dir) => (
                <button
                  key={dir}
                  type="button"
                  onClick={() => go(dir)}
                  aria-label={dir < 0 ? "Previous testimonial" : "Next testimonial"}
                  className="border-border text-primary hover:bg-primary hover:text-background rounded-control grid size-12 place-items-center border transition-colors active:scale-95"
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
