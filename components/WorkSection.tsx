"use client";
/*
  components/WorkSection.tsx
  --------------------------
  UPDATED: cards and rows now link to /work/[slug] (case study page)
  instead of the live URL. The live URL lives on the case study page itself.
*/

import { motion } from "framer-motion";
import Link from "next/link";
import { featuredProjects, listedProjects, projects, type Project } from "@/lib/projects";

// ── Featured Card ──────────────────────────────────────────────────────────
function FeaturedCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col gap-4 p-6 lg:p-7
                 border-b border-ink-primary/10 dark:border-chalk-primary/10
                 last:border-r-0 lg:border-b-0 lg:border-r
                 bg-bg-primary dark:bg-dark-primary
                 hover:bg-bg-secondary dark:hover:bg-dark-secondary
                 transition-colors duration-150 cursor-pointer"
    >
      <span className="text-[10px] font-medium tracking-wider uppercase text-accent">
        Featured · {project.num}
      </span>
      <h3 className="font-display font-extrabold text-2xl tracking-tight
                     text-ink-primary dark:text-chalk-primary leading-none">
        {project.name}
      </h3>
      <p className="text-[13px] leading-relaxed text-ink-secondary dark:text-chalk-secondary flex-1">
        {project.description}
      </p>
      <div className="flex items-center justify-between gap-3 mt-auto pt-2">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
        <span className="text-accent text-base opacity-0 translate-x-0
                         group-hover:opacity-100 group-hover:translate-x-1
                         transition-all duration-200 flex-shrink-0">
          →
        </span>
      </div>
      {/* Stretched link goes to case study, not live URL */}
      <Link
        href={`/work/${project.slug}`}
        className="absolute inset-0"
        aria-label={`Read case study: ${project.name}`}
      />
    </motion.div>
  );
}

// ── List Row ───────────────────────────────────────────────────────────────
function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group relative grid grid-cols-[40px_1fr_auto_auto_24px]
                 lg:grid-cols-[48px_1fr_160px_100px_44px]
                 items-center gap-0
                 border-b border-ink-primary/10 dark:border-chalk-primary/10
                 bg-bg-primary dark:bg-dark-primary
                 hover:bg-bg-secondary dark:hover:bg-dark-secondary
                 transition-colors duration-150 cursor-pointer"
    >
      <span className="text-[11px] tabular-nums text-ink-tertiary dark:text-chalk-tertiary
                       px-4 lg:px-6 py-5 group-hover:text-accent transition-colors duration-150">
        {project.num}
      </span>
      <div className="px-4 py-5">
        <p className="font-display font-extrabold text-[17px] tracking-tight
                      text-ink-primary dark:text-chalk-primary leading-none mb-1">
          {project.name}
        </p>
        <p className="text-[12px] text-ink-secondary dark:text-chalk-secondary leading-snug hidden sm:block">
          {project.description}
        </p>
      </div>
      <div className="hidden lg:flex flex-col gap-1 px-4 py-5">
        {project.tags.slice(0, 2).map((tag) => (
          <span key={tag} className="tag w-fit">{tag}</span>
        ))}
      </div>
      <span className="text-[13px] text-ink-tertiary dark:text-chalk-tertiary px-4 py-5">
        {project.year}
      </span>
      <span className="text-accent text-sm opacity-0 translate-x-0
                       group-hover:opacity-100 group-hover:translate-x-1
                       transition-all duration-200 pr-4">
        →
      </span>
      <Link
        href={`/work/${project.slug}`}
        className="absolute inset-0"
        aria-label={`Read case study: ${project.name}`}
      />
    </motion.div>
  );
}

// ── Main Section ───────────────────────────────────────────────────────────
export default function WorkSection() {
  return (
    <section id="work" className="border-b border-ink-primary/10 dark:border-chalk-primary/10">
      <div className="flex justify-between items-end px-6 lg:px-10 py-9 lg:py-12
                      border-b border-ink-primary/10 dark:border-chalk-primary/10">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display font-extrabold text-5xl lg:text-6xl
                     tracking-tighter leading-[0.95]
                     text-ink-primary dark:text-chalk-primary"
        >
          Selected<br />work<span className="text-accent">.</span>
        </motion.h2>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="text-[12px] tracking-wider uppercase text-ink-tertiary dark:text-chalk-tertiary pb-1"
        >
          {projects.length} projects
        </motion.span>
      </div>

      {featuredProjects.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2
                        border-b border-ink-primary/10 dark:border-chalk-primary/10">
          {featuredProjects.map((project, i) => (
            <FeaturedCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      )}

      {listedProjects.length > 0 && (
        <div>
          {listedProjects.map((project, i) => (
            <ProjectRow key={project.slug} project={project} index={i} />
          ))}
        </div>
      )}

      <div className="flex justify-between items-center px-6 lg:px-10 py-3
                      text-[11px] tracking-wider text-ink-tertiary dark:text-chalk-tertiary">
        <span>02 / 05 · work</span>
        <Link
          href="/work"
          className="text-[12px] text-ink-secondary dark:text-chalk-secondary
                     hover:text-accent transition-colors duration-150 flex items-center gap-1.5"
        >
          view all projects →
        </Link>
      </div>
    </section>
  );
}
