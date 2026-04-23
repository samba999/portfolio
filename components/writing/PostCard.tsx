"use client";
/*
  components/writing/PostCard.tsx
  --------------------------------
  A single post card — used in the /writing list page.

  Two variants:
  - "featured" (index 0): slightly larger, more prominent
  - "normal": standard list row style, consistent with the Work section rows

  The card links to /writing/[slug].
*/

import Link from "next/link";
import { motion } from "framer-motion";
import type { PostMeta } from "@/lib/posts";

// Format "2025-06-10" → "Jun 2025"
function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-CA", {
    month: "short",
    year: "numeric",
  });
}

type Props = {
  post: PostMeta;
  index: number;
};

export default function PostCard({ post, index }: Props) {
  const isFeatured = index === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: isFeatured ? 20 : 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
    >
      <Link
        href={`/writing/${post.slug}`}
        className={`group flex flex-col gap-3
                    border-b border-ink-primary/10 dark:border-chalk-primary/10
                    bg-bg-primary dark:bg-dark-primary
                    hover:bg-bg-secondary dark:hover:bg-dark-secondary
                    transition-colors duration-150
                    ${isFeatured ? "p-6 lg:p-10" : "p-5 lg:px-10 lg:py-6"}`}
      >
        {/* Top row: tags + meta */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          {/* Tags */}
          <div className="flex gap-1.5 flex-wrap">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] tracking-wider uppercase px-2 py-0.5
                           border border-ink-primary/10 dark:border-chalk-primary/10
                           bg-bg-secondary dark:bg-dark-secondary
                           text-ink-tertiary dark:text-chalk-tertiary"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Date + reading time */}
          <span className="text-[11px] text-ink-tertiary dark:text-chalk-tertiary
                           tracking-wide whitespace-nowrap">
            {formatDate(post.date)} · {post.readingTime}
          </span>
        </div>

        {/* Title */}
        <h2
          className={`font-display font-extrabold tracking-tight
                      text-ink-primary dark:text-chalk-primary leading-tight
                      group-hover:text-accent transition-colors duration-150
                      ${isFeatured ? "text-2xl lg:text-3xl" : "text-[18px]"}`}
        >
          {post.title}
        </h2>

        {/* Description — only show on featured or wider screens */}
        <p className={`text-[13px] leading-relaxed
                       text-ink-secondary dark:text-chalk-secondary max-w-[600px]
                       ${isFeatured ? "block" : "hidden sm:block"}`}>
          {post.description}
        </p>

        {/* Read arrow */}
        <span className="text-[12px] text-accent
                         opacity-0 group-hover:opacity-100
                         transition-opacity duration-150 mt-1">
          Read post →
        </span>
      </Link>
    </motion.div>
  );
}
