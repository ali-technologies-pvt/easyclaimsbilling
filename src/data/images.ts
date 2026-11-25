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
    "A smiling provider in conversation with two colleagues",
    1000,
    1250,
    "/images/process/team-conversation.webp",
  ),
  homeCta: entry(
    "A provider smiling with a parent and child",
    1200,
    800,
    "/images/services/provider-with-family.webp",
  ),
  heroInset: entry(
    "A calculator and stethoscope on a clean desk",
    1000,
    714,
    "/images/services/calculator-detail.webp",
  ),
  svcMonitor: entry(
    "A clinic team member reviewing records on a computer monitor",
    1200,
    867,
    "/images/services/billing-monitor.webp",
  ),
  svcNotes: entry(
    "A provider writing notes at a desk",
    1200,
    738,
    "/images/services/notes-pen.webp",
  ),
  svcHands: entry(
    "A provider reassuring a patient with a hand on theirs",
    1200,
    816,
    "/images/services/patient-hands.webp",
  ),
  missionBand: entry(
    "A smiling provider reviewing documents with an older patient at home",
    2000,
    987,
    "/images/about/wide-home-visit.webp",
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
