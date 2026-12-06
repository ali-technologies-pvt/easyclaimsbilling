"use client";

import { Search, X } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { inputClass } from "@/components/ui/form";
import type { FaqGroup } from "@/data/faqs";

/** Grouped FAQ accordions with a search box that filters across every group. */
const groupSubtitle: Record<string, string> = {
  pricing: "What billing costs and how our agreements work.",
  "getting-started": "How we set up your practice and who you will talk to.",
  security: "How we protect your data and handle patient privacy.",
  results: "What reports you receive and how we measure progress.",
};

export function FaqExplorer({ groups }: { groups: FaqGroup[] }) {
  const [query, setQuery] = useState("");
  const id = useId();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((g) => ({
        ...g,
        faqs: g.faqs.filter(
          (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q),
        ),
      }))
      .filter((g) => g.faqs.length > 0);
  }, [groups, query]);

  return (
    <div>
      <div className="mx-auto max-w-xl">
        <label htmlFor={id} className="sr-only">
          Search questions
        </label>
        <div className="relative">
          <Search
            aria-hidden="true"
            className="text-text-muted pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2"
          />
          <input
            id={id}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions, for example pricing"
            className={`${inputClass} pr-12 pl-12`}
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="text-text-muted hover:text-primary absolute top-1/2 right-3 grid size-8 -translate-y-1/2 place-items-center rounded-full"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-14 space-y-14" aria-live="polite">
        {filtered.map((group) => (
          <section key={group.id} className="grid gap-6 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <h2 className="text-h3 text-primary font-semibold">{group.title}</h2>
              {groupSubtitle[group.id] && (
                <p className="text-text-muted mt-2">{groupSubtitle[group.id]}</p>
              )}
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion items={group.faqs} />
            </div>
          </section>
        ))}
        {filtered.length === 0 && (
          <p className="text-text-muted text-center">
            No question matches “{query}”. Try another word, or send us your question on the contact
            page.
          </p>
        )}
      </div>
    </div>
  );
}
