import { FullBleedPhoto } from "@/components/ui/FullBleedPhoto";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { Container } from "@/components/ui/Container";
import { resultStats } from "@/data/home";
import { images } from "@/data/images";
import { specialties } from "@/data/specialties";
import { cn } from "@/lib/utils";

const chips = specialties.slice(0, 12).map((s) => s.name);

const tileBase = "relative flex min-h-80 flex-col justify-between overflow-hidden rounded-3xl p-6";

/** Four colorful number tiles right under the opening statement. */
export function ResultsBand() {
  const [practices, covered, servicesCount, accepted] = resultStats;
  const number = "text-[clamp(2.75rem,2rem+2.5vw,4rem)] leading-none font-semibold tracking-tight";

  return (
    <section className="bg-background pt-6 pb-20 md:pb-28">
      <Container>
        <RevealGroup as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          <RevealItem as="li" className={cn(tileBase, "bg-surface text-primary")}>
            <div className="order-first">
              <span className="mb-6 flex flex-wrap gap-2" aria-hidden="true">
                {chips.slice(0, 4).map((chip) => (
                  <span
                    key={chip}
                    className="bg-background text-text shadow-soft rounded-full px-3 py-1.5 text-sm font-medium"
                  >
                    {chip}
                  </span>
                ))}
              </span>
            </div>
            <div>
              <p className={number}>
                <StatCounter value={covered.value} suffix={covered.suffix} />
              </p>
              <p className="text-text-muted mt-2 text-lg">{covered.label}</p>
            </div>
          </RevealItem>

          <RevealItem as="li" className={cn(tileBase, "bg-highlight text-primary")}>
            <p className="text-lg font-medium">{accepted.label}</p>
            <p className={number}>
              <StatCounter value={accepted.value} suffix={accepted.suffix} />
            </p>
          </RevealItem>

          <RevealItem as="li" className={cn(tileBase, "on-dark text-background")}>
            <FullBleedPhoto
              image={images.homeResults}
              position="40% 50%"
              sizes="(min-width: 1024px) 25vw, 50vw"
            />
            <div aria-hidden="true" className="bg-primary/55 absolute inset-0" />
            <div className="relative mt-auto">
              <p className={number}>
                <StatCounter value={practices.value} suffix={practices.suffix} />
              </p>
              <p className="mt-2 text-lg">{practices.label}</p>
            </div>
          </RevealItem>

          <RevealItem as="li" className={cn(tileBase, "bg-sky text-primary")}>
            <p className="text-lg font-medium">{servicesCount.label}</p>
            <p className={number}>
              <StatCounter value={servicesCount.value} suffix={servicesCount.suffix} />
            </p>
          </RevealItem>
        </RevealGroup>
      </Container>
    </section>
  );
}
