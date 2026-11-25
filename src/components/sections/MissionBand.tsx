"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FullBleedPhoto } from "@/components/ui/FullBleedPhoto";
import { images } from "@/data/images";
import { site } from "@/data/site";

/**
 * A photo that starts as a framed picture and grows to fill the screen as you scroll,
 * then reveals one short promise. Uses transform and opacity only.
 */
export function MissionBand() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.62, 1]);
  const veil = useTransform(scrollYProgress, [0.35, 0.65], [0, 1]);

  if (!images.missionBand.src) return null;

  return (
    <section ref={ref} className="bg-background relative h-[190vh]">
      <div className="on-dark text-background sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <motion.div
          className="rounded-panel absolute inset-0 overflow-hidden"
          style={{ scale: reduce ? 1 : scale }}
        >
          <FullBleedPhoto image={images.missionBand} sizes="100vw" />
          <motion.div
            aria-hidden="true"
            className="bg-primary/55 absolute inset-0"
            style={{ opacity: reduce ? 1 : veil }}
          />
        </motion.div>
        <Container className="relative">
          <motion.div style={{ opacity: reduce ? 1 : veil }}>
            <h2 className="max-w-3xl text-[clamp(2.25rem,1.3rem+3.6vw,4.75rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-balance">
              The paperwork is ours. The patients are yours.
            </h2>
            <p className="text-background/90 mt-6 max-w-xl text-lg md:text-xl">
              Let us take billing off your desk and give your team back its time.
            </p>
            <Button href={site.cta.primary.href} variant="inverse" size="lg" className="mt-9" arrow>
              {site.cta.primary.label}
            </Button>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
