"use client";

import dynamic from "next/dynamic";
import { useNearViewport } from "@/components/ui/useNearViewport";

const NewsletterForm = dynamic(() => import("./NewsletterForm").then((mod) => mod.NewsletterForm), {
  ssr: false,
});

/** Loads the newsletter form only when the footer comes into view. */
export function LazyNewsletterForm() {
  const { ref, near } = useNearViewport<HTMLDivElement>();
  return (
    <div ref={ref} className="min-h-28">
      {near && <NewsletterForm />}
    </div>
  );
}
