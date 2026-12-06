import type { ImageEntry } from "./images";
import { services } from "./services";

/** Photo for each service. Files live in /public/images (see credits.md). */
export const serviceImages: Record<string, string> = {
  "revenue-cycle-management": "/images/services/consult-clinic.webp",
  "medical-billing-and-coding": "/images/services/paperwork-hands.webp",
  "no-cost-billing-analysis": "/images/services/calculator-detail.webp",
  "provider-credentialing": "/images/about/provider-with-patient.webp",
  "digital-marketing": "/images/services/tablet-closeup.webp",
  "prior-authorization": "/images/services/notes-pen.webp",
  "eligibility-verification": "/images/services/patient-hands.webp",
  "ar-management": "/images/services/billing-monitor.webp",
  "healthcare-bi": "/images/team/clinician-home-visit.webp",
  "dental-billing": "/images/services/dental-visit.webp",
  "oon-reimbursement-solutions": "/images/services/provider-with-family.webp",
  "mips-reporting-services": "/images/services/consult-doctor.webp",
};

const asEntry = (src: string, alt: string): ImageEntry => ({ src, alt, width: 1600, height: 1067 });

/** The service's own photo, used at the top of its page. */
export function serviceHeroImage(slug: string, title: string): ImageEntry {
  return asEntry(serviceImages[slug], `${title} support for a medical practice`);
}

/**
 * A different service's photo for the overview section, so one page never shows
 * the same picture twice.
 */
export function serviceOverviewImage(slug: string, title: string): ImageEntry {
  const index = services.findIndex((s) => s.slug === slug);
  const other = services[(index + 6) % services.length];
  return asEntry(serviceImages[other.slug], `A healthcare team at work, related to ${title}`);
}
