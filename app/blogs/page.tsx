import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blogs";

export const metadata: Metadata = {
  title: "Blogs | Hrithik",
  description: "Notes, experiments and stray thoughts by Hrithik.",
};

export default function BlogsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-16 sm:py-24">
      <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
        ← Portfolio
      </Link>
      <h1 className="mt-10 text-4xl font-bold tracking-tight sm:text-5xl">Blogs</h1>
      <p className="mt-3 text-muted-foreground">Notes, experiments and stray thoughts.</p>

      <div className="mt-10 divide-y divide-border border-y border-border">
        {blogPosts.map((post) => (
          <article key={post.slug} className="py-7">
            <Link href={`/blogs/${post.slug}`} className="group block">
              <div className="text-xs font-mono text-muted-foreground">
                <time dateTime={post.date}>{post.displayDate}</time> · {post.readingTime} · Satire
              </div>
              <h2 className="mt-3 text-xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-2xl">
                {post.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{post.description}</p>
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
