"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";

const statement =
  "Medical billing should feel simple. We handle your claims, follow-up and payer calls, so your team can give patients their full attention.";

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
  const opacity = useTransform(progress, range, [0.6, 1]);
  return (
    <motion.span style={{ opacity: still ? 1 : opacity }} className="mr-[0.28em] inline-block">
      {word}
    </motion.span>
  );
}

/** One large sentence whose words light up as you scroll past it. */
export function StatementReveal() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = statement.split(" ");

  return (
    <section className="bg-background pt-24 pb-12 md:pt-32 md:pb-16">
      <Container>
        <p
          ref={ref}
          className="text-primary max-w-6xl text-[clamp(1.875rem,1rem+2.9vw,3.75rem)] leading-[1.15] font-medium tracking-[-0.02em]"
        >
          {words.map((word, i) => {
            const start = (i / words.length) * 0.85;
            return (
              <Word
                key={`${word}-${i}`}
                word={word}
                progress={scrollYProgress}
                range={[start, Math.min(1, start + 0.12)]}
                still={Boolean(reduce)}
              />
            );
          })}
        </p>
      </Container>
    </section>
  );
}
