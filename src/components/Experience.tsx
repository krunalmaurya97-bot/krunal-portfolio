"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Languages, MapPin } from "lucide-react";
import { SectionHeader, SpotlightCard } from "@/components/ui/MotionPrimitives";
import { education, experience, languages } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="03 — Experience & education"
          title="Four years, one company, eight-plus products"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            <SpotlightCard className="p-6 sm:p-8">
              {experience.map((job) => (
                <div key={job.company}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="flex items-center gap-2.5 font-display text-xl font-bold text-[var(--text-primary)]">
                        <Briefcase className="h-5 w-5 text-[var(--accent-primary)]" />
                        {job.role}
                      </h3>
                      <p className="mt-1 font-medium text-[var(--accent-light)]">{job.company}</p>
                    </div>
                    <div className="text-left text-sm text-[var(--text-secondary)] sm:text-right">
                      <div className="font-mono text-[var(--text-primary)]">{job.period}</div>
                      <div className="mt-1 flex items-center gap-1 sm:justify-end">
                        <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" /> {job.location}
                      </div>
                    </div>
                  </div>

                  <div className="relative mt-6 pl-5">
                    <motion.div
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute bottom-2 left-[5px] top-2 w-[2px] origin-top bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-copper)] to-[var(--border-subtle)]"
                    />
                    <ul className="space-y-3.5">
                      {job.points.map((pt, idx) => (
                        <motion.li
                          key={pt}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.35, delay: idx * 0.05 }}
                          className="relative text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span className="absolute -left-[20px] top-2 h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)] ring-4 ring-[var(--bg-card)]" />
                          {pt}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </SpotlightCard>
          </motion.div>

          <div className="space-y-5 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <SpotlightCard className="p-6">
                <h3 className="flex items-center gap-2.5 font-display font-semibold text-[var(--text-primary)]">
                  <GraduationCap className="h-5 w-5 text-[var(--accent-primary)]" /> Education
                </h3>
                <div className="mt-4 space-y-4">
                  {education.map((e) => (
                    <div key={e.title} className="border-b border-[var(--border-subtle)] pb-4 last:border-0 last:pb-0">
                      <p className="text-sm font-medium text-[var(--text-primary)]">{e.title}</p>
                      <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                        {e.org} {e.meta && <span className="text-[var(--text-muted)]">· {e.meta}</span>}
                      </p>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.16 }}
            >
              <SpotlightCard className="p-6">
                <h3 className="flex items-center gap-2.5 font-display font-semibold text-[var(--text-primary)]">
                  <Languages className="h-5 w-5 text-[var(--accent-primary)]" /> Languages
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {languages.map((l) => (
                    <span
                      key={l}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-sm text-[var(--text-primary)]"
                    >
                      {l}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Collaborates daily with frontend and QA teams on releases and production fixes.
                </p>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
