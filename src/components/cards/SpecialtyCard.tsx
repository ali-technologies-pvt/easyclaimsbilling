import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SpecialtyIcon } from "@/components/ui/SpecialtyIcon";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { specialtyImage } from "@/data/images";
import { cn } from "@/lib/utils";
import type { Specialty } from "@/data/specialties";

/** One card design, used in the slider and in the /specialties grid. */
export function SpecialtyCard({ specialty }: { specialty: Specialty }) {
  const image = specialtyImage(specialty.slug, specialty.name);
  return (
    <Link
      href={`/specialties/${specialty.slug}`}
      className="group border-border bg-background shadow-soft ease-out-soft hover:shadow-lift flex h-full flex-col overflow-hidden rounded-3xl border transition-[transform,box-shadow] duration-300 hover:-translate-y-1"
    >
      {image.src && (
        <div className="overflow-hidden">
          <ImageSlot
            image={image}
            sizes="(min-width: 1280px) 290px, (min-width: 640px) 45vw, 90vw"
            className="ease-out-soft aspect-[4/3] rounded-none border-0 transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className={cn("flex flex-1 p-5", image.src ? "flex-col" : "gap-4 sm:flex-col sm:gap-0")}>
        <SpecialtyIcon
          name={specialty.name}
          className={cn(
            "group-hover:bg-accent group-hover:text-background size-11 shrink-0 sm:size-12",
            image.src ? "mb-4" : "sm:mb-4",
            image.src && "shadow-soft border-background -mt-11 border-4",
          )}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="text-h4 text-primary font-semibold">{specialty.name}</h3>
          <p
            className={cn(
              "text-text-muted mt-1.5 flex-1 text-[0.9375rem] sm:mt-2",
              !image.src && "line-clamp-2 sm:line-clamp-none",
            )}
          >
            {specialty.description}
          </p>
          <span className="text-accent mt-3 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold sm:mt-4">
            Learn more
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
