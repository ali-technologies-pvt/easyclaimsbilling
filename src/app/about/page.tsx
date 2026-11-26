import type { Metadata } from "next";
import { CTABanner } from "@/components/sections/CTABanner";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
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
        image={images.aboutTeam}
      />

      <Section tone="surface">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <ImageSlot
              image={images.homeWhy}
              sizes="(min-width: 1024px) 560px, 92vw"
              className="rounded-panel aspect-[4/3] w-full"
              position="75% 40%"
            />
          </Reveal>
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeading title={aboutStory.heading} />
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

      <Section tone="dark">
        <Container className="px-0 sm:px-0 lg:px-0">
          <Reveal>
            <SectionHeading inverted title={mission.heading} description={mission.text} />
          </Reveal>
        </Container>
      </Section>

      <Section tone="background">
        <Reveal>
          <SectionHeading
            title="What we believe"
            description="Four habits that shape our daily work."
          />
        </Reveal>
        <RevealGroup
          as="ul"
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.07}
        >
          {values.map((v) => (
            <RevealItem as="li" key={v.title} className="border-border rounded-card border p-6">
              <v.icon aria-hidden="true" className="text-secondary size-7" />
              <h3 className="text-h4 text-primary mt-4 font-semibold">{v.title}</h3>
              <p className="text-text-muted mt-2">{v.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section tone="surface">
        <Reveal>
          <SectionHeading
            title="The people you will work with"
            description="Sample profiles. We will replace them with our real team before launch."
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
              className="bg-background border-border rounded-card border p-6"
            >
              <span
                aria-hidden="true"
                className="bg-primary text-background grid size-16 place-items-center rounded-full text-xl font-semibold"
              >
                {initials(member.name)}
              </span>
              <h3 className="text-h4 text-primary mt-5 font-semibold">{member.name}</h3>
              <p className="text-accent text-small font-semibold">{member.role}</p>
              <p className="text-text-muted mt-3">{member.bio}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <ProcessSteps />
      <CTABanner />
    </>
  );
}
