import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "inverse" | "highlight" | "outlineLight";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-control font-semibold " +
  "select-none whitespace-nowrap transition-[transform,color,background-color,border-color] duration-200 " +
  "ease-out-soft active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60";

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[0.9375rem]",
  lg: "min-h-13 px-7 text-base",
};

/** Colors for rest and hover. `fill` is the layer that slides in on hover. */
const variants: Record<Variant, { root: string; fill: string }> = {
  primary: {
    root: "bg-primary text-background border border-primary",
    fill: "bg-secondary",
  },
  secondary: {
    root: "bg-transparent text-primary border border-primary/30 hover:text-background hover:border-primary",
    fill: "bg-primary",
  },
  inverse: {
    root: "bg-background text-primary border border-background hover:text-background",
    fill: "bg-accent",
  },
  highlight: {
    root: "bg-highlight text-primary border border-highlight",
    fill: "bg-background",
  },
  outlineLight: {
    root: "bg-transparent text-background border border-background/35 hover:border-background hover:bg-background/10",
    fill: "bg-transparent",
  },
  ghost: {
    root: "bg-transparent text-accent border border-transparent px-2 hover:text-primary",
    fill: "bg-transparent",
  },
};

type ButtonOwnProps = {
  variant?: Variant;
  size?: Size;
  /** Shows an arrow that nudges forward on hover. */
  arrow?: boolean;
  children: ReactNode;
  className?: string;
};

type ButtonAsLink = ButtonOwnProps & { href: string } & Omit<
    ComponentPropsWithoutRef<typeof Link>,
    keyof ButtonOwnProps | "href"
  >;
type ButtonAsButton = ButtonOwnProps & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<"button">,
    keyof ButtonOwnProps
  >;

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "primary", size = "md", arrow = false, children, className, ...rest } = props;
  const v = variants[variant];
  const classes = cn(base, sizes[size], v.root, className);

  const content = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "ease-out-soft absolute inset-0 -translate-x-full transition-transform duration-300 group-hover:translate-x-0 group-focus-visible:translate-x-0",
          v.fill,
        )}
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {arrow && (
          <ArrowRight
            aria-hidden="true"
            className="ease-out-soft size-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        )}
      </span>
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, ...linkRest } = rest as Omit<ButtonAsLink, keyof ButtonOwnProps>;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...buttonRest } = rest as Omit<ButtonAsButton, keyof ButtonOwnProps>;
  return (
    <button type={type} className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
