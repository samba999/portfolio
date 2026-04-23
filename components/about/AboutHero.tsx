"use client";
/*
  components/about/AboutHero.tsx
  ------------------------------
  The top section of the About page.

  Layout: two-column on desktop.
    Left  — big "About." heading + eyebrow
    Right — your intro paragraphs (the actual writing)

  This mirrors the grid logic from the main Hero and WorkSection,
  so the page feels coherent as you scroll down from home → about.
*/

import { motion } from "framer-motion";
import { introParagraphs } from "@/lib/about";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function AboutHero() {
  return (
    <section className="border-b border-ink-primary/10 dark:border-chalk-primary/10">

      {/* Top bar — page label, consistent with footer bars on other sections */}
      <div className="flex items-center justify-between px-6 lg:px-10 py-3
                      border-b border-ink-primary/10 dark:border-chalk-primary/10
                      text-[11px] tracking-wider uppercase
                      text-ink-tertiary dark:text-chalk-tertiary">
        <span>mdsaminalam.com</span>
        <span>03 / 05 · about</span>
      </div>

      {/* Two-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">

        {/* LEFT: Big heading */}
        <div className="flex flex-col justify-between p-6 lg:p-10
                        border-b lg:border-b-0 lg:border-r
                        border-ink-primary/10 dark:border-chalk-primary/10">
          <div>
            <motion.p
              {...fadeUp}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="text-[11px] tracking-wider uppercase
                         text-ink-tertiary dark:text-chalk-tertiary mb-4"
            >
              About me
            </motion.p>

            <motion.h1
              {...fadeUp}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="font-display font-extrabold
                         text-[clamp(48px,7vw,72px)]
                         leading-[0.93] tracking-tighter
                         text-ink-primary dark:text-chalk-primary"
            >
              The
              <br />
              full
              <br />
              story<span className="text-accent">.</span>
            </motion.h1>
          </div>

          {/* Small detail at the bottom of the left column */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="text-[12px] text-ink-tertiary dark:text-chalk-tertiary
                       mt-8 lg:mt-0 hidden lg:block"
          >
            Toronto, CA
            <br />
            Est. 2001
          </motion.p>
        </div>

        {/* RIGHT: Intro paragraphs */}
        <div className="p-6 lg:p-10 lg:pl-12 flex flex-col justify-center gap-5">
          {introParagraphs.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
              className="text-[15px] leading-[1.75] text-ink-secondary dark:text-chalk-secondary
                         max-w-[580px]"
            >
              {para}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
