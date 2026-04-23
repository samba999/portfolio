"use client";
/*
  components/about/Interests.tsx
  --------------------------------
  The personal side — football, gaming, photography, tech obsessions.

  Design: 2x2 grid of cards. Each card has a geometric icon (◈),
  a label in Syne display font, and a short description.

  This is intentionally warmer and less structured than the skills grid —
  more like a personal introduction, less like a CV.
*/

import { motion } from "framer-motion";
import { interests } from "@/lib/about";

export default function Interests() {
  return (
    <section className="border-b border-ink-primary/10 dark:border-chalk-primary/10">

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">

        {/* LEFT: Section label */}
        <div className="p-6 lg:p-10
                        border-b lg:border-b-0 lg:border-r
                        border-ink-primary/10 dark:border-chalk-primary/10
                        flex flex-col justify-between">
          <div>
            <p className="text-[11px] tracking-wider uppercase
                          text-ink-tertiary dark:text-chalk-tertiary mb-4">
              Beyond the code
            </p>
            <h2 className="font-display font-extrabold text-4xl lg:text-5xl
                           tracking-tighter leading-[0.95]
                           text-ink-primary dark:text-chalk-primary">
              What I
              <br />
              care about<span className="text-accent">.</span>
            </h2>
          </div>

          {/*
            A small personal note — this kind of aside humanises the page.
            Feel free to rewrite it in your own voice.
          */}
          <p className="text-[13px] text-ink-secondary dark:text-chalk-secondary
                        mt-6 lg:mt-0 hidden lg:block leading-relaxed max-w-[180px]">
            The things that make me who I am outside of work.
          </p>
        </div>

        {/* RIGHT: Interest cards grid */}
        <div className="p-6 lg:p-8 grid grid-cols-1 sm:grid-cols-2 gap-px
                        bg-ink-primary/10 dark:bg-chalk-primary/10">
          {interests.map((interest, i) => (
            <motion.div
              key={interest.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col gap-4 p-6
                         bg-bg-primary dark:bg-dark-primary
                         hover:bg-bg-secondary dark:hover:bg-dark-secondary
                         transition-colors duration-150"
            >
              {/* Icon — geometric accent, small */}
              <span className="text-accent text-sm font-mono">{interest.icon}</span>

              {/* Label */}
              <h3 className="font-display font-extrabold text-xl tracking-tight
                             text-ink-primary dark:text-chalk-primary leading-none">
                {interest.label}
              </h3>

              {/* Detail */}
              <p className="text-[13px] leading-relaxed
                            text-ink-secondary dark:text-chalk-secondary">
                {interest.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
