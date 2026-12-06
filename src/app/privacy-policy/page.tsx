import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { pageImage } from "@/data/page-images";
import { getLegalDoc } from "@/data/legal";

const doc = getLegalDoc("privacy-policy");

export const metadata: Metadata = {
  title: doc.title,
  description: doc.description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: doc.title,
    description: doc.description,
    url: "/privacy-policy",
    type: "website",
  },
};

export default function Page() {
  return <LegalPage doc={doc} image={pageImage("/privacy-policy")} />;
}
