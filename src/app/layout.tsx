import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/data/site";

// Figtree, self-hosted. One variable file covers weights 300 to 900.
const figtree = localFont({
  src: "./fonts/figtree-latin-wght-normal.woff2",
  variable: "--font-figtree",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: Medical Billing That Gets You Paid Faster`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}: Medical Billing That Gets You Paid Faster`,
    description: site.description,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/logo.png`,
  description: site.description,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={figtree.variable}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="bg-primary text-background fixed top-3 left-3 z-[100] -translate-y-20 rounded-full px-5 py-3 font-semibold transition-transform focus-visible:translate-y-0"
        >
          Skip to main content
        </a>
        <SiteShell
          header={
            <>
              <TopBar />
              <Header />
            </>
          }
          footer={<Footer />}
        >
          {children}
        </SiteShell>
        <JsonLd data={organizationJsonLd} />
      </body>
    </html>
  );
}
