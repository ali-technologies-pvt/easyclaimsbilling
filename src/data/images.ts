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
  // Home hero: both photos are used only here.
  homeHero: entry(
    "A smiling doctor in a white coat with a stethoscope and arms crossed",
    552,
    618,
    "/images/hero/doctor-stethoscope.webp",
  ),
  heroBackdrop: entry(
    "A nurse and a colleague reviewing patient billing on a computer in a bright clinic",
    1600,
    1067,
    "/images/process/billing-workstation.webp",
  ),
  heroInset: entry(
    "A doctor talking with an older patient across a table",
    1067,
    1600,
    "/images/hero/home-hero.webp",
  ),
  // Rest of the home page
  homeFull: entry(
    "A smiling doctor in a white coat talking with two patients",
    1600,
    1067,
    "/images/cta/smiling-provider.webp",
  ),
  missionBand: entry(
    "A doctor with a laptop talking with a patient at his desk",
    2400,
    1200,
    "/images/about/consult-wide.webp",
  ),
  aboutStory: entry(
    "A smiling doctor in a white coat with a stethoscope",
    1000,
    1250,
    "/images/process/team-conversation.webp",
  ),
  // Menus and other pages
  megaMenuFeatured: entry(
    "A doctor with a mother and her daughter in a bright clinic",
    1200,
    800,
    "/images/services/provider-with-family.webp",
  ),
  servicesHero: entry(
    "A doctor in a white coat speaking with a patient at a desk",
    2000,
    1125,
    "/images/services/consult-doctor.webp",
  ),
  specialtiesHero: entry(
    "A doctor in a white coat writing notes at a bright desk",
    1400,
    1400,
    "/images/about/provider-notes.webp",
  ),
  aboutHero: entry(
    "A doctor in conversation with a patient in a clinic office",
    2000,
    1125,
    "/images/services/consult-clinic.webp",
  ),
  contactHero: entry(
    "A nurse and an older patient smiling while they review a tablet together",
    2000,
    987,
    "/images/about/wide-home-visit.webp",
  ),
  faqsHero: entry(
    "Two clinicians reviewing information together on a tablet",
    1800,
    1277,
    "/images/about/team-tablet.webp",
  ),
  blogDefault: entry(
    "A calculator and stethoscope on a clean white desk",
    1400,
    934,
    "/images/blog/calculator-stethoscope.webp",
  ),
  // Blog post covers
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
  homeResults: entry(
    "A doctor in a white coat speaking with a patient at a desk",
    2000,
    1125,
    "/images/services/consult-doctor.webp",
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
