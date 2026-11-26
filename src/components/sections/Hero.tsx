"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FullBleedPhoto } from "@/components/ui/FullBleedPhoto";
import { MaskedLines } from "@/components/ui/MaskedLines";
import { StatCounter } from "@/components/ui/StatCounter";
import { heroStats } from "@/data/home";
import { images } from "@/data/images";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25]);

  return (
    <>
      <section ref={sectionRef} className="on-dark bg-primary text-background relative">
        <div className="grid lg:min-h-[max(44rem,calc(100svh-4rem))] lg:grid-cols-2">
          <div className="flex items-center px-5 pt-16 pb-24 sm:px-8 lg:pt-24 lg:pr-16 lg:pb-32 lg:pl-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))]">
            <motion.div
              className="max-w-[44rem]"
              style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
            >
              <MaskedLines
                delay={0.1}
                lines={["Get paid faster,", "with fewer denials."]}
                className="text-[clamp(2.5rem,1.1rem+4.2vw,5rem)] leading-[1.08] font-semibold tracking-[-0.02em]"
              />
              <p
                className="rise-in text-background/85 mt-7 max-w-[34rem] text-lg text-pretty md:text-xl"
                style={{ "--delay": "0.5s" } as CSSProperties}
              >
                We take care of your claims, follow-up and payer calls, so you can spend your day
                with patients instead of paperwork.
              </p>
              <div
                className="rise-in mt-9 flex flex-wrap items-center gap-3"
                style={{ "--delay": "0.65s" } as CSSProperties}
              >
                <Button href={site.cta.primary.href} variant="inverse" size="lg" arrow>
                  {site.cta.primary.label}
                </Button>
                <Button
                  href={site.cta.secondary.href}
                  variant="ghost"
                  size="lg"
                  className="text-background hover:text-background/80 px-4"
                >
                  {site.cta.secondary.label}
                </Button>
              </div>
            </motion.div>
          </div>

          <div className="relative min-h-[26rem] overflow-hidden lg:min-h-full">
            <motion.div
              className="absolute inset-0"
              initial={reduce ? false : { scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.4, ease }}
            >
              <FullBleedPhoto
                image={images.homeHero}
                priority
                parallax
                position="50% 12%"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats bar overlaps the hero edge. Glass is allowed on stat cards. */}
      <div className="relative z-10 -mt-14 md:-mt-16">
        <Container>
          <dl
            className="rise-in bg-background shadow-lift rounded-panel divide-border grid grid-cols-3 divide-x"
            style={{ "--delay": "0.9s" } as CSSProperties}
          >
            {heroStats.map((stat) => (
              <div key={stat.label} className="px-4 py-6 sm:px-8 md:py-8">
                <dd className="text-h2 text-primary leading-none font-semibold">
                  <StatCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </dd>
                <dt className="text-text-muted mt-2 text-xs leading-snug sm:text-base">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </>
  );
}
