"use client";

import { FadeImage } from "@/components/ui/FadeImage";
import { serviceImages } from "@/data/service-images";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { ServiceSummary } from "@/data/services";
import { cn } from "@/lib/utils";

/** Flat brand colors for the side cards. The centered card is always navy. */
const sideColors = [
  "bg-secondary text-background",
  "bg-accent text-background",
  "bg-mint text-primary",
  "bg-sky text-primary",
];

/** Uneven corners give every card the same soft, hand-cut shape. */
const shape = "rounded-[2.25rem_3.5rem_4.5rem_2rem]";

function ServiceSlide({
  service,
  index,
  active,
}: {
  service: ServiceSummary;
  index: number;
  active: boolean;
}) {
  const onDark = active || index % 4 < 2;
  const photo = serviceImages[service.slug];
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group ease-out-soft relative mt-16 flex min-h-[26rem] flex-col justify-end p-6 transition-transform duration-500",
        shape,
        active ? "bg-primary text-background scale-100" : cn(sideColors[index % 4], "scale-[0.86]"),
      )}
    >
      {photo && (
        <span className="shadow-lift absolute inset-x-5 -top-14 block h-48 overflow-hidden rounded-[1.5rem_1.5rem_1.5rem_3rem]">
          <FadeImage
            src={photo}
            alt=""
            fill
            sizes="(min-width: 1280px) 22vw, (min-width: 640px) 40vw, 80vw"
            className="ease-out-soft object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </span>
      )}
      <span
        className={cn(
          "mb-4 grid size-11 place-items-center rounded-full",
          onDark ? "bg-background/15" : "bg-background",
        )}
      >
        <Icon name={service.icon} className="size-5" />
      </span>
      <span className="block text-xl leading-snug font-semibold">{service.title}</span>
      <span className={cn("mt-2 block text-[0.9375rem]", onDark ? "opacity-90" : "opacity-85")}>
        {service.shortDescription}
      </span>
      <span
        className={cn(
          "mt-6 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold",
          onDark ? "bg-background/15" : "bg-background text-primary",
        )}
      >
        Learn more
        <ArrowUpRight
          aria-hidden="true"
          className="ease-out-soft size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </Link>
  );
}

/** A drag-and-arrow carousel. The centered service is larger and navy, the rest sit back. */
export function ServicesCarousel({ services }: { services: ServiceSummary[] }) {
  const [viewportRef, embla] = useEmblaCarousel({ align: "center", loop: true, skipSnaps: false }, [
    Autoplay({ delay: 3200, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (embla) setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    embla.on("select", onSelect).on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect).off("reInit", onSelect);
    };
  }, [embla, onSelect]);

  const arrow =
    "grid size-12 place-items-center rounded-full border border-border bg-background text-primary " +
    "transition-[transform,background-color,color,border-color] duration-200 hover:border-primary hover:bg-primary hover:text-background active:scale-95";

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Our services">
      <div ref={viewportRef} className="overflow-hidden pt-4 pb-6">
        <div className="flex touch-pan-y items-center">
          {services.map((service, index) => (
            <div
              key={service.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${services.length}`}
              className="min-w-0 shrink-0 grow-0 basis-[78%] px-2 sm:basis-[46%] lg:basis-[32%] xl:basis-[27%]"
            >
              <ServiceSlide service={service} index={index} active={index === selected} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between gap-4 px-3 sm:px-4 lg:px-10">
        <div className="flex flex-1 items-center gap-4" aria-hidden="true">
          <div className="bg-border h-1 max-w-xs flex-1 overflow-hidden rounded-full">
            <div
              className="bg-primary ease-out-soft h-full origin-left rounded-full transition-transform duration-500"
              style={{ transform: `scaleX(${(selected + 1) / services.length})` }}
            />
          </div>
          <span className="text-small text-text-muted tabular-nums">
            {selected + 1} / {services.length}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous service"
            onClick={() => embla?.scrollPrev()}
            className={arrow}
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next service"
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
