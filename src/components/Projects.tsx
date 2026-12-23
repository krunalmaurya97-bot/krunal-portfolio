"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, GitBranch, Layers, Lightbulb, User } from "lucide-react";
import { SectionHeader, SpotlightCard } from "@/components/ui/MotionPrimitives";
import { additionalExposure, projects } from "@/data/portfolio";

type ViewMode = "full" | "decisions";

const accentBars = [
  "from-amber-400 to-orange-500",
  "from-orange-400 to-rose-500",
  "from-amber-300 to-yellow-500",
  "from-rose-400 to-amber-500",
];

export default function Projects() {
  const [viewMode, setViewMode] = useState<ViewMode>("full");

  return (
    <section id="projects" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            number="01"
            title="Featured projects"
            description="Recruiters scan the headline. Engineers read the decision underneath. Both layers are here — no invented metrics, just the tradeoffs that actually shaped these systems."
          />

          <div
            role="tablist"
            aria-label="Project detail mode"
            className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1"
          >
            {[
              { id: "full" as const, label: "Full case studies" },
              { id: "decisions" as const, label: "Hard decisions" },
            ].map((tab) => {
              const active = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewMode(tab.id)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    active ? "text-[var(--accent-contrast)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-view-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 z-0 rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-copper)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex"
            >
              <SpotlightCard className="flex w-full flex-col overflow-hidden">
                <div className="p-3.5 pb-0">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                    <Image
                      src={p.image}
                      alt={`${p.codename} — ${p.title}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
                    />
                    <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-white/20 bg-black/55 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-amber-300 backdrop-blur-md">
                        {p.domain}
                      </span>
                      <span className="font-mono text-xs font-semibold text-white/90">0{i + 1}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 pt-5 sm:p-8 sm:pt-6">
                  <div className="flex items-center gap-3">
                    <div className={`h-1.5 w-10 rounded-full bg-gradient-to-r ${accentBars[i % accentBars.length]}`} />
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-light)]">
                      {p.codename}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                    {p.codename} <span className="font-sans text-base font-medium text-[var(--text-secondary)]">· {p.title}</span>
                  </h3>
                  <p className="mt-2 text-[15px] font-medium leading-relaxed text-[var(--text-primary)]/90">
                    {p.headline}
                  </p>

                <AnimatePresence mode="wait" initial={false}>
                  {viewMode === "full" ? (
                    <motion.div
                      key="full"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="flex flex-1 flex-col"
                    >
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{p.summary}</p>

                      <p className="mt-4 flex items-start gap-2 text-sm text-[var(--text-primary)]/85">
                        <User className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                        <span>{p.role}</span>
                      </p>

                      <ul className="mt-4 space-y-2">
                        {p.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 p-4">
                        <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-light)]">
                          <Lightbulb className="h-3.5 w-3.5" /> The hard decision
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{p.tradeoff}</p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="decisions"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="mt-4 flex flex-1 flex-col justify-between rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-5"
                    >
                      <div>
                        <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-light)]">
                          <Layers className="h-4 w-4" /> Architecture & tradeoff
                        </p>
                        <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-primary)]">{p.tradeoff}</p>
                      </div>
                      <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-secondary)]">
                        {p.role}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors group-hover:border-[var(--border-strong)] group-hover:text-[var(--text-primary)]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/70 px-6 py-5"
        >
          <GitBranch className="h-5 w-5 shrink-0 text-[var(--accent-primary)]" />
          <span className="text-sm text-[var(--text-secondary)]">
            <strong className="font-semibold text-[var(--text-primary)]">Additional project exposure:</strong>{" "}
            {additionalExposure.join(" · ")} — plus 8+ client projects at Hyperlink Infosystem.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
