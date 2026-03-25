import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, ChevronRight } from "lucide-react";
import { getPublishedPosts } from "@/lib/blog-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog | Hüseyin Tugay Umaç",
  description:
    "Technical notes on Laravel, backend architecture, web systems, and real-world project delivery.",
};

export default async function BlogPage() {
  const posts = await getPublishedPosts().catch(() => []);

  return (
    <main className="mx-auto w-[min(980px,92vw)] pb-24 pt-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">Blog</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">Insights & Engineering Notes</h1>
          <p className="mt-3 max-w-2xl text-zinc-300">
            Writing about practical backend architecture, Laravel workflows, and decisions from real projects.
          </p>
        </div>

        <Link href="/" className="btn-secondary">
          Back to Portfolio
        </Link>
      </div>

      <div className="grid gap-5">
        {posts.map((post) => (
          <article key={post.id} className="surface-card p-6">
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

            <h2 className="text-2xl font-semibold text-white">{post.title}</h2>
            <p className="mt-3 text-zinc-300">{post.excerpt}</p>

            <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-cyan-200">
              Read Article <ChevronRight className="size-4" />
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
