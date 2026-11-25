"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import type { Faq } from "@/data/faqs";
import { cn } from "@/lib/utils";

/** One question open at a time. Answers fade and slide in (transform and opacity only). */
export function FAQAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const baseId = useId();

  return (
    <div className="divide-border border-border divide-y border-y">
      {items.map((item, index) => {
        const isOpen = open === index;
        const buttonId = `${baseId}-q${index}`;
        const panelId = `${baseId}-a${index}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span
                  className={cn(
                    "group-hover:text-secondary text-lg font-semibold transition-colors duration-200",
                    isOpen ? "text-secondary" : "text-primary",
                  )}
                >
                  {item.question}
                </span>
                <span className="border-border text-primary group-hover:border-primary group-hover:bg-surface grid size-10 shrink-0 place-items-center rounded-full border transition-[background-color,border-color] duration-200">
                  <Plus
                    aria-hidden="true"
                    className={cn(
                      "ease-out-soft size-5 transition-transform duration-300",
                      isOpen && "rotate-45",
                    )}
                  />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.p
                    initial={reduce ? false : { opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="text-text-muted max-w-[62ch] pr-14 pb-6 text-pretty"
                  >
                    {item.answer}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}
