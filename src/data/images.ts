/**
 * Central image map. Every photo on the site is looked up here, so a picture
 * is swapped by changing one path. `src: null` means no photo has been added
 * yet and the page shows a plain brand-colored block instead.
 *
 * To add a photo: put the file in /public/images/<section>/ and set `src`,
 * for example "/images/hero/home-hero.jpg". Credit it in credits.md.
 */
export type ImageEntry = {
  src: string | null;
  alt: string;
  width: number;
  height: number;
};

const entry = (alt: string, width = 1200, height = 900): ImageEntry => ({
  src: null,
  alt,
  width,
  height,
});

export const images = {
  megaMenuFeatured: entry(
    "A billing specialist reviewing practice reports with a provider",
    800,
    600,
  ),
  homeHero: entry(
    "A friendly billing specialist helping a practice manager at a laptop",
    1600,
    2000,
  ),
  homeWhy: entry("A provider and billing coordinator discussing a patient schedule", 1400, 1400),
  homeResults: entry("A practice team reviewing monthly billing results together", 2000, 1000),
  homeCta: entry("A clinic front desk team smiling at the reception counter", 2000, 1000),
  testimonialT1: entry("Portrait of a practice manager", 400, 400),
  testimonialT2: entry("Portrait of an orthopedic physician", 400, 400),
  testimonialT3: entry("Portrait of a behavioral health administrator", 400, 400),
  testimonialT4: entry("Portrait of a pediatrician", 400, 400),
} satisfies Record<string, ImageEntry>;

export type ImageKey = keyof typeof images;

/** Specialty thumbnails. Add `specialtyImages["cardiology"] = {...}` entries as photos arrive. */
export const specialtyImages: Record<string, ImageEntry> = {};

export function specialtyImage(slug: string, name: string): ImageEntry {
  return specialtyImages[slug] ?? entry(`${name} care team at work`, 800, 600);
}
