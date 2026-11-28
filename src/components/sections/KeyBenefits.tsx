import { FadeImage } from "@/components/ui/FadeImage";
import { Section } from "@/components/ui/Section";
import { images } from "@/data/images";
import { keyBenefits } from "@/data/home";
import { tintAt } from "@/lib/utils";

/** Six benefits of outsourcing, on pastel cards with a photo banner above. */
export function KeyBenefits() {
  const photo = images.homeCta;
  return (
    <Section tone="background">
      <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12">
        <h2 className="text-primary text-[clamp(1.875rem,1.2rem+2.4vw,3.25rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-balance">
          What you gain when billing is off your desk
        </h2>
        <p className="text-text-muted text-lg text-pretty">
          Outsourcing is not about giving up control. It is about getting a steadier income and more
          hours back for your patients.
        </p>
      </div>

      {photo.src && (
        <div className="relative mt-8 aspect-[16/7] overflow-hidden rounded-3xl md:mt-12 md:rounded-[2.25rem]">
          <FadeImage
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover"
          />
        </div>
      )}

      <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {keyBenefits.map((item, i) => (
          <li key={item.title} className={`${tintAt(i).bg} rounded-3xl p-6 md:p-7`}>
            <span className="text-secondary text-4xl font-semibold tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-primary mt-3 text-xl font-semibold">{item.title}</h3>
            <p className="text-text-muted mt-2 text-[0.9375rem]">{item.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
