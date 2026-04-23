"use client";
/*
  components/about/ContactStrip.tsx
  -----------------------------------
  A clean contact section at the bottom of the About page.

  Layout: big "Say hello." heading left, contact links right.
  Each link shows the platform label and the actual handle/address.

  This is not a contact form — it's a direct links panel.
  Forms add friction. Direct links are friendlier.
*/

import { motion } from "framer-motion";
import { contactLinks } from "@/lib/about";

export default function ContactStrip() {
  return (
    <section className="border-b border-ink-primary/10 dark:border-chalk-primary/10">

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">

        {/* LEFT: Heading */}
        <div className="p-6 lg:p-10
                        border-b lg:border-b-0 lg:border-r
                        border-ink-primary/10 dark:border-chalk-primary/10">
          <p className="text-[11px] tracking-wider uppercase
                        text-ink-tertiary dark:text-chalk-tertiary mb-4">
            Contact
          </p>
          <h2 className="font-display font-extrabold text-4xl lg:text-5xl
                         tracking-tighter leading-[0.95]
                         text-ink-primary dark:text-chalk-primary">
            Say
            <br />
            hello<span className="text-accent">.</span>
          </h2>
          <p className="text-[13px] text-ink-secondary dark:text-chalk-secondary
                        mt-4 leading-relaxed max-w-[200px]">
            Open to work, collaboration, and strong United takes.
          </p>
        </div>

        {/* RIGHT: Contact links */}
        <div className="flex flex-col">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.08 }}
              className="group flex items-center justify-between
                         px-6 lg:px-10 py-5
                         border-b border-ink-primary/10 dark:border-chalk-primary/10
                         last:border-b-0
                         hover:bg-bg-secondary dark:hover:bg-dark-secondary
                         transition-colors duration-150"
            >
              <div className="flex flex-col gap-0.5">
                {/* Platform label */}
                <span className="text-[10px] tracking-wider uppercase
                                 text-ink-tertiary dark:text-chalk-tertiary">
                  {link.label}
                </span>
                {/* Handle / address */}
                <span className="text-[15px] font-medium
                                 text-ink-primary dark:text-chalk-primary">
                  {link.value}
                </span>
              </div>

              {/* Arrow — appears on hover */}
              <span className="text-accent opacity-0 translate-x-0
                               group-hover:opacity-100 group-hover:translate-x-1
                               transition-all duration-200 text-base">
                →
              </span>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Page footer bar */}
      <div className="flex justify-between items-center
                      px-6 lg:px-10 py-3
                      border-t border-ink-primary/10 dark:border-chalk-primary/10
                      text-[11px] tracking-wider text-ink-tertiary dark:text-chalk-tertiary">
        <span>mdsaminalam.com</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </section>
  );
}
