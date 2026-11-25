import type { LogoItem } from "./payers";

/**
 * NEUTRAL PLACEHOLDER logos. They are generic labels, not real company marks.
 * Replace each entry (and the file in /public/logos/ehrs) with authorized
 * logo files once the owner supplies them.
 */
export const ehrs: LogoItem[] = Array.from({ length: 12 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return { name: `EHR system ${n}`, src: `/logos/ehrs/ehr-${n}.svg`, isPlaceholder: true };
});
