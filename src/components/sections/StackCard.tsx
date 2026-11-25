"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { FullBleedPhoto } from "@/components/ui/FullBleedPhoto";
import type { ImageEntry } from "@/data/images";

type StackCardProps = {
  href: string;
  title: string;
  description: string;
  image: ImageEntry;
  index: number;
  last: boolean;
};

/** Sticks to the top while the next card slides over it, shrinking slightly as it goes. */
export function StackCard({ href, title, description, image, index, last }: StackCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const shade = useTransform(scrollYProgress, [0, 1], [0, 0.5]);

  return (
    <div ref={ref} className={last ? "" : "h-[78vh] md:h-[92vh]"}>
      <motion.div
        className="sticky origin-top"
        style={{ top: `${6 + index * 0.75}rem`, scale: reduce ? 1 : scale }}
      >
        <Link
          href={href}
          className="group on-dark rounded-panel relative block h-[min(34rem,68vh)] overflow-hidden md:h-[min(36rem,70vh)]"
        >
          <div className="ease-out-soft absolute inset-0 transition-transform duration-[900ms] group-hover:scale-[1.04]">
            <FullBleedPhoto image={image} sizes="(min-width: 1440px) 1312px, 94vw" />
          </div>
          <div className="relative flex h-full flex-col justify-between p-5 md:p-8">
            <span className="bg-background text-primary w-fit rounded-full px-4 py-1.5 text-sm font-semibold tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="bg-primary text-background rounded-card flex items-end justify-between gap-6 p-6 md:max-w-[30rem] md:p-8">
              <span>
                <span className="text-h3 block font-semibold">{title}</span>
                <span className="text-background/90 mt-2 block">{description}</span>
              </span>
              <span className="bg-background text-primary ease-out-soft grid size-12 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                <ArrowUpRight aria-hidden="true" className="size-5" />
              </span>
            </span>
          </div>
          <motion.span
            aria-hidden="true"
            className="bg-primary pointer-events-none absolute inset-0"
            style={{ opacity: reduce ? 0 : shade }}
          />
        </Link>
      </motion.div>
    </div>
  );
}
