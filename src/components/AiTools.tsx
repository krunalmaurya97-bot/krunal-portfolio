"use client";

import { motion } from "framer-motion";
import { Sparkles, Zap } from "lucide-react";
import { SectionHeader, SpotlightCard } from "@/components/ui/MotionPrimitives";
import { aiTools } from "@/data/portfolio";

export default function AiTools() {
  return (
    <section id="ai-tools" aria-labelledby="ai-tools-heading" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            headingId="ai-tools-heading"
            eyebrow={
              <>
                <Sparkles className="h-3.5 w-3.5" /> AI-powered workflow
              </>
            }
            title="AI tools I build with, every day"
            description="AI doesn't replace engineering judgment — it multiplies it. These are the tools in my daily backend workflow, from agentic coding in large Laravel/Node codebases to prototyping Gemini-powered features."
          />

          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--accent-light)]">
            <Zap className="h-3.5 w-3.5" /> 6 AI tools in daily use
          </span>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {aiTools.map((tool, i) => (
            <motion.article
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="flex"
            >
              <SpotlightCard className="flex w-full flex-col p-6">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-gradient-to-br from-[var(--accent-primary)]/20 to-[var(--accent-copper)]/20 font-mono text-sm font-bold text-[var(--accent-light)]"
                    aria-hidden="true"
                  >
                    {tool.initials}
                  </span>
                  <div>
                    <h3 className="font-display font-bold leading-tight text-[var(--text-primary)]">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">{tool.vendor}</p>
                  </div>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {tool.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {tool.useFor.map((u) => (
                    <span
                      key={u}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs text-[var(--text-secondary)] transition-colors group-hover:border-[var(--border-strong)] group-hover:text-[var(--text-primary)]"
                    >
                      {u}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-dashed border-[var(--accent-border)] bg-[var(--accent-soft)] px-6 py-5"
        >
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            <strong className="font-semibold text-[var(--text-primary)]">My approach:</strong> AI for speed —
            boilerplate, search, first drafts and test cases. Human judgment for architecture, security (JWT/RBAC),
            payments and production correctness.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
