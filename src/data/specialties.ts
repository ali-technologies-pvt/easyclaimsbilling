/**
 * All 55 specialties. Each description is written for that specialty's own
 * billing needs. Thumbnails come from `images.ts` (key = `specialty-<slug>`),
 * so photos can be swapped without touching this file.
 */
export type Specialty = {
  slug: string;
  name: string;
  description: string;
};

const entries: Array<[string, string]> = [
  [
    "Acupuncture",
    "Visit limits, plan-specific coverage and cash-pay lines handled so each treatment series is billed cleanly.",
  ],
  [
    "Allergy & Immunology",
    "Testing, immunotherapy and injection codes billed correctly, with the notes payers ask for.",
  ],
  [
    "Ambulance",
    "Medical necessity, mileage and level of service coded for emergency and non-emergency transport.",
  ],
  [
    "Ambulatory",
    "Facility and professional claims for surgery centers, with bundling and implant rules covered.",
  ],
  [
    "Anesthesia",
    "Time units, modifiers and medical direction rules applied so every case is paid as billed.",
  ],
  [
    "Behavioral Health",
    "Session codes, authorizations and telehealth rules managed for therapy and counseling practices.",
  ],
  [
    "Cardiology",
    "Imaging, stress tests and procedures coded to match your documentation and payer policy.",
  ],
  [
    "Cardiovascular",
    "Complex procedure and device claims reviewed before submission to cut costly rework.",
  ],
  [
    "Chiropractic",
    "Treatment plans, visit caps and documentation requirements built into every claim.",
  ],
  [
    "Dentistry",
    "Dental and medical-dental claims, treatment plans and predeterminations kept organized.",
  ],
  [
    "Dermatology",
    "Cosmetic and medical visits kept separate, with biopsy and procedure codes billed accurately.",
  ],
  [
    "Emergency Medicine",
    "Level-of-care coding for high-volume claims, including out-of-network balance issues.",
  ],
  [
    "Endocrinology",
    "Chronic care visits, diabetes supplies and lab orders billed with the right support.",
  ],
  [
    "Family Medicine",
    "Wellness visits, chronic care and preventive services coded for patients of every age.",
  ],
  [
    "Gastroenterology",
    "Screening versus diagnostic colonoscopy rules and endoscopy bundles billed correctly.",
  ],
  [
    "General Surgery",
    "Global periods, modifiers and assistant surgeon claims handled to protect your payments.",
  ],
  [
    "Geriatrics",
    "Medicare rules, care planning and longer visits coded so senior care is paid fairly.",
  ],
  [
    "Gynecology",
    "Well-woman visits and procedures billed with the right modifiers and preventive rules.",
  ],
  ["Hematology", "Infusion, lab and chronic condition claims tracked from order to payment."],
  ["Home Health", "Episode-based billing, authorizations and visit documentation kept in step."],
  [
    "Hospitalists",
    "Admissions, daily rounds and discharges captured so no encounter goes unbilled.",
  ],
  [
    "Infectious Disease",
    "Consults, long-term therapy and lab claims billed with the support payers expect.",
  ],
  ["Internal Medicine", "Complex patients and multiple conditions coded precisely at every visit."],
  [
    "Laboratory",
    "High-volume test claims, panels and payer-specific rules managed to limit denials.",
  ],
  [
    "Mental Health",
    "Time-based psychotherapy codes, prior approvals and session limits tracked for you.",
  ],
  ["Neonatology", "Critical care days, newborn coverage and hospital claims coded with care."],
  [
    "Nephrology",
    "Dialysis, monthly payment models and chronic kidney care claims billed accurately.",
  ],
  ["Neurology", "Testing, EEG and nerve study claims paired with the records needed for approval."],
  [
    "Nursing Home",
    "Facility visits, care plan oversight and place-of-service coding handled correctly.",
  ],
  ["Oncology", "Drug billing, infusion units and authorizations managed for high-cost treatment."],
  [
    "Ophthalmology",
    "Medical eye care and routine vision kept apart, with surgery and imaging coded precisely.",
  ],
  ["Optometry", "Vision plans and medical insurance billed side by side without crossed claims."],
  [
    "Orthopedic",
    "Surgery, injections, casting and equipment claims billed with correct modifiers.",
  ],
  ["Osteopathy", "Manipulation codes and visit notes matched to each payer's policy."],
  ["Otolaryngology", "Ear, nose and throat procedures and in-office testing coded to payer rules."],
  [
    "Pain Management",
    "Injections, nerve blocks and authorizations tracked to prevent repeat denials.",
  ],
  ["Pathology", "Specimen, technical and professional components billed to the right party."],
  [
    "Pediatrics",
    "Well-child visits, vaccines and age-based coding handled, including shared coverage.",
  ],
  ["Physical Medicine", "Therapy units, timed codes and visit limits managed for rehab practices."],
  [
    "Plastic Surgery",
    "Reconstructive claims kept apart from cosmetic self-pay, with proof of medical need.",
  ],
  [
    "Podiatry",
    "Routine foot care rules, procedures and diabetic care billed with the right support.",
  ],
  ["Prostheses", "Orders, fittings and replacements documented for medical necessity."],
  ["Psychiatry", "Medication management, therapy add-ons and telehealth visits coded properly."],
  [
    "Pulmonology",
    "Breathing tests, sleep studies and chronic lung care billed with complete records.",
  ],
  [
    "Radiology",
    "Professional and technical components, plus prior approvals for advanced imaging.",
  ],
  ["Rheumatology", "Infusion therapies and chronic care visits billed with proper authorizations."],
  ["Sleep Medicine", "Home and lab sleep study claims paired with the approvals payers require."],
  [
    "Telemedicine",
    "Place of service, modifiers and state rules applied so virtual visits get paid.",
  ],
  [
    "Thoracic Surgery",
    "Major procedures, global periods and co-surgeon rules managed with precision.",
  ],
  ["Toxicology", "Drug test panels and medical necessity notes billed within payer limits."],
  [
    "Traumatology",
    "Injury claims, liability coordination and multi-provider billing kept organized.",
  ],
  ["Urgent Care", "Walk-in volume and mixed visit types handled fast, without a claims backlog."],
  ["Urology", "Office procedures, stone care and cancer treatment claims coded accurately."],
  ["Vein Center", "Medical necessity for vein procedures documented before the claim goes out."],
  [
    "Wound Care",
    "Visit frequency, supplies and procedure coding tied to your wound documentation.",
  ],
];

const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Most requested specialties lead every list and slider. */
const featured = ["Family Medicine", "Internal Medicine", "Oncology", "Psychiatry"];
const rank = (name: string) => {
  const index = featured.indexOf(name);
  return index === -1 ? featured.length : index;
};

export const specialties: Specialty[] = entries
  .map(([name, description]) => ({
    slug: slugify(name),
    name,
    description,
  }))
  .sort((a, b) => rank(a.name) - rank(b.name));
