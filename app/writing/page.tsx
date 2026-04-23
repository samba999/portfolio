/*
  app/writing/page.tsx
  --------------------
  The writing index — lives at mdsaminalam.com/writing

  This is a SERVER COMPONENT. It:
  1. Reads the filesystem (content/posts/*.mdx) at request time
  2. Passes the data to the client WritingList component
  3. Has no JavaScript sent to the browser for itself — only the
     child client components (WritingList, TagFilter) are interactive

  This split gives you: fast initial load + SEO + client interactivity.
*/

import type { Metadata } from "next";
import { getAllPosts, getAllTags } from "@/lib/posts";
import WritingList from "@/components/writing/WritingList";

export const metadata: Metadata = {
  title: "Writing — Md Samin Alam",
  description:
    "Thoughts on software, debugging war stories, industry takes, and things I had to learn the hard way.",
};

export default function WritingPage() {
  // These run on the SERVER — reading files, no API calls needed
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <>
      {/* Page header */}
      <section className="border-b border-ink-primary/10 dark:border-chalk-primary/10">

        {/* Top bar */}
        <div className="flex items-center justify-between px-6 lg:px-10 py-3
                        border-b border-ink-primary/10 dark:border-chalk-primary/10
                        text-[11px] tracking-wider uppercase
                        text-ink-tertiary dark:text-chalk-tertiary">
          <span>mdsaminalam.com</span>
          <span>04 / 05 · writing</span>
        </div>

        {/* Heading + description */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">
          <div className="p-6 lg:p-10
                          border-b lg:border-b-0 lg:border-r
                          border-ink-primary/10 dark:border-chalk-primary/10">
            <p className="text-[11px] tracking-wider uppercase
                          text-ink-tertiary dark:text-chalk-tertiary mb-4">
              Writing
            </p>
            <h1 className="font-display font-extrabold
                           text-[clamp(40px,6vw,64px)]
                           tracking-tighter leading-[0.93]
                           text-ink-primary dark:text-chalk-primary">
              Words
              <br />
              &amp; ideas<span className="text-accent">.</span>
            </h1>
          </div>

          <div className="p-6 lg:p-10 flex flex-col justify-center gap-3 max-w-[560px]">
            <p className="text-[15px] leading-relaxed
                          text-ink-secondary dark:text-chalk-secondary">
              Tech deep-dives, debugging post-mortems, industry takes, and
              things I learned the hard way. Occasionally about football.
            </p>
            <p className="text-[13px] text-ink-tertiary dark:text-chalk-tertiary">
              {posts.length} {posts.length === 1 ? "post" : "posts"} published
            </p>
          </div>
        </div>
      </section>

      {/* Post list with tag filtering */}
      <WritingList posts={posts} tags={tags} />

      {/* Footer */}
      <div className="flex justify-between items-center
                      px-6 lg:px-10 py-3
                      border-t border-ink-primary/10 dark:border-chalk-primary/10
                      text-[11px] tracking-wider text-ink-tertiary dark:text-chalk-tertiary">
        <span>mdsaminalam.com / writing</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </>
  );
}
