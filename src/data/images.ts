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
  fanDoctor: entry(
    "A doctor talking with an older patient at a desk",
    1067,
    1600,
    "/images/hero/home-hero.webp",
  ),
  fanHomeVisit: entry(
    "A clinician smiling during a visit with a patient at home",
    1067,
    1600,
    "/images/team/clinician-home-visit.webp",
  ),
  fanSmile: entry(
    "A smiling doctor in a white coat with a stethoscope",
    1000,
    1250,
    "/images/process/team-conversation.webp",
  ),
  fanNotes: entry(
    "A doctor writing notes at a bright desk",
    1400,
    1400,
    "/images/about/provider-notes.webp",
  ),
  megaMenuFeatured: entry(
    "A doctor talking with a patient in a bright clinic office",
    2000,
    1125,
    "/images/services/consult-clinic.webp",
  ),
  homeHero: entry(
    "A smiling nurse in navy scrubs with her arms crossed",
    1500,
    2073,
    "/images/hero/nurse-portrait.webp",
  ),
  homeWhy: entry(
    "Two clinicians reviewing information together on a tablet",
    1800,
    1277,
    "/images/about/team-tablet.webp",
  ),
  homeResults: entry(
    "A doctor in a white coat speaking with a patient at a desk",
    2000,
    1125,
    "/images/services/consult-doctor.webp",
  ),
  homeCta: entry(
    "A doctor in conversation with a patient in a clinic office",
    2000,
    1125,
    "/images/services/consult-clinic.webp",
  ),
  heroInset: entry(
    "A doctor in conversation with a patient in a clinic office",
    2000,
    1125,
    "/images/services/consult-clinic.webp",
  ),
  svcMonitor: entry(
    "A clinician holding a tablet beside a colleague",
    1800,
    1200,
    "/images/services/tablet-closeup.webp",
  ),
  svcNotes: entry(
    "A doctor signing a form on a clipboard while a patient waits",
    2000,
    1125,
    "/images/services/paperwork-hands.webp",
  ),
  svcHands: entry(
    "A dental hygienist smiling while treating a relaxed patient",
    2000,
    1333,
    "/images/services/dental-visit.webp",
  ),
  missionBand: entry(
    "A dental hygienist smiling while treating a relaxed patient",
    2400,
    1200,
    "/images/about/dental-wide.webp",
  ),
  aboutHero: entry(
    "A doctor in a white coat speaking with a patient at a desk",
    2000,
    1125,
    "/images/services/consult-doctor.webp",
  ),
  aboutTeam: entry(
    "A doctor in conversation with a patient in a clinic office",
    2000,
    1125,
    "/images/services/consult-clinic.webp",
  ),
  blogDefault: entry(
    "A clinician holding a tablet beside a colleague",
    1800,
    1200,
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
