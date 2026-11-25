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
    "A doctor talking with a patient in a bright clinic office",
    1600,
    900,
    "/images/services/consult-clinic.webp",
  ),
  homeHero: entry(
    "A smiling nurse in navy scrubs with her arms crossed",
    1100,
    1520,
    "/images/hero/nurse-portrait.webp",
  ),
  homeWhy: entry(
    "Two clinicians reviewing information together on a tablet",
    1200,
    889,
    "/images/about/team-tablet.webp",
  ),
  homeResults: entry(
    "A doctor in a white coat speaking with a patient at a desk",
    1600,
    900,
    "/images/services/consult-doctor.webp",
  ),
  homeCta: entry(
    "A doctor in conversation with a patient in a clinic office",
    1600,
    900,
    "/images/services/consult-clinic.webp",
  ),
  heroInset: entry(
    "A doctor in conversation with a patient in a clinic office",
    1600,
    900,
    "/images/services/consult-clinic.webp",
  ),
  svcMonitor: entry(
    "A clinician holding a tablet beside a colleague",
    1400,
    934,
    "/images/services/tablet-closeup.webp",
  ),
  svcNotes: entry(
    "A doctor signing a form on a clipboard while a patient waits",
    1600,
    900,
    "/images/services/paperwork-hands.webp",
  ),
  svcHands: entry(
    "A dental hygienist smiling while treating a relaxed patient",
    1400,
    934,
    "/images/services/dental-visit.webp",
  ),
  missionBand: entry(
    "A doctor at a laptop speaking with a patient in a bright clinic office",
    2000,
    1000,
    "/images/about/consult-wide.webp",
  ),
  aboutHero: entry(
    "A doctor in a white coat speaking with a patient at a desk",
    1600,
    900,
    "/images/services/consult-doctor.webp",
  ),
  aboutTeam: entry(
    "A doctor in conversation with a patient in a clinic office",
    1600,
    900,
    "/images/services/consult-clinic.webp",
  ),
  blogDefault: entry(
    "A clinician holding a tablet beside a colleague",
    1400,
    934,
    "/images/services/tablet-closeup.webp",
  ),
  testimonialT1: entry("Portrait of a practice manager", 400, 400, "/images/testimonials/t1.webp"),
  testimonialT2: entry(
    "Portrait of an orthopedic physician",
    400,
    400,
    "/images/testimonials/t2.webp",
  ),
  testimonialT3: entry(
    "Portrait of a behavioral health administrator",
    400,
    400,
    "/images/testimonials/t3.webp",
  ),
  testimonialT4: entry("Portrait of a pediatrician", 400, 400, "/images/testimonials/t4.webp"),
} satisfies Record<string, ImageEntry>;

export type ImageKey = keyof typeof images;

/** Specialty thumbnails. Add `specialtyImages["cardiology"] = {...}` entries as photos arrive. */
export const specialtyImages: Record<string, ImageEntry> = {};

export function specialtyImage(slug: string, name: string): ImageEntry {
  return specialtyImages[slug] ?? entry(`${name} care team at work`, 800, 600);
}
