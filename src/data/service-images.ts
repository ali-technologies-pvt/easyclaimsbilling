import { pageImages } from "./page-images";
import type { ImageEntry } from "./images";
import { services } from "./services";

/** The service's own photo, used at the top of its page. */
export function serviceHeroImage(slug: string): ImageEntry {
  return pageImages[`/services/${slug}`];
}

/** Open Graph image for a service page. */
export const serviceImages: Record<string, string> = Object.fromEntries(
  services.map((s) => [s.slug, pageImages[`/services/${s.slug}`].src ?? ""]),
);

/**
 * A different service's photo for the overview section, so one page never shows
 * the same picture twice.
 */
export function serviceOverviewImage(slug: string, title: string): ImageEntry {
  const index = services.findIndex((s) => s.slug === slug);
  const other = services[(index + 6) % services.length];
  return {
    ...pageImages[`/services/${other.slug}`],
    alt: `A healthcare team at work, related to ${title}`,
  };
}
