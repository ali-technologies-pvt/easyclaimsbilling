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

const entry = (alt: string, width = 1200, height = 900, src: string | null = null): ImageEntry => ({
  src,
  alt,
  width,
  height,
});

export const images = {
  megaMenuFeatured: entry(
    "A provider smiling with a parent and child during a clinic visit",
    1200,
    800,
    "/images/services/provider-with-family.webp",
  ),
  homeHero: entry(
    "A provider sitting with a patient in a bright consulting room",
    1067,
    1600,
    "/images/hero/home-hero.webp",
  ),
  homeWhy: entry(
    "A provider reviewing notes at a tidy desk",
    1400,
    1400,
    "/images/about/provider-notes.webp",
  ),
  homeResults: entry(
    "A clinic team member working at a computer with a colleague",
    1600,
    1067,
    "/images/process/billing-workstation.webp",
  ),
  homeCta: entry(
    "A smiling provider talking with colleagues",
    1600,
    1067,
    "/images/cta/smiling-provider.webp",
  ),
  aboutHero: entry(
    "A provider sharing a relaxed moment with a patient",
    1600,
    1067,
    "/images/about/provider-with-patient.webp",
  ),
  aboutTeam: entry(
    "A clinician chatting with an older patient during a home visit",
    1067,
    1600,
    "/images/team/clinician-home-visit.webp",
  ),
  blogDefault: entry(
    "A calculator and stethoscope on a clean desk",
    1400,
    934,
    "/images/blog/calculator-stethoscope.webp",
  ),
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
