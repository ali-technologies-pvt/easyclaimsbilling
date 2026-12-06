import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FadeImage } from "@/components/ui/FadeImage";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { fullService } from "@/data/home";
import { images } from "@/data/images";
import { site } from "@/data/site";

/** Text with a six-item list on one side and a rounded photo on the other. */
export function FullService() {
  const photo = images.homeFull;
  return (
    <Section tone="mint">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <h2 className="text-primary text-[clamp(1.875rem,1.2rem+2.4vw,3.25rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-balance">
            {fullService.heading}
          </h2>
          {fullService.text.map((t) => (
            <p key={t} className="text-text-muted mt-4 text-lg text-pretty">
              {t}
            </p>
          ))}
          <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {fullService.items.map((item) => (
              <li key={item} className="text-primary flex items-start gap-2.5 font-medium">
                <span className="bg-accent text-background mt-0.5 grid size-5 shrink-0 place-items-center rounded-full">
                  <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <Button href={site.cta.primary.href} size="lg" arrow className="mt-8 w-full sm:w-auto">
            {site.cta.primary.label}
          </Button>
        </Reveal>
        {photo.src && (
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-[0_5rem_0_5rem] sm:rounded-[0_7rem_0_7rem]">
              <FadeImage
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
