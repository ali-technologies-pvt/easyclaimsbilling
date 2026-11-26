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
      className="group border-border bg-background rounded-card shadow-soft ease-out-soft hover:shadow-lift flex h-full flex-col overflow-hidden border transition-[transform,box-shadow] duration-300 hover:-translate-y-1"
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
      <div className="flex flex-1 flex-col p-5">
        <SpecialtyIcon
          name={specialty.name}
          className={cn(
            "group-hover:bg-accent group-hover:text-background mb-4 size-12",
            image.src && "bg-background shadow-soft border-border -mt-11 border",
          )}
        />
        <h3 className="text-h4 text-primary font-semibold">{specialty.name}</h3>
        <p className="text-text-muted mt-2 flex-1 text-[0.9375rem]">{specialty.description}</p>
        <span className="text-accent mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold">
          Learn more
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
