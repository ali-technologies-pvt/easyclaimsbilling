import clsx, { type ClassValue } from "clsx";

/** Join class names, skipping falsy values. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/** "March 4, 2026" from an ISO date. Always US English so server and browser match. */
export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** URL-safe slug for category names. */
export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Soft tile colors (background + icon color) used to make cards colorful. Cycle by index. */
export const tints = [
  { bg: "bg-mint", icon: "text-accent" },
  { bg: "bg-sky", icon: "text-secondary" },
  { bg: "bg-sun", icon: "text-primary" },
  { bg: "bg-blush", icon: "text-primary" },
] as const;

export const tintAt = (index: number) => tints[index % tints.length];

/** Stable tint for a name, so the same specialty always gets the same color. */
export function tintFor(name: string) {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return tintAt(hash);
}
