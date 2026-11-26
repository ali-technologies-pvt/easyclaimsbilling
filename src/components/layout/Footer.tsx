import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HideOnPaths } from "./HideOnPaths";
import { Logo } from "./Logo";
import { LazyNewsletterForm } from "./LazyNewsletterForm";
import { footerSpecialties, legalLinks, quickLinks, site, socials } from "@/data/site";
import { services } from "@/data/services";

const footerLink =
  "inline-flex min-h-8 items-center text-[0.9375rem] text-text-muted transition-colors duration-200 hover:text-primary " +
  "relative after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current " +
  "after:transition-transform after:duration-300 after:ease-out-soft hover:after:scale-x-100";

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-small text-primary font-semibold tracking-wide uppercase">{title}</h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}

/** Closing call to action. Glass card on a solid brand background. */
function FooterCta() {
  return (
    <section aria-labelledby="footer-cta-title" className="on-dark bg-primary py-16 md:py-20">
      <Container>
        <div className="glass-dark rounded-panel p-8 md:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-xl">
            <h2 id="footer-cta-title" className="text-h2 text-background font-bold text-balance">
              Find out where your practice is losing revenue.
            </h2>
            <p className="text-background/85 mt-4 text-lg">
              A billing expert reviews your numbers and shows you what can improve. It costs nothing
              and there is no obligation.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0 lg:flex-col xl:flex-row">
            <Button href={site.cta.primary.href} variant="inverse" size="lg" arrow>
              {site.cta.primary.label}
            </Button>
            <Button
              href={site.cta.secondary.href}
              size="lg"
              className="border-background/40 text-background [&>span:first-child]:bg-background hover:text-primary bg-transparent"
            >
              {site.cta.secondary.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <HideOnPaths paths={["/", "/services"]} prefixes={["/services/"]}>
        <FooterCta />
      </HideOnPaths>

      <div className="bg-surface pt-16 md:pt-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <Logo variant="full" className="w-60" />
              <p className="text-text-muted mt-5 max-w-sm">{site.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social profiles">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group border-border bg-background text-small text-primary hover:border-primary hover:bg-primary hover:text-background inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 font-semibold transition-[transform,border-color,background-color,color] duration-200 active:scale-95"
                    >
                      {social.label}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <div className="rounded-panel border-border bg-background border p-6 md:p-8">
                <h2 className="text-h4 text-primary font-semibold">Billing tips, once a month</h2>
                <p className="text-text-muted mt-2 mb-5">
                  Short, practical advice on denials, collections and getting paid faster.
                </p>
                <LazyNewsletterForm />
              </div>
            </div>
          </div>

          <div className="border-border mt-16 grid gap-10 border-t pt-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-2">
              <FooterColumn title="Quick links">
                <ul>
                  {quickLinks.map((link) => (
                    <li key={link.href + link.label}>
                      <Link href={link.href} className={footerLink}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </FooterColumn>
            </div>

            <div className="lg:col-span-4">
              <FooterColumn title="Services">
                <ul className="sm:columns-2 sm:gap-6">
                  {services.map((service) => (
                    <li key={service.slug} className="break-inside-avoid">
                      <Link href={`/services/${service.slug}`} className={footerLink}>
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </FooterColumn>
            </div>

            <div className="lg:col-span-2">
              <FooterColumn title="Specialties">
                <ul>
                  {footerSpecialties.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={footerLink}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/specialties" className={`${footerLink} text-accent font-semibold`}>
                      View all specialties
                    </Link>
                  </li>
                </ul>
              </FooterColumn>
            </div>

            <div className="lg:col-span-4">
              <FooterColumn title="Contact us">
                <ul className="text-text-muted space-y-3 text-[0.9375rem]">
                  <li className="flex gap-3">
                    <Phone aria-hidden="true" className="text-secondary mt-1 size-4 shrink-0" />
                    <a href={site.phone.href} className="hover:text-primary transition-colors">
                      {site.phone.display}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Mail aria-hidden="true" className="text-secondary mt-1 size-4 shrink-0" />
                    <a
                      href={`mailto:${site.email.address}`}
                      className="hover:text-primary break-all transition-colors"
                    >
                      {site.email.address}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <MapPin aria-hidden="true" className="text-secondary mt-1 size-4 shrink-0" />
                    <address className="not-italic">
                      {site.address.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </li>
                  <li className="flex gap-3">
                    <Clock aria-hidden="true" className="text-secondary mt-1 size-4 shrink-0" />
                    <span>{site.hours.text}</span>
                  </li>
                </ul>
              </FooterColumn>
            </div>
          </div>
        </Container>

        <div className="border-border mt-14 border-t">
          <Container className="text-small text-text-muted flex flex-col gap-3 py-6 md:flex-row md:items-center md:justify-between">
            <p>
              &copy; {year} {site.name}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-x-6">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-primary inline-flex min-h-8 items-center transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      </div>
    </footer>
  );
}
