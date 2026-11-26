import type { Metadata } from "next";
import { BlogCard } from "@/components/cards/BlogCard";
import { BlogCategoryNav } from "@/components/sections/blog/BlogCategoryNav";
import { CTABanner } from "@/components/sections/CTABanner";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { blogPosts } from "@/data/blog";
import { images } from "@/data/images";

const title = "Medical Billing Tips and Guides";
const description =
  "Plain-language articles on denials, credentialing, A/R and eligibility from the Easyclaims Billing team, written for practice owners and managers.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: "/blog", type: "website" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Blog" }]}
        title="Practical billing advice, in plain words"
        intro="Short guides for practice owners and managers on getting claims paid, keeping providers enrolled and understanding your numbers."
        image={images.blogDefault}
      />
      <Section tone="surface">
        <Reveal>
          <BlogCategoryNav />
        </Reveal>
        <h2 className="sr-only">Latest articles</h2>
        <RevealGroup
          as="ul"
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          stagger={0.07}
        >
          {blogPosts.map((post) => (
            <RevealItem as="li" key={post.slug}>
              <BlogCard post={post} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
      <CTABanner />
    </>
  );
}
