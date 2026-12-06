import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { pageImage } from "@/data/page-images";
import { getLegalDoc } from "@/data/legal";

const doc = getLegalDoc("hipaa-notice");

export const metadata: Metadata = {
  title: doc.title,
  description: doc.description,
  alternates: { canonical: "/hipaa-notice" },
  openGraph: {
    title: doc.title,
    description: doc.description,
    url: "/hipaa-notice",
    type: "website",
  },
};

export default function Page() {
  return <LegalPage doc={doc} image={pageImage("/hipaa-notice")} />;
}
