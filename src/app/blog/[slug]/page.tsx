import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays } from "lucide-react";
import { getPublishedPostBySlug } from "@/lib/blog-store";

export const dynamic = "force-dynamic";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug).catch(() => null);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} | Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug).catch(() => null);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto w-[min(840px,92vw)] pb-24 pt-28">
      <Link href="/blog" className="btn-secondary">
        Back to Blog
      </Link>

      <article className="mt-8 surface-card p-7 md:p-9">
        <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-zinc-300">
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="size-4 text-cyan-300" />
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="skill-pill">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <h1 className="text-3xl font-semibold leading-tight text-white md:text-4xl">{post.title}</h1>
        <p className="mt-4 text-zinc-300">{post.excerpt}</p>

        <div className="blog-content mt-8 text-[15px] leading-8 text-zinc-200">
          {post.content.split("\n\n").map((paragraph, index) => (
            <p key={index} className="mb-5">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </main>
  );
}
