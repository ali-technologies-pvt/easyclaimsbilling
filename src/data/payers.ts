/**
 * NEUTRAL PLACEHOLDER logos. They are generic labels, not real company marks.
 * Replace each entry (and the file in /public/logos/payers) with authorized
 * logo files once the owner supplies them.
 */
export type LogoItem = { name: string; src: string; isPlaceholder: boolean };

export const payers: LogoItem[] = Array.from({ length: 12 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return { name: `Insurance payer ${n}`, src: `/logos/payers/payer-${n}.svg`, isPlaceholder: true };
});
