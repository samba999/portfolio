"use client";
/*
  components/Hero.tsx
  -------------------
  The first thing visitors see — your name, positioning line, sidebar stats.

  Animations (Framer Motion):
  - The whole hero fades and slides up on load (staggered — each element
    enters slightly after the previous one, creating a cascade effect).
  - "initial" = starting state (invisible, shifted down)
  - "animate" = ending state (visible, in position)
  - "transition" = how it gets there (duration, delay, easing)
*/

import { motion } from "framer-motion";

// Reusable animation config — we'll reuse this pattern throughout the site
// Each item starts invisible (opacity 0) and 20px below its final position
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

// Sidebar stat row — small label + value
function SidebarStat({ label, value, accent = false }: {
  label: string;
  value: string;
  accent?: boolean; // Set true for the "Status" row to add the orange dot
}) {
  return (
    <div className="flex flex-col gap-1 p-4 border-b border-ink-primary/10 dark:border-chalk-primary/10 last:border-0">
      <span className="text-[10px] tracking-wider uppercase text-ink-tertiary dark:text-chalk-tertiary">
        {label}
      </span>
      <span className="text-[13px] text-ink-primary dark:text-chalk-primary leading-snug flex items-center gap-2">
        {/* Orange dot for the "open to work" status indicator */}
        {accent && (
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
        )}
        {value}
      </span>
    </div>
  );
}

export default function Hero() {
  return (
    /*
      min-h-[calc(100vh-53px)]: fill the viewport height minus the nav height (53px).
      This ensures the hero takes up the full first screen.
    */
    <section className="min-h-[calc(100vh-53px)] border-b border-ink-primary/10 dark:border-chalk-primary/10">

      {/* Two-column grid: main content left, sidebar right */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_200px] min-h-[calc(100vh-53px)]">

        {/* ── LEFT: Main hero content ── */}
        <div className="flex flex-col justify-between p-6 lg:p-10
                        border-b lg:border-b-0 lg:border-r
                        border-ink-primary/10 dark:border-chalk-primary/10">

          {/* Top section: eyebrow + name + tagline */}
          <div>
            {/* Eyebrow — small metadata line above the name */}
            <motion.p
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[11px] tracking-wider uppercase text-ink-tertiary dark:text-chalk-tertiary mb-5"
            >
              Developer · Toronto · Est. 2000
            </motion.p>

            {/*
              The big name.
              font-display = Syne ExtraBold (set in tailwind.config.ts)
              leading-[0.92] = tight line height so the two lines sit close together
              The last name gets the accent color — the "wink" in the design.
            */}
            <motion.h1
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-display font-extrabold text-[clamp(52px,9vw,88px)]
                         leading-[0.92] tracking-tighter
                         text-ink-primary dark:text-chalk-primary mb-7"
            >
              Md Samin
              {/*
                block = forces "Alam." onto its own line.
                clamp() makes the font size responsive:
                  - minimum: 52px (small screens)
                  - preferred: 9vw (scales with viewport)
                  - maximum: 88px (large screens)
              */}
              <span className="block text-accent">Alam.</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="text-[15px] leading-relaxed text-ink-secondary dark:text-chalk-secondary max-w-md"
            >
              Building software. Watching football.
              <br />
              Losing sleep over both.
            </motion.p>
          </div>

          {/* Bottom section: CTA buttons */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap gap-3 mt-10 lg:mt-0"
          >
            {/*
              Primary CTA — solid fill, inverts on hover.
              rounded-none = sharp corners (part of the swiss design language).
            */}
            <a
              href="#work"
              className="px-5 py-2.5 text-[13px] font-medium rounded-none
                         bg-ink-primary text-bg-primary
                         dark:bg-chalk-primary dark:text-dark-primary
                         hover:bg-accent hover:text-bg-primary
                         dark:hover:bg-accent dark:hover:text-bg-primary
                         transition-colors duration-150"
            >
              View work →
            </a>

            {/* Secondary CTA — outlined */}
            <a
              href="/writing"
              className="px-5 py-2.5 text-[13px] font-medium rounded-none
                         bg-transparent text-ink-primary dark:text-chalk-primary
                         border border-ink-primary/20 dark:border-chalk-primary/20
                         hover:bg-ink-primary hover:text-bg-primary
                         dark:hover:bg-chalk-primary dark:hover:text-dark-primary
                         transition-colors duration-150"
            >
              Read writing
            </a>
          </motion.div>
        </div>

        {/* ── RIGHT: Sidebar stats ── */}
        <motion.aside
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col border-b border-ink-primary/10 dark:border-chalk-primary/10
                     lg:border-b-0"
        >
          <SidebarStat label="Status" value="Open to work" accent />
          <SidebarStat label="Based in" value="Toronto, CA" />
          <SidebarStat label="Currently" value="Building this site" />
          <SidebarStat label="Stack" value="Python · TS · React" />
          <SidebarStat label="Club" value={`Man United\n(send help)`} />
          {/*
            The "send help" is in a nested span so we can style it smaller.
            Update this dynamically once you add a "now" page.
          */}
        </motion.aside>

      </div>

      {/* Scroll hint at the bottom */}
      <div className="flex justify-between items-center px-6 lg:px-10 py-3
                      border-t border-ink-primary/10 dark:border-chalk-primary/10
                      text-[11px] tracking-wider text-ink-tertiary dark:text-chalk-tertiary">
        <span className="animate-bounce inline-block">↓</span>
        <span>01 / 05 · hello</span>
      </div>
    </section>
  );
}
