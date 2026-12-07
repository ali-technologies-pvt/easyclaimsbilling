import type { LogoItem } from "./payers";

/**
 * EHR, EMR and practice management systems shown in the compatibility slider.
 * Logo files are in /public/logos/ehrs (116 px square). Confirm the practice may
 * display each mark, and swap in higher-resolution files when available.
 */
export const ehrs: LogoItem[] = [
  { name: "Practice EHR", src: "/logos/ehrs/practice-ehr.webp", isPlaceholder: false },
  { name: "Practice Fusion", src: "/logos/ehrs/practice-fusion.webp", isPlaceholder: false },
  { name: "Tebra", src: "/logos/ehrs/tebra.webp", isPlaceholder: false },
  { name: "TherapyNotes", src: "/logos/ehrs/therapy-notes.webp", isPlaceholder: false },
  { name: "AdvancedMD", src: "/logos/ehrs/advanced-md.webp", isPlaceholder: false },
  { name: "athenahealth", src: "/logos/ehrs/athena-health.webp", isPlaceholder: false },
  { name: "Kareo", src: "/logos/ehrs/kareo.webp", isPlaceholder: false },
  { name: "eClinicalWorks", src: "/logos/ehrs/ecw.webp", isPlaceholder: false },
  { name: "Epic", src: "/logos/ehrs/epic.webp", isPlaceholder: false },
  { name: "DrChrono", src: "/logos/ehrs/dr.webp", isPlaceholder: false },
  { name: "CareCloud", src: "/logos/ehrs/care-cloud.webp", isPlaceholder: false },
  { name: "CollaborateMD", src: "/logos/ehrs/cm.webp", isPlaceholder: false },
  { name: "Elation", src: "/logos/ehrs/elation.webp", isPlaceholder: false },
  { name: "Charm EHR", src: "/logos/ehrs/charm-ehr.webp", isPlaceholder: false },
  { name: "Unlimited Systems", src: "/logos/ehrs/unlimited-systems.webp", isPlaceholder: false },
  { name: "CureMD", src: "/logos/ehrs/curemd.webp", isPlaceholder: false },
];
