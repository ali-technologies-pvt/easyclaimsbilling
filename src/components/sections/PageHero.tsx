import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import type { CSSProperties } from "react";
import type { ImageEntry } from "@/data/images";
import { site } from "@/data/site";

const delay = (value: string) => ({ "--delay": value }) as CSSProperties;

type PageHeroProps = {
  crumbs: Crumb[];
  title: string;
  intro: string;
  image?: ImageEntry;
  eyebrow?: string;
};

/** Hero for inner pages: breadcrumb, H1, intro, two CTAs and a photo. */
export function PageHero({ crumbs, title, intro, image, eyebrow }: PageHeroProps) {
  const hasPhoto = Boolean(image?.src);
  return (
    <section className="bg-background overflow-hidden pt-8 pb-20 md:pt-12 md:pb-24">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className={hasPhoto ? "lg:col-span-7" : "lg:col-span-9"}>
          <div className="rise-in">
            <Breadcrumbs items={crumbs} />
          </div>
          {eyebrow && (
            <div className="rise-in" style={delay("0.04s")}>
              <p className="text-small text-accent mt-8 font-semibold tracking-wide uppercase">
                {eyebrow}
              </p>
            </div>
          )}
          <div className="rise-in" style={delay("0.08s")}>
            <h1
              className={`text-h1 text-primary font-semibold text-balance ${eyebrow ? "mt-3" : "mt-8"}`}
            >
              {title}
            </h1>
          </div>
          <div className="rise-in" style={delay("0.16s")}>
            <p className="text-text-muted mt-5 max-w-[40rem] text-lg text-pretty md:text-xl">
              {intro}
            </p>
          </div>
          <div className="rise-in" style={delay("0.24s")}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={site.cta.primary.href} size="lg" arrow>
                {site.cta.primary.label}
              </Button>
              <Button href={site.cta.secondary.href} variant="secondary" size="lg">
                {site.cta.secondary.label}
              </Button>
            </div>
          </div>
        </div>
        {hasPhoto && image && (
          <div className="lg:col-span-5">
            <ImageSlot
              image={image}
              priority
              sizes="(min-width: 1024px) 480px, 92vw"
              className="rounded-panel aspect-[4/3] w-full"
            />
          </div>
        )}
      </Container>
    </section>
  );
}
