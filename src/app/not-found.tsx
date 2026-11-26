import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you are looking for does not exist. Use the links on this page to get back on track.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="bg-background py-24 md:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-accent text-h2 font-semibold tabular-nums">404</p>
          <h1 className="text-h1 text-primary mt-2 font-semibold text-balance">
            This page took a wrong turn
          </h1>
          <p className="text-text-muted mt-5 text-xl text-pretty">
            The page may have moved or the address may be mistyped. Here are some places to start.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/" size="lg" arrow>
              Back to home
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Contact us
            </Button>
          </div>
          <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="text-secondary inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
