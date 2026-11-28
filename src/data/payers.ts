/**
 * Insurance payer logos shown in the "Top Insurance Payers We Work With" slider.
 * These were cropped from a low-resolution screenshot. Before launch, replace each
 * file in /public/logos/payers with the official logo (SVG preferred) and confirm
 * the practice may display each payer's mark.
 */
export type LogoItem = { name: string; src: string; isPlaceholder: boolean };

export const payers: LogoItem[] = [
  { name: "Medicare", src: "/logos/payers/medicare.png", isPlaceholder: false },
  { name: "Independence", src: "/logos/payers/independence.png", isPlaceholder: false },
  { name: "AARP", src: "/logos/payers/aarp.png", isPlaceholder: false },
  { name: "NALC", src: "/logos/payers/nalc.png", isPlaceholder: false },
  { name: "HP2", src: "/logos/payers/hp2.png", isPlaceholder: false },
  { name: "Aetna", src: "/logos/payers/aetna.png", isPlaceholder: false },
  { name: "Allied", src: "/logos/payers/allied.png", isPlaceholder: false },
  { name: "Ambetter", src: "/logos/payers/ambetter.png", isPlaceholder: false },
  { name: "UnitedHealthcare", src: "/logos/payers/unitedhealthcare.png", isPlaceholder: false },
  {
    name: "Anthem Elevance Health",
    src: "/logos/payers/anthem-elevance-health.png",
    isPlaceholder: false,
  },
  { name: "Kaiser Permanente", src: "/logos/payers/kaiser-permanente.png", isPlaceholder: false },
  { name: "CareFirst", src: "/logos/payers/carefirst.png", isPlaceholder: false },
  {
    name: "BlueCross BlueShield",
    src: "/logos/payers/bluecross-blueshield.png",
    isPlaceholder: false,
  },
  { name: "HCSC", src: "/logos/payers/hcsc.png", isPlaceholder: false },
  { name: "Molina Healthcare", src: "/logos/payers/molina-healthcare.png", isPlaceholder: false },
  { name: "CareSource", src: "/logos/payers/caresource.png", isPlaceholder: false },
  { name: "Humana", src: "/logos/payers/humana.png", isPlaceholder: false },
  { name: "Centene", src: "/logos/payers/centene.png", isPlaceholder: false },
  { name: "CVS Health Aetna", src: "/logos/payers/cvs-health-aetna.png", isPlaceholder: false },
  { name: "Highmark", src: "/logos/payers/highmark.png", isPlaceholder: false },
  { name: "Cigna", src: "/logos/payers/cigna.png", isPlaceholder: false },
];
