"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { ImageEntry } from "@/data/images";
import { cn } from "@/lib/utils";
import { FadeImage } from "./FadeImage";

type ImageSlotProps = {
  image: ImageEntry;
  sizes: string;
  /** Tailwind aspect and radius classes, e.g. "aspect-[4/5] rounded-panel". */
  className?: string;
  priority?: boolean;
  /** Gentle scroll parallax. Only moves the picture inside its frame. */
  parallax?: boolean;
  /** CSS object-position, e.g. "50% 20%", to keep faces in frame when cropped. */
  position?: string;
};

/**
 * Shows a photo with a fixed ratio and fade-in. While no photo has been
 * supplied it shows a plain tinted block, so layouts never shift or look broken.
 */
export function ImageSlot({
  image,
  sizes,
  className,
  priority,
  parallax,
  position,
}: ImageSlotProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <div
      ref={ref}
      className={cn("bg-tint border-border relative overflow-hidden border", className)}
    >
      {image.src && (
        <motion.div
          className="absolute -inset-[6%]"
          style={parallax && !reduce ? { y } : undefined}
        >
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { scale: 1.14 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <FadeImage
              src={image.src}
              alt={image.alt}
              fill
              sizes={sizes}
              priority={priority}
              className="object-cover"
              style={position ? { objectPosition: position } : undefined}
            />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
