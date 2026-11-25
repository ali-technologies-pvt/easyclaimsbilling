import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { ImageSlot } from "@/components/ui/ImageSlot";
import type { ImageEntry } from "@/data/images";
import type { ServiceSummary } from "@/data/services";

/** Large photo card for the three services most clients start with. */
export function FeaturedServiceCard({
  service,
  image,
}: {
  service: ServiceSummary;
  image: ImageEntry;
}) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group on-dark rounded-panel shadow-soft ease-out-soft hover:shadow-lift flex h-full flex-col overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1"
    >
      <div className="overflow-hidden">
        <ImageSlot
          image={image}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 92vw"
          className="ease-out-soft aspect-[4/3] rounded-none border-0 transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="bg-primary text-background flex flex-1 flex-col p-6 md:p-7">
        <span className="bg-background/10 grid size-11 place-items-center rounded-xl">
          <Icon name={service.icon} className="size-5" />
        </span>
        <h3 className="text-h3 mt-5 font-semibold">{service.title}</h3>
        <p className="text-background/80 mt-2 flex-1">{service.shortDescription}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold">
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
