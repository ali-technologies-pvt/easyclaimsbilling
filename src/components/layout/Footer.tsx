import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HideOnPaths } from "./HideOnPaths";
import { Logo } from "./Logo";
import { LazyNewsletterForm } from "./LazyNewsletterForm";
import { footerSpecialties, legalLinks, quickLinks, site, visibleSocials } from "@/data/site";
import { services } from "@/data/services";

const footerLink =
  "inline-flex min-h-8 items-center text-[0.9375rem] text-background/80 transition-colors duration-200 hover:text-background " +
  "relative after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current " +
  "after:transition-transform after:duration-300 after:ease-out-soft hover:after:scale-x-100";

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-background text-lg font-semibold">{title}</h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}

/** Closing call to action, shown at the top of the footer panel. */
function FooterCta() {
  return (
    <section
      aria-labelledby="footer-cta-title"
      className="border-background/15 border-b p-8 md:p-14 lg:flex lg:items-center lg:justify-between lg:gap-12"
    >
      <div className="max-w-2xl">
        <h2
          id="footer-cta-title"
          className="text-[clamp(2rem,1.2rem+2.8vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-balance"
        >
          Find out where your practice is <span className="text-highlight">losing revenue.</span>
        </h2>
        <p className="text-background/85 mt-4 text-lg">
          A billing expert reviews your numbers and shows you what can improve. It costs nothing and
          there is no obligation.
        </p>
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0 lg:flex-col xl:flex-row">
        <Button href={site.cta.primary.href} variant="highlight" size="lg" arrow>
          {site.cta.primary.label}
        </Button>
        <Button href={site.cta.secondary.href} variant="outlineLight" size="lg">
          {site.cta.secondary.label}
        </Button>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-background px-3 pt-16 pb-3 sm:px-5 sm:pb-5 md:pt-24">
      <div className="on-dark bg-primary text-background mx-auto max-w-[1760px] overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem]">
        <HideOnPaths paths={["/", "/services"]} prefixes={["/services/"]}>
          <FooterCta />
        </HideOnPaths>

        <Container className="pt-14 md:pt-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <span className="bg-background inline-block rounded-2xl p-4">
                <Logo variant="full" className="w-52" />
              </span>
              <p className="text-background/80 mt-5 max-w-sm">{site.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2 empty:hidden" aria-label="Social profiles">
                {visibleSocials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group border-background/25 text-small text-background hover:border-highlight hover:bg-highlight hover:text-primary inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 font-semibold transition-[transform,border-color,background-color,color] duration-200 active:scale-95"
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
              <div className="bg-background text-text rounded-3xl p-6 md:p-8">
                <h2 className="text-h4 text-primary font-semibold">Billing tips, once a month</h2>
                <p className="text-text-muted mt-2 mb-5">
                  Short, practical advice on denials, collections and getting paid faster.
                </p>
                <LazyNewsletterForm />
              </div>
            </div>
          </div>

          <div className="border-background/15 mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t pt-10 sm:mt-14 sm:gap-x-10 sm:pt-12 lg:grid-cols-12 lg:gap-8">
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

            <div className="col-span-2 sm:col-span-1 lg:col-span-4">
              <FooterColumn title="Services">
                <ul className="columns-2 gap-6">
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
                    <Link
                      href="/specialties"
                      className={`${footerLink} text-highlight hover:text-highlight font-semibold`}
                    >
                      View all specialties
                    </Link>
                  </li>
                </ul>
              </FooterColumn>
            </div>

            <div className="col-span-2 sm:col-span-1 lg:col-span-4">
              <FooterColumn title="Contact us">
                <ul className="text-background/80 space-y-3 text-[0.9375rem]">
                  <li className="flex gap-3">
                    <Phone aria-hidden="true" className="text-highlight mt-1 size-4 shrink-0" />
                    <a href={site.phone.href} className="hover:text-background transition-colors">
                      {site.phone.display}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Mail aria-hidden="true" className="text-highlight mt-1 size-4 shrink-0" />
                    <a
                      href={`mailto:${site.email.address}`}
                      className="hover:text-background break-all transition-colors"
                    >
                      {site.email.address}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <MapPin aria-hidden="true" className="text-highlight mt-1 size-4 shrink-0" />
                    <address className="not-italic">
                      {site.address.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </li>
                  <li className="flex gap-3">
                    <Clock aria-hidden="true" className="text-highlight mt-1 size-4 shrink-0" />
                    <span>{site.hours.text}</span>
                  </li>
                </ul>
              </FooterColumn>
            </div>
          </div>
        </Container>

        <div className="border-background/15 mt-14 border-t">
          <Container className="text-small text-background/75 flex flex-col gap-3 py-6 md:flex-row md:items-center md:justify-between">
            <p>
              &copy; {year} {site.name}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-x-6">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-background inline-flex min-h-8 items-center transition-colors"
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
