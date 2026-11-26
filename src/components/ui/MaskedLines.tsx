import type { CSSProperties } from "react";

type MaskedLinesProps = {
  lines: string[];
  className?: string;
  /** Seconds before the first line starts. */
  delay?: number;
  as?: "h1" | "h2";
};

/**
 * Headline that slides up line by line from behind a mask.
 * Pure CSS (transform only), so it animates before JavaScript has loaded.
 */
export function MaskedLines({ lines, className, delay = 0, as: Tag = "h1" }: MaskedLinesProps) {
  return (
    <Tag className={className} aria-label={lines.join(" ")}>
      {lines.map((line, index) => (
        <span key={line} aria-hidden="true" className="block overflow-hidden pb-[0.08em]">
          <span
            className="mask-up block"
            style={{ "--delay": `${delay + index * 0.12}s` } as CSSProperties}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
