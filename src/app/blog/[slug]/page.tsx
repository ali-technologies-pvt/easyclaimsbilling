import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/cards/BlogCard";
import { CTABanner } from "@/components/sections/CTABanner";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { blogPosts, getPost } from "@/data/blog";
import { site } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";
import { formatDate, slugify } from "@/lib/utils";

type Params = { slug: string };
export const dynamicParams = false;
export const generateStaticParams = (): Params[] => blogPosts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blog/${slug}`,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const more = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: absoluteUrl(`/blog/${slug}`),
  };

  return (
    <>
      <article>
        <header className="px-3 pt-3 sm:px-5 sm:pt-4">
          <div className="on-dark bg-primary text-background mx-auto max-w-[1760px] rounded-[1.75rem] px-6 py-12 sm:rounded-[2.25rem] sm:px-10 lg:px-14 lg:py-16">
            <Breadcrumbs
              items={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
              inverted
            />
            <div className="mx-auto mt-10 max-w-3xl">
              <p className="text-small flex flex-wrap gap-x-4">
                <Link
                  href={`/blog/category/${slugify(post.category)}`}
                  className="text-highlight font-semibold hover:underline"
                >
                  {post.category}
                </Link>
                <span className="text-background/80">{formatDate(post.date)}</span>
                <span className="text-background/80">{post.readingMinutes} min read</span>
              </p>
              <h1 className="text-h1 mt-4 font-semibold text-balance">{post.title}</h1>
              <p className="text-background/90 mt-5 text-xl text-pretty">{post.intro}</p>
            </div>
          </div>
        </header>
        <Container className="pt-10">
          <ImageSlot
            image={post.image}
            priority
            sizes="(min-width: 1024px) 1100px, 94vw"
            className="mx-auto aspect-[16/8] w-full max-w-5xl rounded-3xl"
          />
        </Container>
        <Container className="pt-14 pb-20 md:pb-24">
          <div className="mx-auto max-w-[44rem]">
            {post.sections.map((section) => (
              <section key={section.heading} className="mb-10">
                <h2 className="text-h3 text-primary font-semibold text-balance">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-text mt-4 text-lg leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {section.list && (
                  <ul className="mt-4 space-y-3">
                    {section.list.map((item) => (
                      <li key={item} className="text-text flex gap-3 text-lg leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="bg-accent mt-3 size-1.5 shrink-0 rounded-full"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <p className="text-text-muted border-border border-t pt-6 text-sm">
              This article is general information and not legal, financial or coding advice.
            </p>
          </div>
        </Container>
      </article>
      <Section tone="surface">
        <h2 className="text-h2 text-primary font-semibold">Keep reading</h2>
        <p className="text-text-muted mt-3 max-w-[62ch] text-lg">
          More practical billing guidance from our team.
        </p>
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {more.map((p) => (
            <li key={p.slug}>
              <BlogCard post={p} />
            </li>
          ))}
        </ul>
      </Section>
      <CTABanner />
      <JsonLd data={jsonLd} />
    </>
  );
}
