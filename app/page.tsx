/*
  app/page.tsx
  ------------
  The HOME PAGE — this is what renders at mdsaminalam.com/

  In Next.js App Router, page.tsx files are Server Components by default.
  That means they render on the server and send HTML to the browser —
  faster first load, better SEO.

  We import client components (Hero, WorkSection) here.
  Next.js handles the split automatically: server renders the shell,
  client components hydrate (become interactive) in the browser.
*/

import Hero from "@/components/Hero";
import WorkSection from "@/components/WorkSection";

export default function Home() {
  return (
    <>
      {/* Section 1: Hero — your name, tagline, sidebar */}
      <Hero />

      {/* Section 2: Work — your projects */}
      <WorkSection />

      {/*
        ── COMING SOON ────────────────────────────────────────────────────
        These sections are stubs — we'll build them out one by one.

        Section 3: Writing
        <WritingSection />

        Section 4: Gallery (photography + gaming moments)
        <GallerySection />

        Section 5: About (who you are, interests, contact)
        <AboutSection />
        ──────────────────────────────────────────────────────────────────
      */}
    </>
  );
}
