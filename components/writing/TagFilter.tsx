"use client";
/*
  components/writing/TagFilter.tsx
  ---------------------------------
  A row of clickable tag pills that filters the post list.

  This is a client component because it manages state (which tag is active).
  It lifts that state up via an onChange callback — the parent page passes
  the callback and updates which posts it shows.

  "All" is always the first option — clicking it clears the filter.
*/

import { motion } from "framer-motion";

type Props = {
  tags: string[];           // All available tags
  activeTag: string | null; // Currently selected tag (null = show all)
  onChange: (tag: string | null) => void;
};

export default function TagFilter({ tags, activeTag, onChange }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="flex flex-wrap gap-2 px-6 lg:px-10 py-4
                 border-b border-ink-primary/10 dark:border-chalk-primary/10"
    >
      {/* "All" pill — always first */}
      <button
        onClick={() => onChange(null)}
        className={`text-[11px] tracking-wider uppercase px-3 py-1.5
                    border transition-colors duration-150
                    ${activeTag === null
                      ? "bg-ink-primary dark:bg-chalk-primary text-bg-primary dark:text-dark-primary border-transparent"
                      : "bg-transparent border-ink-primary/15 dark:border-chalk-primary/10 text-ink-secondary dark:text-chalk-secondary hover:border-ink-primary/30 dark:hover:border-chalk-primary/20"
                    }`}
      >
        All
      </button>

      {/* One pill per tag */}
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onChange(tag === activeTag ? null : tag)}
          className={`text-[11px] tracking-wider uppercase px-3 py-1.5
                      border transition-colors duration-150
                      ${activeTag === tag
                        ? "bg-accent text-bg-primary border-transparent"
                        : "bg-transparent border-ink-primary/15 dark:border-chalk-primary/10 text-ink-secondary dark:text-chalk-secondary hover:border-ink-primary/30 dark:hover:border-chalk-primary/20"
                      }`}
        >
          {tag}
        </button>
      ))}
    </motion.div>
  );
}
