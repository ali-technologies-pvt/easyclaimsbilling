"use client";

import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { MaskedLines } from "@/components/ui/MaskedLines";
import { StatCounter } from "@/components/ui/StatCounter";
import { heroStats } from "@/data/home";
import { images } from "@/data/images";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <section className="on-dark bg-primary text-background relative overflow-hidden">
      <Container className="grid items-end gap-12 pt-14 lg:grid-cols-12 lg:gap-8 lg:pt-24">
        <div className="pb-4 lg:col-span-7 lg:pb-20">
          <MaskedLines
            delay={0.1}
            lines={["Get paid faster,", "with fewer", "denials."]}
            className="text-[clamp(2.9rem,1.5rem+5.6vw,6rem)] leading-[1.02] font-semibold tracking-[-0.035em]"
          />
          <motion.p
            {...fade(0.55)}
            className="text-background/85 mt-8 max-w-[34rem] text-lg text-pretty md:text-xl"
          >
            We take care of your claims, follow-up and payer calls, so you can spend your day with
            patients instead of paperwork.
          </motion.p>
          <motion.div {...fade(0.7)} className="mt-9 flex flex-wrap items-center gap-3">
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
          </motion.div>

          <motion.dl
            {...fade(0.9)}
            className="border-background/20 mt-14 grid max-w-xl grid-cols-3 gap-6 border-t pt-8"
          >
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dd className="text-h2 leading-none font-semibold">
                  <StatCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </dd>
                <dt className="text-background/80 mt-2 text-xs leading-snug sm:text-sm">
                  {stat.label}
                </dt>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* The photo sits on the bottom edge of the hero and is revealed by a sliding cover. */}
        <div className="relative lg:col-span-5">
          <motion.div
            className="relative"
            initial={reduce ? false : { scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease }}
          >
            <ImageSlot
              image={images.homeHero}
              priority
              sizes="(min-width: 1280px) 520px, (min-width: 1024px) 40vw, 92vw"
              className="rounded-t-panel aspect-[4/4.6] w-full border-0 border-b-0 sm:aspect-[4/3.6] lg:aspect-[4/6]"
            />
          </motion.div>
          <motion.div
            aria-hidden="true"
            className="bg-primary rounded-t-panel absolute inset-0 origin-top"
            initial={reduce ? false : { scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 1.1, delay: 0.25, ease }}
          />
        </div>
      </Container>
    </section>
  );
}
