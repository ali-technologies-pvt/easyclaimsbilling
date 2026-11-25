"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { FullBleedPhoto } from "@/components/ui/FullBleedPhoto";
import { images, type ImageEntry } from "@/data/images";

const statement =
  "Medical billing should feel simple. We handle your claims, follow-up and payer calls, so your team can give patients their full attention.";

type Tile = { image: ImageEntry; x: number; y: number; from: { x: number; y: number; r: number } };

/** Final positions sit on an arc around the text. `from` is where each tile starts, scattered. */
const left: Tile[] = [
  { image: images.homeResults, x: 0, y: 0, from: { x: -120, y: -260, r: -18 } },
  { image: images.svcHands, x: -56, y: 0, from: { x: -260, y: 140, r: 14 } },
  { image: images.homeCta, x: 10, y: 0, from: { x: -80, y: 320, r: -10 } },
];
const right: Tile[] = [
  { image: images.svcNotes, x: 0, y: 0, from: { x: 120, y: -300, r: 16 } },
  { image: images.homeWhy, x: 56, y: 0, from: { x: 280, y: 100, r: -12 } },
  { image: images.svcMonitor, x: 0, y: 0, from: { x: 60, y: 340, r: 10 } },
];

function Word({
  word,
  progress,
  range,
  still,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  still: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity: still ? 1 : opacity }} className="mr-[0.28em] inline-block">
      {word}
    </motion.span>
  );
}

function FloatingTile({
  tile,
  progress,
  still,
}: {
  tile: Tile;
  progress: MotionValue<number>;
  still: boolean;
}) {
  const x = useTransform(progress, [0, 0.55], [tile.from.x, tile.x]);
  const y = useTransform(progress, [0, 0.55], [tile.from.y, tile.y]);
  const rotate = useTransform(progress, [0, 0.55], [tile.from.r, 0]);
  const opacity = useTransform(progress, [0, 0.25], [0, 1]);
  return (
    <motion.div
      style={still ? { x: tile.x, y: tile.y } : { x, y, rotate, opacity }}
      className="bg-surface rounded-panel relative size-28 overflow-hidden xl:size-36"
    >
      <FullBleedPhoto image={tile.image} sizes="10rem" />
    </motion.div>
  );
}

/** A centered sentence whose words light up on scroll, with photos settling into an arc around it. */
export function StatementReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: textProgress } = useScroll({
    target: textRef,
    offset: ["start 0.85", "end 0.5"],
  });
  const { scrollYProgress: tileProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.9", "center 0.5"],
  });
  const words = statement.split(" ");
  const still = Boolean(reduce);

  return (
    <section ref={sectionRef} className="bg-background overflow-hidden py-24 md:py-40">
      <div className="mx-auto grid max-w-[1440px] items-center px-5 sm:px-8 lg:grid-cols-[1fr_minmax(0,46rem)_1fr] lg:px-14">
        <div className="hidden justify-self-end lg:flex lg:flex-col lg:items-end lg:gap-4">
          {left.map((tile) => (
            <FloatingTile key={tile.image.alt} tile={tile} progress={tileProgress} still={still} />
          ))}
        </div>
        <p
          ref={textRef}
          className="text-primary text-center text-[clamp(1.75rem,1rem+2.4vw,3.25rem)] leading-[1.18] font-normal tracking-[-0.03em] lg:px-6"
        >
          {words.map((word, i) => {
            const start = (i / words.length) * 0.85;
            return (
              <Word
                key={`${word}-${i}`}
                word={word}
                progress={textProgress}
                range={[start, Math.min(1, start + 0.12)]}
                still={still}
              />
            );
          })}
        </p>
        <div className="hidden lg:flex lg:flex-col lg:items-start lg:gap-4">
          {right.map((tile) => (
            <FloatingTile key={tile.image.alt} tile={tile} progress={tileProgress} still={still} />
          ))}
        </div>
      </div>
    </section>
  );
}
