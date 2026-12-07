"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, LayoutGrid, X } from "lucide-react";
import type { LogoItem } from "@/data/payers";
import { cn } from "@/lib/utils";

type LogoSliderProps = {
  items: LogoItem[];
  label: string;
  /** "dark" renders controls for use on a navy band. */
  tone?: "light" | "dark";
  showNames?: boolean;
  /** Omit to hide the "view all" button. */
  viewAllLabel?: string;
};

/**
 * Logo strip with previous/next arrows and a "view all" dialog that lists every
 * name at once. Scrolls natively (snap), so it works with touch and keyboard.
 */
export function LogoSlider({
  items,
  label,
  tone = "light",
  showNames = false,
  viewAllLabel,
}: LogoSliderProps) {
  const track = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const paused = useRef(false);
  const dark = tone === "dark";

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (paused.current || document.hidden) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      if (atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
      else {
        const tile = el.querySelector("li")?.getBoundingClientRect().width ?? 200;
        el.scrollBy({ left: tile + 16, behavior: "smooth" });
      }
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const move = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow = cn(
    "grid size-12 place-items-center rounded-full border transition-[transform,opacity,background-color] duration-200 active:scale-95 disabled:opacity-35",
    dark
      ? "border-background/30 text-background hover:bg-background hover:text-primary"
      : "border-border bg-background text-primary hover:bg-primary hover:text-background",
  );

  const logo = (item: LogoItem, size: "lg" | "sm") => (
    <>
      <Image
        src={item.src}
        alt={item.name}
        width={190}
        height={65}
        className={cn("w-auto max-w-full object-contain", size === "lg" ? "h-16" : "h-12")}
      />
      {showNames && <span className="text-small text-primary font-semibold">{item.name}</span>}
    </>
  );

  return (
    <div>
      <ul
        ref={track}
        aria-label={label}
        data-lenis-prevent
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onFocus={() => (paused.current = true)}
        onBlur={() => (paused.current = false)}
        className="flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-1 pb-1 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li
            key={item.name}
            className={cn(
              "border-border bg-background rounded-card flex shrink-0 snap-start flex-col items-center justify-center gap-2 border px-4",
              showNames ? "h-44 w-44 sm:h-48 sm:w-52" : "h-24 w-52 sm:w-56",
            )}
          >
            {logo(item, "lg")}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          className={arrow}
          onClick={() => move(-1)}

          aria-label={`Previous ${label.toLowerCase()}`}
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        {viewAllLabel && (
          <button
            type="button"
            onClick={() => dialog.current?.showModal()}
            className={cn(
              "text-small inline-flex min-h-12 items-center gap-2 rounded-full border px-5 font-semibold transition-colors duration-200",
              dark
                ? "border-background/30 text-background hover:bg-background hover:text-primary"
                : "border-border bg-background text-primary hover:bg-primary hover:text-background",
            )}
          >
            <LayoutGrid aria-hidden="true" className="size-4" />
            {viewAllLabel}
          </button>
        )}
        <button
          type="button"
          className={arrow}
          onClick={() => move(1)}

          aria-label={`Next ${label.toLowerCase()}`}
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>

      <dialog
        ref={dialog}
        aria-label={label}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
        className="bg-background text-primary m-auto max-h-[85vh] w-[min(92vw,64rem)] overflow-y-auto rounded-3xl p-5 backdrop:bg-black/60 sm:p-8"
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h3 className="text-h4 font-semibold">{label}</h3>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="border-border hover:bg-surface grid size-11 place-items-center rounded-full border"
            aria-label="Close"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => (
            <li
              key={item.name}
              className="border-border bg-surface flex min-h-28 flex-col items-center justify-center gap-2 rounded-2xl border p-3 text-center"
            >
              {logo(item, "sm")}
              {!showNames && <span className="text-small font-semibold">{item.name}</span>}
            </li>
          ))}
        </ul>
      </dialog>
    </div>
  );
}
