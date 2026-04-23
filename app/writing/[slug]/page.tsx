/*
  app/writing/[slug]/page.tsx
  ----------------------------
  FIXED VERSION — uses next-mdx-remote/rsc which works correctly
  with the Next.js App Router. The old "serialize" import was for
  the Pages Router and caused 404 errors in App Router.
*/

import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPostBySlug, getAllPosts } from "@/lib/posts";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: `${post.title} — Md Samin Alam`,
    description: post.description,
  };
}

function formatDateFull(iso: string): string {
  return new Date(iso).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  // notFound() must be returned to tell TypeScript post is defined below
  if (!post) return notFound();

  return (
    <article>
      {/* ── Post header ── */}
      <header className="border-b border-ink-primary/10 dark:border-chalk-primary/10">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 px-6 lg:px-10 py-3
                        border-b border-ink-primary/10 dark:border-chalk-primary/10
                        text-[11px] tracking-wide text-ink-tertiary dark:text-chalk-tertiary">
          <Link href="/writing" className="hover:text-accent transition-colors duration-150">
            Writing
          </Link>
          <span>→</span>
          <span className="text-ink-secondary dark:text-chalk-secondary truncate">
            {post.title}
          </span>
        </div>

        {/* Meta + title */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">

          {/* Left: meta sidebar */}
          <div className="p-6 lg:p-10
                          border-b lg:border-b-0 lg:border-r
                          border-ink-primary/10 dark:border-chalk-primary/10
                          flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] tracking-wider uppercase text-ink-tertiary dark:text-chalk-tertiary">
                Tags
              </span>
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/writing`}
                    className="text-[10px] tracking-wider uppercase px-2 py-0.5
                               border border-ink-primary/10 dark:border-chalk-primary/10
                               bg-bg-secondary dark:bg-dark-secondary
                               text-ink-tertiary dark:text-chalk-tertiary
                               hover:border-accent hover:text-accent transition-colors duration-150"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[10px] tracking-wider uppercase text-ink-tertiary dark:text-chalk-tertiary">
                Published
              </span>
              <span className="text-[13px] text-ink-secondary dark:text-chalk-secondary">
                {formatDateFull(post.date)}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[10px] tracking-wider uppercase text-ink-tertiary dark:text-chalk-tertiary">
                Reading time
              </span>
              <span className="text-[13px] text-ink-secondary dark:text-chalk-secondary">
                {post.readingTime}
              </span>
            </div>
          </div>

          {/* Right: title + description */}
          <div className="p-6 lg:p-10 flex flex-col justify-end gap-4">
            <h1 className="font-display font-extrabold
                           text-[clamp(28px,4.5vw,52px)]
                           tracking-tighter leading-[1.0]
                           text-ink-primary dark:text-chalk-primary max-w-[640px]">
              {post.title}
            </h1>
            <p className="text-[15px] leading-relaxed
                          text-ink-secondary dark:text-chalk-secondary max-w-[560px]">
              {post.description}
            </p>
          </div>
        </div>
      </header>

      {/* ── Post body ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]
                      border-b border-ink-primary/10 dark:border-chalk-primary/10">
        <div className="hidden lg:block border-r border-ink-primary/10 dark:border-chalk-primary/10" />
        <div className="px-6 lg:px-10 py-10 lg:py-12">
          {/*
            MDXRemote from next-mdx-remote/rsc is a React Server Component.
            It takes the raw MDX string and renders it directly — no serialize()
            step needed. This is the correct App Router approach.
          */}
          <div className="prose-post">
            <MDXRemote source={post.content} />
          </div>
        </div>
      </div>

      {/* ── Post footer ── */}
      <div className="flex justify-between items-center px-6 lg:px-10 py-4
                      text-[12px] text-ink-tertiary dark:text-chalk-tertiary">
        <Link
          href="/writing"
          className="hover:text-accent transition-colors duration-150 flex items-center gap-1.5"
        >
          ← Back to writing
        </Link>
        <span>{formatDateFull(post.date)}</span>
      </div>
    </article>
  );
}
