"use client";

import dynamic from "next/dynamic";
import { useNearViewport } from "@/components/ui/useNearViewport";

const ContactForm = dynamic(() => import("./ContactForm").then((mod) => mod.ContactForm), {
  ssr: false,
});

/** Loads the form code only when the visitor scrolls near it, keeping the first page load light. */
export function LazyContactForm({ endpoint }: { endpoint?: string }) {
  const { ref, near } = useNearViewport<HTMLDivElement>();
  return (
    <div ref={ref} className="min-h-[34rem]">
      {near && <ContactForm endpoint={endpoint} />}
    </div>
  );
}
