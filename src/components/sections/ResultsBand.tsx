import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "@/components/ui/StatCounter";
import { resultStats } from "@/data/home";
import { images } from "@/data/images";

export function ResultsBand() {
  const hasPhoto = Boolean(images.homeResults.src);
  return (
    <Section tone="dark">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {hasPhoto && (
          <Reveal className="lg:col-span-5">
            <ImageSlot
              image={images.homeResults}
              parallax
              sizes="(min-width: 1024px) 480px, 92vw"
              className="rounded-panel border-background/10 aspect-[4/3] w-full lg:aspect-[4/5]"
            />
          </Reveal>
        )}
        <div className={hasPhoto ? "lg:col-span-7" : "lg:col-span-12"}>
          <Reveal>
            <SectionHeading
              inverted
              eyebrow="Results"
              title="Numbers that show up in your bank account"
              description="Faster payments and fewer rejections come from small, careful habits repeated on every claim."
            />
          </Reveal>
          <RevealGroup as="dl" className="mt-10 grid grid-cols-2 gap-4 lg:gap-5" stagger={0.1}>
            {resultStats.map((stat) => (
              <RevealItem key={stat.label} className="glass-dark rounded-card p-6 md:p-8">
                <dd className="text-h1 font-bold">
                  <StatCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </dd>
                <dt className="text-background/85 text-small mt-2">{stat.label}</dt>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </Section>
  );
}
