"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { FullBleedPhoto } from "@/components/ui/FullBleedPhoto";
import type { ImageEntry } from "@/data/images";

export type StackItem = {
  href: string;
  title: string;
  description: string;
  image: ImageEntry;
};

function Card({
  item,
  index,
  total,
  progress,
  still,
}: {
  item: StackItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  still: boolean;
}) {
  // Each card shrinks and dims while the next one slides over it.
  const range: [number, number] = [index / total, (index + 1) / total];
  const last = index === total - 1;
  const scale = useTransform(progress, range, [1, last ? 1 : 0.95]);
  const shade = useTransform(progress, range, [0, last ? 0 : 0.35]);

  return (
    <motion.div
      className="sticky origin-top"
      style={{ top: `${6 + index * 0.9}rem`, scale: still ? 1 : scale }}
    >
      <Link
        href={item.href}
        className="group on-dark rounded-panel shadow-lift relative mx-auto block aspect-[16/9] w-[min(100%,calc(72vh*1.7778))] overflow-hidden"
      >
        <div className="ease-out-soft absolute inset-0 transition-transform duration-[900ms] group-hover:scale-[1.04]">
          <FullBleedPhoto image={item.image} sizes="(min-width: 1440px) 1312px, 94vw" />
        </div>
        <div className="relative flex h-full flex-col justify-between p-5 md:p-8">
          <span className="bg-background text-primary w-fit rounded-full px-4 py-1.5 text-sm font-semibold tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="bg-primary text-background rounded-card flex items-end justify-between gap-6 p-6 md:max-w-[30rem] md:p-8">
            <span>
              <span className="text-h3 block font-semibold">{item.title}</span>
              <span className="text-background/90 mt-2 block">{item.description}</span>
            </span>
            <span className="bg-background text-primary ease-out-soft grid size-12 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              <ArrowUpRight aria-hidden="true" className="size-5" />
            </span>
          </span>
        </div>
        <motion.span
          aria-hidden="true"
          className="bg-primary pointer-events-none absolute inset-0"
          style={{ opacity: still ? 0 : shade }}
        />
      </Link>
    </motion.div>
  );
}

/** Cards that pin to the top one after another, each sliding over the one before it. */
export function StackedCards({ items }: { items: StackItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 30%", "end end"] });

  return (
    <div ref={ref} className="space-y-6 md:space-y-8">
      {items.map((item, index) => (
        <Card
          key={item.href}
          item={item}
          index={index}
          total={items.length}
          progress={scrollYProgress}
          still={Boolean(reduce)}
        />
      ))}
    </div>
  );
}
