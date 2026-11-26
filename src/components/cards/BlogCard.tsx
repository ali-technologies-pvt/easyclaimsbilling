import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import type { BlogPost } from "@/data/blog";
import { formatDate } from "@/lib/utils";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group border-border bg-background rounded-card shadow-soft ease-out-soft hover:shadow-lift flex h-full flex-col overflow-hidden border transition-[transform,box-shadow] duration-300 hover:-translate-y-1"
    >
      <div className="overflow-hidden">
        <ImageSlot
          image={post.image}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 92vw"
          className="ease-out-soft aspect-[16/10] rounded-none border-0 transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-small text-text-muted flex flex-wrap gap-x-3">
          <span className="text-accent font-semibold">{post.category}</span>
          <span>{formatDate(post.date)}</span>
          <span>{post.readingMinutes} min read</span>
        </p>
        <h3 className="text-h4 text-primary mt-3 font-semibold text-balance">{post.title}</h3>
        <p className="text-text-muted mt-2 flex-1">{post.excerpt}</p>
        <span className="text-accent mt-5 inline-flex items-center gap-1.5 font-semibold">
          Read article
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
