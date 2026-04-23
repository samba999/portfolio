/*
  app/about/page.tsx
  ------------------
  The About page — lives at mdsaminalam.com/about

  This is a Server Component (no "use client" directive).
  It just assembles the client components below — Next.js handles
  the server/client boundary automatically.

  Section order:
  1. AboutHero    — big heading + intro text
  2. SkillsGrid   — tools and technologies
  3. Timeline     — milestones, newest first
  4. Interests    — the personal side
  5. ContactStrip — how to reach you
*/

import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import SkillsGrid from "@/components/about/SkillsGrid";
import Timeline from "@/components/about/Timeline";
import Interests from "@/components/about/Interests";
import ContactStrip from "@/components/about/ContactStrip";

// Page-specific metadata — overrides the root layout metadata for this route
export const metadata: Metadata = {
  title: "About — Md Samin Alam",
  description:
    "Developer & CS grad based in Toronto. The full story — background, skills, timeline, and the things I care about.",
};

export default function AboutPage() {
  return (
    <>
      {/* 1. Hero: heading + intro paragraphs */}
      <AboutHero />

      {/* 2. Skills: tools and technologies grouped by category */}
      <SkillsGrid />

      {/* 3. Timeline: career + life milestones, newest first */}
      <Timeline />

      {/* 4. Interests: football, gaming, photography, tech */}
      <Interests />

      {/* 5. Contact: email, GitHub, LinkedIn */}
      <ContactStrip />
    </>
  );
}
