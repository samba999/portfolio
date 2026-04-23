/*
  lib/projects.ts
  ---------------
  Single source of truth for all project data.
  Edit this file to update the Work section AND case study pages.
*/

export type ProjectHighlight = {
  label: string;   // e.g. "Problem", "Approach", "Outcome"
  value: string;   // The content for that section
};

export type Project = {
  slug: string;
  num: string;
  name: string;
  description: string;   // Short — shown in cards/rows
  longDesc: string;      // Opening paragraph on case study page
  tags: string[];
  year: string;
  url?: string;          // Live site link (shown ON the case study page, not linked from cards)
  github?: string;       // GitHub repo link
  featured: boolean;
  // Case study fields
  role?: string;         // e.g. "Solo developer — design, frontend, backend, deployment"
  duration?: string;     // e.g. "6 weeks"
  highlights?: ProjectHighlight[];  // Key sections: problem, approach, outcome
  images?: string[];     // Paths to screenshots — add later when you have them
};

export const projects: Project[] = [
  {
    slug: "aufeuo",
    num: "01",
    name: "Aufeuo",
    description:
      "A full-stack e-commerce platform — product listings, cart, checkout, and order management. Deployed and live.",
    longDesc:
      "Aufeuo is a production e-commerce platform built end-to-end — from database schema to deployed UI. The goal was to ship something real: a store that handles actual product listings, a full cart and checkout flow, and order management, all with a design that doesn't look like a template.",
    tags: ["Next.js", "React", "Tailwind", "TypeScript"],
    year: "2025",
    url: "https://aufeuo.com",
    featured: true,
    role: "Solo developer — design, frontend, backend, deployment",
    duration: "8 weeks",
    highlights: [
      {
        label: "The challenge",
        value:
          "Build a complete, production-ready e-commerce experience without the bloat of off-the-shelf platforms. Every piece custom, every decision deliberate — from cart state management to mobile checkout UX.",
      },
      {
        label: "Approach",
        value:
          "Next.js App Router for the frontend, with server components for catalogue pages (fast, SEO-friendly) and client components for cart interactions. Tailwind for the design system. Deployed on Vercel with automatic preview deployments for every branch.",
      },
      {
        label: "What I learned",
        value:
          "The hardest part wasn't the code — it was the product decisions. How do you handle out-of-stock items gracefully? What does a good empty cart state look like? Shipping a real product forced me to answer questions that tutorial projects never ask.",
      },
    ],
  },
  {
    slug: "contract-lens",
    num: "02",
    name: "Contract Lens",
    description:
      "An AI-powered contract analysis tool — upload a PDF, get a plain-English breakdown of key clauses, risks, and obligations.",
    longDesc:
      "Contract Lens solves a specific, painful problem: contracts are written to be legally precise, not human-readable. This tool lets you upload any contract PDF and get back a structured, plain-English analysis — key obligations, red flags, important dates — in seconds.",
    tags: ["Python", "Claude API", "Next.js", "FastAPI"],
    year: "2025",
    featured: true,
    role: "Solo developer — product design, full stack",
    duration: "4 weeks",
    highlights: [
      {
        label: "The challenge",
        value:
          "Most people sign contracts they don't fully understand. Legal review is expensive. The goal was a tool that surfaces the things that actually matter — not a summary, but a structured analysis with specific clause references.",
      },
      {
        label: "Approach",
        value:
          "FastAPI backend handles PDF parsing and prompt construction. The Claude API does the analysis — the prompt went through ~30 iterations to get consistently structured, reliable output. Next.js frontend with streaming so responses appear progressively rather than all at once.",
      },
      {
        label: "The prompt is the product",
        value:
          "In an AI tool, prompt engineering is product design. The final prompt is ~600 words and specifies exact output structure, what not to infer, and how to handle ambiguous clauses. Getting this right was the majority of the work.",
      },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const listedProjects = projects.filter((p) => !p.featured);
