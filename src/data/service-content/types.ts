import type { Faq } from "@/data/faqs";
import type { ImageKey } from "@/data/images";
import type { Stat } from "@/data/home";

export type ServiceFeature = { title: string; text: string };
export type ServiceStep = { title: string; text: string };

/** Full page content for one service. The page template only reads this shape. */
export type ServiceContent = {
  slug: string;
  /** 50 to 60 characters. */
  seoTitle: string;
  /** 140 to 160 characters. */
  seoDescription: string;
  heroIntro: string;
  heroImage: ImageKey;
  overviewImage: ImageKey;
  overviewHeading: string;
  /** Plain-language paragraphs. */
  overview: string[];
  features: ServiceFeature[];
  steps: ServiceStep[];
  /** Sample numbers, replace with real results before launch. */
  stats: Stat[];
  whoFor: ServiceFeature[];
  faqs: Faq[];
  /** Slugs of related services, shown as cards at the bottom. */
  related: string[];
};
