import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Kept for data compatibility. Not shown: labels above headings add noise. */
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Use on dark sections so text stays readable. */
  inverted?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
};

export function SectionHeading({
  title,
  description,
  align = "left",
  inverted = false,
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <Tag
        className={cn(
          "font-normal tracking-[-0.03em] text-balance",
          Tag === "h1" ? "text-h1" : "text-h2",
          inverted ? "text-background" : "text-primary",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "mt-4 max-w-[62ch] text-lg text-pretty",
            align === "center" && "mx-auto",
            inverted ? "text-background/85" : "text-text-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
