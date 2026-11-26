"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { SpecialtyIcon } from "@/components/ui/SpecialtyIcon";
import { specialties } from "@/data/specialties";
import { site } from "@/data/site";
import { useGridKeys } from "./useGridKeys";

const COLUMNS = 4;

/** The specialties shown in the menu. The full list is one click away. */
const featuredNames = [
  "Cardiology",
  "Orthopedic",
  "Pain Management",
  "Neurology",
  "Family Medicine",
  "Pediatrics",
  "Dermatology",
  "Gastroenterology",
  "Psychiatry",
  "Oncology",
  "Radiology",
  "Urgent Care",
  "Ambulatory",
  "Telemedicine",
  "Ophthalmology",
  "Urology",
];

const featured = featuredNames
  .map((name) => specialties.find((s) => s.name === name))
  .filter((s): s is (typeof specialties)[number] => Boolean(s));

type Props = { id: string; onNavigate: () => void };

/** Wide panel with the most requested specialties, each with an icon. */
export function SpecialtiesMegaMenu({ id, onNavigate }: Props) {
  const gridRef = useRef<HTMLUListElement>(null);
  const onKeyDown = useGridKeys(gridRef, COLUMNS);

  return (
    <div
      id={id}
      role="region"
      aria-label="Specialties menu"
      className="shadow-lift bg-background border-border rounded-[2rem] border p-4 sm:p-6"
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <div>
          <ul
            ref={gridRef}
            onKeyDown={onKeyDown}
            aria-label="Popular specialties"
            className="grid grid-cols-4 gap-x-2 gap-y-1"
          >
            {featured.map((specialty) => (
              <li key={specialty.slug}>
                <Link
                  href={`/specialties/${specialty.slug}`}
                  onClick={onNavigate}
                  className="group hover:bg-surface focus-visible:bg-surface flex h-full items-center gap-3 rounded-xl p-3 transition-colors duration-200"
                >
                  <SpecialtyIcon
                    name={specialty.name}
                    className="group-hover:bg-primary group-hover:text-background group-focus-visible:bg-primary group-focus-visible:text-background"
                  />
                  <span className="text-primary text-[0.9375rem] leading-snug font-semibold">
                    {specialty.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-border mt-3 border-t pt-3 pl-3">
            <Link
              href="/specialties"
              onClick={onNavigate}
              className="group text-small text-accent hover:text-primary inline-flex items-center gap-2 py-2 font-semibold transition-colors"
            >
              View all {specialties.length} specialties
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        <aside className="bg-primary text-background flex flex-col justify-end rounded-3xl p-6">
          <p className="text-h4 leading-snug font-semibold text-balance">
            Don&apos;t see your specialty?
          </p>
          <p className="text-small text-background/85 mt-2">
            We bill for more than {specialties.length} specialties. Tell us about your practice and
            we will show you how we would handle your claims.
          </p>
          <Button
            href={site.cta.secondary.href}
            variant="highlight"
            arrow
            onClick={onNavigate}
            className="mt-5 w-full"
          >
            {site.cta.secondary.label}
          </Button>
        </aside>
      </div>
    </div>
  );
}
