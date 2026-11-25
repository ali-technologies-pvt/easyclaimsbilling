import type { ImageEntry } from "@/data/images";
import { cn } from "@/lib/utils";
import { ImageSlot } from "./ImageSlot";

type FullBleedPhotoProps = {
  image: ImageEntry;
  sizes: string;
  priority?: boolean;
  parallax?: boolean;
  position?: string;
  className?: string;
};

/** Fills its (relatively positioned) parent edge to edge, with no radius or border. */
export function FullBleedPhoto({
  image,
  sizes,
  priority,
  parallax,
  position,
  className,
}: FullBleedPhotoProps) {
  return (
    <div className={cn("absolute inset-0", className)}>
      <ImageSlot
        image={image}
        sizes={sizes}
        priority={priority}
        parallax={parallax}
        position={position}
        className="size-full rounded-none border-0"
      />
    </div>
  );
}
