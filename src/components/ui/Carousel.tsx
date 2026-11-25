"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type CarouselProps = {
  /** One element per slide. */
  slides: ReactNode[];
  /** Tailwind basis classes controlling slides per view, e.g. "basis-full md:basis-1/2". */
  slideClassName: string;
  label: string;
  autoplayMs?: number;
};

/** Draggable slider with arrows, dots and autoplay that pauses on hover or focus. */
export function Carousel({ slides, slideClassName, label, autoplayMs = 5000 }: CarouselProps) {
  const [viewportRef, embla] = useEmblaCarousel(
    { align: "start", loop: true, dragFree: false, skipSnaps: false },
    [
      Autoplay({
        delay: autoplayMs,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        stopOnFocusIn: true,
      }),
    ],
  );
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (embla) setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    const update = () => {
      setSnaps(embla.scrollSnapList());
      onSelect();
    };
    update();
    embla.on("select", onSelect).on("reInit", update);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      embla.plugins().autoplay?.stop();
    }
    return () => {
      embla.off("select", onSelect).off("reInit", update);
    };
  }, [embla, onSelect]);

  const arrow =
    "grid size-12 place-items-center rounded-full border border-border bg-background text-primary " +
    "transition-[transform,background-color,color,border-color] duration-200 hover:border-primary hover:bg-primary hover:text-background active:scale-95";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={viewportRef} className="-mx-3 overflow-hidden px-3 py-3">
        <div className="-ml-5 flex touch-pan-y">
          {slides.map((slide, index) => (
            <div
              key={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              className={cn("min-w-0 shrink-0 grow-0 pl-5", slideClassName)}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        {snaps.length > 8 ? (
          <div className="flex flex-1 items-center gap-4" aria-hidden="true">
            <div className="bg-border h-1 max-w-xs flex-1 overflow-hidden rounded-full">
              <div
                className="bg-primary ease-out-soft h-full origin-left rounded-full transition-transform duration-500"
                style={{ transform: `scaleX(${(selected + 1) / snaps.length})` }}
              />
            </div>
            <span className="text-small text-text-muted tabular-nums">
              {selected + 1} / {snaps.length}
            </span>
          </div>
        ) : (
          <div className="flex gap-1" role="group" aria-label={`${label} pages`}>
            {snaps.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to page ${index + 1}`}
                aria-current={index === selected}
                onClick={() => embla?.scrollTo(index)}
                className="group grid h-11 w-6 place-items-center"
              >
                <span
                  className={cn(
                    "h-1.5 rounded-full transition-[width,background-color] duration-300",
                    index === selected
                      ? "bg-primary w-6"
                      : "bg-border group-hover:bg-text-muted w-1.5",
                  )}
                />
              </button>
            ))}
          </div>
        )}
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => embla?.scrollPrev()}
            className={arrow}
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => embla?.scrollNext()}
            className={arrow}
          >
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
