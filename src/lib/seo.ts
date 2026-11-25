import { site } from "@/data/site";

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

/** Safe JSON for a <script type="application/ld+json"> tag. */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
