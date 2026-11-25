"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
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
  /** Which way the card travels while scrolling: -1 left, 1 right, 0 is the hero card. */
  side: -1 | 0 | 1;
  position?: string;
  hideOnMobile?: boolean;
};

const fan: FanCard[] = [
  { image: images.svcHands, rotate: -12, lift: 56, side: -1, hideOnMobile: true },
  { image: images.homeResults, rotate: -6, lift: 18, side: -1, position: "40% 50%" },
  { image: images.homeHero, rotate: 0, lift: 0, side: 0, position: "50% 14%" },
  { image: images.homeWhy, rotate: 6, lift: 18, side: 1, position: "70% 40%" },
  { image: images.svcNotes, rotate: 12, lift: 56, side: 1, hideOnMobile: true },
];

const cardClass =
  "bg-surface rounded-panel shadow-lift relative aspect-[3/4] w-[44vw] max-w-[16rem] shrink-0 overflow-hidden";

function SideCard({
  card,
  index,
  progress,
  still,
}: {
  card: FanCard;
  index: number;
  progress: MotionValue<number>;
  still: boolean;
}) {
  const x = useTransform(progress, [0, 0.45], [0, card.side * 520]);
  const opacity = useTransform(progress, [0.05, 0.4], [1, 0]);
  return (
    <motion.div
      style={{ marginTop: card.lift, ...(still ? {} : { x, opacity }) }}
      className={"-ml-[8vw] first:ml-0 md:-ml-6 " + (card.hideOnMobile ? "hidden md:block" : "")}
    >
      <motion.div
        className={cardClass}
        initial={still ? false : { opacity: 0, y: 140, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: card.rotate }}
        transition={{ duration: 1.1, delay: 0.7 + index * 0.1, ease }}
      >
        <FullBleedPhoto
          image={card.image}
          position={card.position}
          sizes="(min-width: 768px) 16rem, 44vw"
        />
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const still = Boolean(reduce);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const heroCardRef = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState({ dy: 0, scale: 4 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Measure where the middle card sits so it can grow to fill the stage.
  useEffect(() => {
    const measure = () => {
      const stage = stageRef.current;
      const row = rowRef.current;
      const card = heroCardRef.current;
      if (!stage || !row || !card) return;
      const cardTop = row.offsetTop + card.offsetTop;
      const dy = stage.clientHeight / 2 - (cardTop + card.offsetHeight / 2);
      const scale =
        Math.max(stage.clientWidth / card.offsetWidth, stage.clientHeight / card.offsetHeight) *
        1.02;
      setGeo({ dy, scale });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const headY = useTransform(scrollYProgress, [0, 0.3], [0, -90]);
  const headOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0.08, 0.6], [0, geo.dy]);
  const heroScale = useTransform(scrollYProgress, [0.08, 0.6], [1, geo.scale]);
  const veil = useTransform(scrollYProgress, [0.5, 0.72], [0, 0.7]);
  const closing = useTransform(scrollYProgress, [0.64, 0.8], [0, 1]);
  const closingY = useTransform(scrollYProgress, [0.64, 0.8], [30, 0]);

  const fade = (delay: number) => ({
    initial: still ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  });

  const heroCard = fan[2];

  return (
    <section
      ref={sectionRef}
      className={still ? "bg-background pt-14 pb-20" : "bg-background relative h-[270svh]"}
    >
      <div
        ref={stageRef}
        className={still ? "" : "sticky top-20 h-[calc(100svh-5rem)] overflow-hidden"}
      >
        <motion.div style={still ? undefined : { y: headY, opacity: headOpacity }}>
          <Container>
            <div className="mx-auto max-w-[62rem] pt-10 text-center md:pt-16">
              <MaskedLines
                delay={0.1}
                lines={["Get paid faster,", "with fewer denials."]}
                className="text-primary text-[clamp(2.75rem,1rem+6vw,6.5rem)] leading-[1.02] font-normal tracking-[-0.04em]"
              />
              <motion.p
                {...fade(0.5)}
                className="text-text-muted mx-auto mt-6 max-w-[34rem] text-lg text-pretty md:text-xl"
              >
                We take care of your claims, follow-up and payer calls, so you can spend your day
                with patients instead of paperwork.
              </motion.p>
              <motion.div
                {...fade(0.65)}
                className="mt-8 flex flex-wrap items-center justify-center gap-3"
              >
                <Button href={site.cta.primary.href} size="lg" arrow>
                  {site.cta.primary.label}
                </Button>
                <Button href={site.cta.secondary.href} variant="ghost" size="lg" className="px-4">
                  {site.cta.secondary.label}
                </Button>
              </motion.div>
            </div>
          </Container>
        </motion.div>

        <div
          ref={rowRef}
          className={
            still
              ? "mt-16 flex items-start justify-center"
              : "absolute inset-x-0 top-[62%] flex items-start justify-center"
          }
        >
          {fan.map((card, index) =>
            card.side === 0 ? (
              <motion.div
                key={card.image.alt}
                ref={heroCardRef}
                style={{
                  marginTop: card.lift,
                  ...(still ? {} : { y: heroY, scale: heroScale }),
                }}
                className="z-10 -ml-[8vw] md:-ml-6"
              >
                <motion.div
                  className={cardClass}
                  initial={still ? false : { opacity: 0, y: 140 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.1, delay: 0.7 + index * 0.1, ease }}
                >
                  <FullBleedPhoto
                    image={heroCard.image}
                    priority
                    position={heroCard.position}
                    sizes="100vw"
                  />
                  <motion.div
                    aria-hidden="true"
                    className="bg-primary absolute inset-0"
                    style={still ? { opacity: 0 } : { opacity: veil }}
                  />
                </motion.div>
              </motion.div>
            ) : (
              <SideCard
                key={card.image.alt}
                card={card}
                index={index}
                progress={scrollYProgress}
                still={still}
              />
            ),
          )}
        </div>

        {!still && (
          <motion.div
            style={{ opacity: closing, y: closingY }}
            className="on-dark text-background pointer-events-none absolute inset-0 z-20 grid place-items-center px-5 text-center"
          >
            <p className="max-w-3xl text-[clamp(2rem,1rem+3.4vw,4.5rem)] leading-[1.08] font-normal tracking-[-0.03em]">
              Every claim followed until it is paid.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
