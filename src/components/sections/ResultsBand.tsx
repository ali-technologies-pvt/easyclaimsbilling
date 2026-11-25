import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "@/components/ui/StatCounter";
import { Container } from "@/components/ui/Container";
import { resultStats } from "@/data/home";
import { images } from "@/data/images";

export function ResultsBand() {
  const hasPhoto = Boolean(images.homeResults.src);
  return (
    <section className="on-dark bg-primary text-background relative isolate overflow-hidden py-20 md:py-28">
      {hasPhoto && (
        <>
          <ImageSlot
            image={images.homeResults}
            parallax
            sizes="100vw"
            className="absolute inset-0 -z-20 rounded-none border-0"
          />
          {/* Solid overlay keeps text readable. No gradient. */}
          <div aria-hidden="true" className="bg-primary/85 absolute inset-0 -z-10" />
        </>
      )}
      <Container>
        <Reveal>
          <SectionHeading
            inverted
            align="center"
            eyebrow="Results"
            title="Numbers that show up in your bank account"
            description="Faster payments and fewer rejections come from small, careful habits repeated on every claim."
          />
        </Reveal>
        <RevealGroup
          as="dl"
          className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6"
          stagger={0.1}
        >
          {resultStats.map((stat) => (
            <RevealItem key={stat.label} className="glass-dark rounded-card p-6 text-center md:p-8">
              <dd className="text-h1 font-bold">
                <StatCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </dd>
              <dt className="text-background/85 text-small mt-2">{stat.label}</dt>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
