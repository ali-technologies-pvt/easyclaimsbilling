import type { CSSProperties } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { FullBleedPhoto } from "@/components/ui/FullBleedPhoto";
import type { ImageEntry } from "@/data/images";
import { site } from "@/data/site";

const delay = (value: string) => ({ "--delay": value }) as CSSProperties;

type PageHeroProps = {
  crumbs: Crumb[];
  title: string;
  intro: string;
  image?: ImageEntry;
  eyebrow?: string;
  /** Show the two call-to-action buttons. Turn off on pages that already hold a form. */
  actions?: boolean;
};

/** Hero for inner pages. Same rounded navy panel as the home page. */
export function PageHero({ crumbs, title, intro, image, eyebrow, actions = true }: PageHeroProps) {
  const hasPhoto = Boolean(image?.src);
  return (
    <section className="px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="on-dark bg-primary text-background mx-auto max-w-[1760px] overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem]">
        <div className="grid lg:grid-cols-12">
          <div
            className={`px-6 py-12 sm:px-10 lg:px-14 lg:py-20 ${hasPhoto ? "lg:col-span-7" : "lg:col-span-9"}`}
          >
            <div className="rise-in">
              <Breadcrumbs items={crumbs} inverted />
            </div>
            {eyebrow && (
              <div className="rise-in" style={delay("0.04s")}>
                <p className="text-small text-highlight mt-8 font-semibold">{eyebrow}</p>
              </div>
            )}
            <div className="rise-in" style={delay("0.08s")}>
              <h1 className={`text-h1 font-semibold text-balance ${eyebrow ? "mt-3" : "mt-8"}`}>
                {title}
              </h1>
            </div>
            <div className="rise-in" style={delay("0.16s")}>
              <p className="text-background/90 mt-5 max-w-[40rem] text-lg text-pretty md:text-xl">
                {intro}
              </p>
            </div>
            {actions && (
              <div className="rise-in" style={delay("0.24s")}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button href={site.cta.primary.href} variant="highlight" size="lg" arrow>
                    {site.cta.primary.label}
                  </Button>
                  <Button
                    href={site.cta.secondary.href}
                    variant="ghost"
                    size="lg"
                    className="text-background hover:text-background/80 px-4"
                  >
                    {site.cta.secondary.label}
                  </Button>
                </div>
              </div>
            )}
          </div>
          {hasPhoto && image && (
            <div className="relative min-h-[18rem] lg:col-span-5 lg:min-h-[26rem]">
              <FullBleedPhoto image={image} priority sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
