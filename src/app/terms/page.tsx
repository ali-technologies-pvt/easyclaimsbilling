import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { getLegalDoc } from "@/data/legal";

const doc = getLegalDoc("terms");

export const metadata: Metadata = {
  title: doc.title,
  description: doc.description,
  alternates: { canonical: "/terms" },
  openGraph: { title: doc.title, description: doc.description, url: "/terms", type: "website" },
};

export default function Page() {
  return <LegalPage doc={doc} />;
}
