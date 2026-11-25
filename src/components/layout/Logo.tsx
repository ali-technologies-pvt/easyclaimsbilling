import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

type LogoProps = {
  /** `compact` drops the tagline so it stays readable at header size. */
  variant?: "compact" | "full";
  className?: string;
  priority?: boolean;
};

const files = {
  compact: { src: "/brand/logo-header.png", width: 640, height: 159 },
  full: { src: "/brand/logo.png", width: 700, height: 182 },
};

/** The owner's logo, linked to the home page. */
export function Logo({ variant = "compact", className, priority = false }: LogoProps) {
  const file = files[variant];
  return (
    <Link
      href="/"
      aria-label={`${site.name}, home`}
      className={cn("inline-flex shrink-0 items-center rounded-lg", className)}
    >
      <Image
        src={file.src}
        width={file.width}
        height={file.height}
        alt={`${site.name}. ${site.tagline}.`}
        priority={priority}
        sizes="(min-width: 1024px) 200px, 170px"
        className="h-auto w-full"
      />
    </Link>
  );
}
