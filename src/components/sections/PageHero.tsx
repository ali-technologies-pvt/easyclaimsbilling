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
            className={`px-6 pt-10 sm:px-10 sm:pt-12 lg:px-14 lg:py-20 ${hasPhoto ? "pb-8 lg:col-span-7" : "pb-10 sm:pb-12 lg:col-span-9"}`}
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
                <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                  <Button
                    href={site.cta.primary.href}
                    variant="highlight"
                    size="lg"
                    arrow
                    className="w-full sm:w-auto"
                  >
                    {site.cta.primary.label}
                  </Button>
                  <Button
                    href={site.cta.secondary.href}
                    variant="outlineLight"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    {site.cta.secondary.label}
                  </Button>
                </div>
              </div>
            )}
          </div>
          {hasPhoto && image && (
            <div className="relative mx-4 mb-4 min-h-[16rem] overflow-hidden rounded-3xl sm:mx-6 sm:mb-6 sm:min-h-[20rem] lg:col-span-5 lg:m-0 lg:min-h-[26rem] lg:rounded-none">
              <FullBleedPhoto image={image} priority sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
