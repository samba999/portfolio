"use client";
/*
  components/about/SkillsGrid.tsx
  --------------------------------
  Your skills and tools, grouped by category.

  Design choice: we use the same "tag" pill style from the Work section —
  keeps the visual language consistent. The categories are labelled with the
  small uppercase tracker style used throughout the site.
*/

import { motion } from "framer-motion";
import { skills } from "@/lib/about";

export default function SkillsGrid() {
  return (
    <section className="border-b border-ink-primary/10 dark:border-chalk-primary/10">

      {/* Two-column layout: heading left, grid right */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">

        {/* LEFT: Section label */}
        <div className="p-6 lg:p-10
                        border-b lg:border-b-0 lg:border-r
                        border-ink-primary/10 dark:border-chalk-primary/10
                        flex flex-col justify-between">
          <div>
            <p className="text-[11px] tracking-wider uppercase
                          text-ink-tertiary dark:text-chalk-tertiary mb-4">
              Toolkit
            </p>
            <h2 className="font-display font-extrabold text-4xl lg:text-5xl
                           tracking-tighter leading-[0.95]
                           text-ink-primary dark:text-chalk-primary">
              Skills &amp;
              <br />
              tools<span className="text-accent">.</span>
            </h2>
          </div>
          <p className="text-[12px] text-ink-tertiary dark:text-chalk-tertiary
                        mt-6 lg:mt-0 hidden lg:block leading-relaxed">
            Always learning.
            <br />
            Occasionally expert.
          </p>
        </div>

        {/* RIGHT: Skill groups */}
        <div className="p-6 lg:p-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              {/* Category label */}
              <p className="text-[10px] tracking-wider uppercase
                            text-ink-tertiary dark:text-chalk-tertiary mb-3">
                {group.category}
              </p>

              {/* Tag pills */}
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-[12px] tracking-wide
                               px-3 py-1
                               border border-ink-primary/12 dark:border-chalk-primary/10
                               bg-bg-secondary dark:bg-dark-secondary
                               text-ink-secondary dark:text-chalk-secondary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
