import type { Metadata } from "next";
import { CTABanner } from "@/components/sections/CTABanner";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { cn, tintAt } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutStory, mission, team, values } from "@/data/about";
import { images } from "@/data/images";

const title = "About Easyclaims Billing";
const description =
  "Meet the team behind Easyclaims Billing. We help US practices get paid faster with careful billing, clear reporting and people who answer the phone.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about", type: "website" },
};

/** Team profiles stay hidden until the client supplies real names. */
const showTeam = false;

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("");

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        title="A billing team that treats your claims like its own"
        intro="We help practices spend less time on paperwork and more time with patients. This is who we are and how we work."
        image={images.aboutHero}
      />

      <Section tone="background">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <ImageSlot
              image={images.aboutStory}
              sizes="(min-width: 1024px) 560px, 92vw"
              className="aspect-[4/3] w-full rounded-3xl"
              position="50% 18%"
            />
          </Reveal>
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeading
                title={aboutStory.heading}
                description="How we started, and what we promise every practice we work with."
              />
            </Reveal>
            <div className="mt-6 space-y-4">
              {aboutStory.paragraphs.map((p) => (
                <Reveal key={p}>
                  <p className="text-text-muted text-lg">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <div className="bg-background px-3 sm:px-5">
        <Section
          tone="dark"
          className="mx-auto max-w-[1760px] rounded-[1.75rem] sm:rounded-[2.25rem]"
        >
          <Container className="px-0 sm:px-0 lg:px-0">
            <Reveal>
              <SectionHeading inverted title={mission.heading} description={mission.text} />
            </Reveal>
          </Container>
        </Section>
      </div>

      <Section tone="background">
        <Reveal>
          <SectionHeading
            title="What we believe"
            description="Four habits that shape our daily work."
          />
        </Reveal>
        <RevealGroup
          as="ul"
          className="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
          stagger={0.07}
        >
          {values.map((v, index) => (
            <RevealItem
              as="li"
              key={v.title}
              className={cn("rounded-3xl p-5 sm:p-7", tintAt(index).bg)}
            >
              <span className="bg-background text-secondary grid size-12 place-items-center rounded-2xl">
                <v.icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="text-h4 text-primary mt-4 font-semibold">{v.title}</h3>
              <p className="text-text-muted mt-2">{v.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {showTeam && (
        <Section tone="sky">
          <Reveal>
            <SectionHeading
              title="The people you will work with"
              description="The specialists who look after your account."
            />
          </Reveal>
          <RevealGroup
            as="ul"
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            stagger={0.07}
          >
            {team.map((member) => (
              <RevealItem
                as="li"
                key={member.name}
                className="bg-background border-border rounded-3xl border p-5 sm:p-7"
              >
                <div className="flex items-center gap-4 sm:block">
                  <span
                    aria-hidden="true"
                    className="bg-primary text-background grid size-12 shrink-0 place-items-center rounded-full text-lg font-semibold sm:size-16 sm:text-xl"
                  >
                    {initials(member.name)}
                  </span>
                  <div className="sm:mt-5">
                    <h3 className="text-h4 text-primary font-semibold">{member.name}</h3>
                    <p className="text-accent text-small font-semibold">{member.role}</p>
                  </div>
                </div>
                <p className="text-text-muted mt-3">{member.bio}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Section>
      )}

      <ProcessSteps />
      <CTABanner />
    </>
  );
}
