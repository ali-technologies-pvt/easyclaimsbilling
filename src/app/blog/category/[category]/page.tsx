import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/cards/BlogCard";
import { BlogCategoryNav } from "@/components/sections/blog/BlogCategoryNav";
import { CTABanner } from "@/components/sections/CTABanner";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { blogCategories, blogPosts } from "@/data/blog";
import { pageImage } from "@/data/page-images";
import { slugify } from "@/lib/utils";

type Params = { category: string };
export const dynamicParams = false;

export const generateStaticParams = (): Params[] =>
  blogCategories.map((c) => ({ category: slugify(c) }));

const findCategory = (slug: string) => blogCategories.find((c) => slugify(c) === slug);

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category } = await params;
  const name = findCategory(category);
  if (!name) return {};
  const title = `${name} articles for medical practices`;
  const description = `Guides and advice about ${name.toLowerCase()} for medical practices, written by the Easyclaims Billing team in plain language.`;
  return {
    title,
    description,
    alternates: { canonical: `/blog/category/${category}` },
    openGraph: { title, description, url: `/blog/category/${category}`, type: "website" },
  };
}

export default async function BlogCategoryPage({ params }: { params: Promise<Params> }) {
  const { category } = await params;
  const name = findCategory(category);
  if (!name) notFound();
  const posts = blogPosts.filter((p) => p.category === name);
  return (
    <>
      <PageHero
        crumbs={[{ label: "Blog", href: "/blog" }, { label: name }]}
        title={`${name}: guides and advice`}
        intro="Short, practical reading for practice owners and managers."
        image={pageImage(`/blog/category/${category}`)}
      />
      <Section tone="surface">
        <BlogCategoryNav active={name} />
        <h2 className="sr-only">{name} articles</h2>
        {posts.length > 0 ? (
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <BlogCard post={post} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-text-muted mt-10">New articles in this category are on the way.</p>
        )}
      </Section>
      <CTABanner />
    </>
  );
}
