/**
 * Central image map. Every image on the site is looked up here so a photo can
 * be swapped by changing one path. `src: null` means no photo has been added
 * yet and the component shows a plain brand-colored block instead.
 */
export type ImageEntry = {
  src: string | null;
  alt: string;
  width: number;
  height: number;
};

export const images = {
  megaMenuFeatured: {
    src: null,
    alt: "A billing specialist reviewing practice reports with a provider",
    width: 800,
    height: 600,
  },
} satisfies Record<string, ImageEntry>;

export type ImageKey = keyof typeof images;
