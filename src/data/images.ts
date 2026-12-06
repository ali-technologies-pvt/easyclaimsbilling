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

import { pageImages } from "./page-images";

export const images = {
  // Home hero: both photos are used only here.
  homeHero: entry(
    "A smiling doctor in a white coat with a stethoscope and arms crossed",
    552,
    618,
    "/images/hero/doctor-stethoscope.webp",
  ),
  heroBackdrop: pageImages["/#wide"],
  heroInset: pageImages["/"],
  // Rest of the home page
  homeFull: pageImages["/#care-team"],
  missionBand: pageImages["/services#wide"],
  aboutStory: pageImages["/#billing-partner"],
  // Menus and other pages
  megaMenuFeatured: pageImages["/specialties#wide"],
  servicesHero: pageImages["/services"],
  specialtiesHero: pageImages["/specialties"],
  aboutHero: pageImages["/about"],
  contactHero: pageImages["/contact"],
  faqsHero: pageImages["/faqs"],
  blogDefault: pageImages["/blog"],
  // Blog post covers
  homeResults: pageImages["/free-billing-analysis"],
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

/** Specialty photo for the specialty's own page. It is not used in card grids or sliders. */
export function specialtyImage(slug: string, name: string): ImageEntry {
  return pageImages[`/specialties/${slug}`] ?? entry(`${name} care team at work`, 800, 600);
}
