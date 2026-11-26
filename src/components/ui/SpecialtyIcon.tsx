import { fallbackSpecialtyIcon, specialtyIcons } from "@/data/specialty-icons";
import { cn } from "@/lib/utils";

/** Rounded icon tile for a specialty. The icon is decorative; the name is always next to it. */
export function SpecialtyIcon({
  name,
  className,
  iconClassName,
}: {
  name: string;
  className?: string;
  iconClassName?: string;
}) {
  const Icon = specialtyIcons[name] ?? fallbackSpecialtyIcon;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "bg-surface text-accent grid size-11 shrink-0 place-items-center rounded-xl transition-[transform,background-color,color] duration-200",
        className,
      )}
    >
      <Icon className={cn("size-6", iconClassName)} strokeWidth={1.75} />
    </span>
  );
}
