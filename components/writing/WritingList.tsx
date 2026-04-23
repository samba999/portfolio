"use client";
/*
  components/writing/WritingList.tsx
  ------------------------------------
  Owns the tag filter state and renders the filtered list of post cards.

  WHY THIS IS A SEPARATE COMPONENT:
  The /writing page itself is a Server Component (no state, faster to load,
  better SEO). But the tag filter needs client-side state (useState).

  Solution: the page renders a Server Component shell, and this client
  component handles all the interactivity. The posts are passed in as props
  — the server fetches them, the client renders them.

  This pattern is called "lifting state up to the nearest client boundary"
  and it's a common Next.js App Router pattern.
*/

import { useState } from "react";
import type { PostMeta } from "@/lib/posts";
import PostCard from "./PostCard";
import TagFilter from "./TagFilter";

type Props = {
  posts: PostMeta[];   // All published posts, passed from the server
  tags: string[];      // All available tags, passed from the server
};

export default function WritingList({ posts, tags }: Props) {
  // null = no filter active (show all posts)
  const [activeTag, setActiveTag] = useState<string | null>(null);

  // Filter posts by active tag — if no tag selected, show all
  const filtered = activeTag
    ? posts.filter((p) => p.tags.includes(activeTag))
    : posts;

  return (
    <div>
      {/* Tag filter pills */}
      <TagFilter tags={tags} activeTag={activeTag} onChange={setActiveTag} />

      {/* Post list */}
      <div>
        {filtered.length === 0 ? (
          // Empty state — shown when a tag filter returns no results
          <div className="px-6 lg:px-10 py-16
                          text-[13px] text-ink-tertiary dark:text-chalk-tertiary">
            No posts tagged "{activeTag}" yet.{" "}
            <button
              onClick={() => setActiveTag(null)}
              className="text-accent underline"
            >
              Clear filter
            </button>
          </div>
        ) : (
          filtered.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i} />
          ))
        )}
      </div>
    </div>
  );
}
