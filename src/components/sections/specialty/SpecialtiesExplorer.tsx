"use client";

import { Search, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { SpecialtyCard } from "@/components/cards/SpecialtyCard";
import { inputClass } from "@/components/ui/form";
import { specialties } from "@/data/specialties";

/** Searchable grid of every specialty. The `?search=` query fills the box on arrival. */
export function SpecialtiesExplorer() {
  const params = useSearchParams();
  const [query, setQuery] = useState(() => params.get("search") ?? "");
  const id = useId();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return specialties;
    return specialties.filter(
      (s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div>
      <div className="mx-auto max-w-xl">
        <label htmlFor={id} className="sr-only">
          Search specialties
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
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by specialty, for example cardiology"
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
        <p aria-live="polite" className="text-text-muted mt-3 text-center text-sm">
          {results.length === specialties.length
            ? `Showing all ${specialties.length} specialties`
            : `${results.length} ${results.length === 1 ? "specialty" : "specialties"} found`}
        </p>
      </div>

      <h2 className="sr-only">All specialties</h2>
      {results.length > 0 ? (
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((specialty) => (
            <li key={specialty.slug}>
              <SpecialtyCard specialty={specialty} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="border-border rounded-panel mx-auto mt-12 max-w-xl border border-dashed p-10 text-center">
          <p className="text-h4 text-primary font-semibold">No specialty matches “{query}”</p>
          <p className="text-text-muted mt-2">
            Try a shorter word, or tell us about your practice and we will confirm we can help.
          </p>
        </div>
      )}
    </div>
  );
}
