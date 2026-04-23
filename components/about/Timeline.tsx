"use client";
/*
  components/about/Timeline.tsx
  ------------------------------
  A vertical timeline of professional and personal milestones.

  Each event has a "type": work | edu | personal.
  The accent dot colour changes by type — a small detail that adds
  visual rhythm and meaning without being loud.

  Layout: heading left, timeline right — same grid as the other sections.
*/

import { motion } from "framer-motion";
import { timeline, type TimelineEvent } from "@/lib/about";

// Colour mapping by event type
// We use inline style here rather than dynamic Tailwind classes because
// Tailwind purges classes it doesn't see statically — dynamic strings get removed.
const typeColor: Record<TimelineEvent["type"], string> = {
  work: "#E5421E",      // accent red-orange — professional events
  edu: "#6B6860",       // ink-secondary — education
  personal: "#A8A6A0",  // ink-tertiary — personal moments
};

const typeLabel: Record<TimelineEvent["type"], string> = {
  work: "work",
  edu: "education",
  personal: "life",
};

export default function Timeline() {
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
              History
            </p>
            <h2 className="font-display font-extrabold text-4xl lg:text-5xl
                           tracking-tighter leading-[0.95]
                           text-ink-primary dark:text-chalk-primary">
              How I
              <br />
              got here<span className="text-accent">.</span>
            </h2>
          </div>

          {/* Legend — explains the dot colours */}
          <div className="mt-6 lg:mt-0 hidden lg:flex flex-col gap-2">
            {(Object.entries(typeColor) as [TimelineEvent["type"], string][]).map(([type, color]) => (
              <div key={type} className="flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: color }}
                />
                <span className="text-[11px] tracking-wide uppercase
                                 text-ink-tertiary dark:text-chalk-tertiary">
                  {typeLabel[type]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Timeline events */}
        <div className="p-6 lg:p-10">
          <div className="relative">
            {/*
              The vertical line running down the timeline.
              It's a simple 1px left border on the container.
            */}
            <div className="absolute left-[7px] top-2 bottom-2
                            w-px bg-ink-primary/10 dark:bg-chalk-primary/10" />

            <div className="flex flex-col gap-0">
              {timeline.map((event, i) => (
                <motion.div
                  key={`${event.year}-${event.title}`}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="relative pl-8 pb-8 last:pb-0"
                >
                  {/* Dot — sits on the vertical line */}
                  <span
                    className="absolute left-0 top-[6px] w-3.5 h-3.5
                               rounded-full border-2 border-bg-primary dark:border-dark-primary
                               flex-shrink-0"
                    style={{ background: typeColor[event.type] }}
                  />

                  {/* Year badge */}
                  <p className="text-[10px] tracking-wider uppercase mb-1"
                     style={{ color: typeColor[event.type] }}>
                    {event.year}
                  </p>

                  {/* Title */}
                  <p className="font-display font-extrabold text-[17px] tracking-tight
                                text-ink-primary dark:text-chalk-primary leading-none mb-1.5">
                    {event.title}
                  </p>

                  {/* Subtitle */}
                  <p className="text-[13px] leading-relaxed
                                text-ink-secondary dark:text-chalk-secondary max-w-md">
                    {event.subtitle}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
