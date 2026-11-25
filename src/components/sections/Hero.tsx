"use client";

import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FullBleedPhoto } from "@/components/ui/FullBleedPhoto";
import { MaskedLines } from "@/components/ui/MaskedLines";
import { images, type ImageEntry } from "@/data/images";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

type FanCard = {
  image: ImageEntry;
  rotate: number;
  lift: number;
  position?: string;
  hideOnMobile?: boolean;
};

const fan: FanCard[] = [
  { image: images.svcHands, rotate: -12, lift: 56, hideOnMobile: true },
  { image: images.homeResults, rotate: -6, lift: 18, position: "40% 50%" },
  { image: images.homeHero, rotate: 0, lift: 0, position: "50% 14%" },
  { image: images.homeWhy, rotate: 6, lift: 18, position: "70% 40%" },
  { image: images.svcNotes, rotate: 12, lift: 56, hideOnMobile: true },
];

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <section className="bg-background overflow-hidden pt-14 pb-20 md:pt-20 md:pb-28">
      <Container>
        <div className="mx-auto max-w-[62rem] text-center">
          <MaskedLines
            delay={0.1}
            lines={["Get paid faster,", "with fewer denials."]}
            className="text-primary text-[clamp(2.75rem,1rem+6vw,6.5rem)] leading-[1.02] font-normal tracking-[-0.04em]"
          />
          <motion.p
            {...fade(0.5)}
            className="text-text-muted mx-auto mt-7 max-w-[34rem] text-lg text-pretty md:text-xl"
          >
            We take care of your claims, follow-up and payer calls, so you can spend your day with
            patients instead of paperwork.
          </motion.p>
          <motion.div
            {...fade(0.65)}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <Button href={site.cta.primary.href} size="lg" arrow>
              {site.cta.primary.label}
            </Button>
            <Button href={site.cta.secondary.href} variant="ghost" size="lg" className="px-4">
              {site.cta.secondary.label}
            </Button>
          </motion.div>
        </div>

        <div className="mt-16 flex items-start justify-center md:mt-24" aria-hidden="false">
          {fan.map((card, index) => (
            <motion.div
              key={card.image.alt}
              className={
                "bg-surface rounded-panel shadow-lift relative aspect-[3/4] w-[44vw] max-w-[16rem] shrink-0 overflow-hidden " +
                "-ml-[8vw] first:ml-0 md:-ml-6 " +
                (card.hideOnMobile ? "hidden md:block" : "")
              }
              style={{ marginTop: card.lift }}
              initial={reduce ? false : { opacity: 0, y: 140, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: card.rotate }}
              whileHover={reduce ? undefined : { y: -10, rotate: card.rotate * 0.6 }}
              transition={{ duration: 1.1, delay: 0.7 + index * 0.1, ease }}
            >
              <FullBleedPhoto
                image={card.image}
                priority={index === 2}
                position={card.position}
                sizes="(min-width: 768px) 16rem, 44vw"
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
