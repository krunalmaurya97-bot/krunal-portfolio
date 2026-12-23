"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Database, Radio, Server, Wrench } from "lucide-react";
import { SectionHeader, SpotlightCard } from "@/components/ui/MotionPrimitives";
import { skillGroups } from "@/data/portfolio";

const icons: Record<string, typeof Server> = {
  server: Server,
  database: Database,
  radio: Radio,
  code: Code2,
  wrench: Wrench,
};

export default function Skills() {
  const [selected, setSelected] = useState<string>("All");
  const categories = ["All", ...skillGroups.map((g) => g.title)];
  const visibleGroups =
    selected === "All" ? skillGroups : skillGroups.filter((g) => g.title === selected);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="02 — Technical skills"
          title="Grouped by how I actually build"
          description="No percentage bars — they mean nothing. Every skill below is backed by production work in the case studies above."
        />

        {/* Interactive Category Filter */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          {categories.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(cat)}
                className={`relative rounded-full border px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? "border-transparent text-[var(--accent-contrast)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 z-0 rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-copper)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((g, i) => {
              const Icon = icons[g.icon] ?? Server;
              return (
                <motion.div
                  key={g.title}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -10 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  className={selected !== "All" ? "sm:col-span-2 lg:col-span-3" : ""}
                >
                  <SpotlightCard className="p-6">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-light)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                        {g.title}
                      </h3>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {g.items.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-[13px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
