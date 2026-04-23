/*
  lib/posts.ts
  ------------
  Everything to do with reading blog posts lives here.

  HOW THE BLOG WORKS:
  - You write posts as .mdx files in /content/posts/
  - Each file starts with "frontmatter" — YAML metadata between --- markers
  - This file reads those files, parses the frontmatter, and returns
    structured data to your page components

  WHY MDX?
  - MDX = Markdown + JSX. You write posts in plain Markdown.
  - But you can also drop React components into the middle of a post.
  - Example: you could build a custom <CodeBlock> component and use it in posts.

  ADDING A NEW POST:
  1. Create /content/posts/my-post-title.mdx
  2. Add frontmatter at the top (see example posts)
  3. Write your content below the second ---
  4. Done — it appears on /writing automatically
*/

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

// The folder where all your .mdx post files live
const POSTS_DIR = path.join(process.cwd(), "content/posts");

// The shape of a post's frontmatter — TypeScript keeps us honest
export type PostFrontmatter = {
  title: string;
  date: string;         // ISO format: "2025-07-15"
  description: string;  // 1–2 sentence summary shown in the post list
  tags: string[];       // Categories: ["tech", "problem-solving", "industry"]
  published: boolean;   // Set to false to hide a draft from the list
};

// A full post object — frontmatter + derived fields + raw content
export type Post = PostFrontmatter & {
  slug: string;         // Filename without .mdx — used in the URL: /writing/[slug]
  readingTime: string;  // e.g. "4 min read" — calculated from content length
  content: string;      // Raw MDX string — passed to the renderer on the post page
};

// A lightweight version — used in the post list (no content, saves memory)
export type PostMeta = Omit<Post, "content">;

// ── getAllPosts ────────────────────────────────────────────────────────────
// Returns metadata for all published posts, sorted newest first.
// Used by the /writing list page.
export function getAllPosts(): PostMeta[] {
  // fs.readdirSync reads the directory synchronously (fine for build time)
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".mdx"));

  const posts = files
    .map((filename) => {
      const slug = filename.replace(/\.mdx$/, "");
      const fullPath = path.join(POSTS_DIR, filename);
      const raw = fs.readFileSync(fullPath, "utf-8");

      // gray-matter splits the file into { data: frontmatter, content: body }
      const { data, content } = matter(raw);
      const frontmatter = data as PostFrontmatter;

      return {
        slug,
        ...frontmatter,
        readingTime: readingTime(content).text,
      };
    })
    // Only show posts where published: true
    .filter((p) => p.published)
    // Sort newest first — compare ISO date strings (lexicographic works for ISO)
    .sort((a, b) => (a.date > b.date ? -1 : 1));

  return posts;
}

// ── getPostBySlug ──────────────────────────────────────────────────────────
// Returns a single post including its full MDX content.
// Used by the /writing/[slug] detail page.
export function getPostBySlug(slug: string): Post | null {
  const fullPath = path.join(POSTS_DIR, `${slug}.mdx`);

  // Return null if the file doesn't exist — the page will show a 404
  if (!fs.existsSync(fullPath)) return null;

  const raw = fs.readFileSync(fullPath, "utf-8");
  const { data, content } = matter(raw);
  const frontmatter = data as PostFrontmatter;

  return {
    slug,
    ...frontmatter,
    readingTime: readingTime(content).text,
    content,
  };
}

// ── getAllTags ──────────────────────────────────────────────────────────────
// Returns a deduplicated list of all tags used across posts.
// Used by the tag filter on the /writing page.
export function getAllTags(): string[] {
  const posts = getAllPosts();
  const tagSet = new Set(posts.flatMap((p) => p.tags));
  return Array.from(tagSet).sort();
}
