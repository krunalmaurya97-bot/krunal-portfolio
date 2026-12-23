"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, CheckCircle2, Copy, Download, Mail, Phone } from "lucide-react";
import LinkedInIcon from "@/components/LinkedInIcon";
import { MagneticButton, SectionHeader, SpotlightCard } from "@/components/ui/MotionPrimitives";
import { profile } from "@/data/portfolio";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputCls =
    "w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition focus:border-[var(--accent-primary)]";

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeader
              eyebrow="04 — Contact"
              title="Let's build your next backend"
              description="Available for immediate joining. Reach out for backend roles in Node.js or PHP/Laravel, or to discuss a project — I usually reply within a day."
            />

            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3.5 text-sm text-[var(--text-primary)] transition hover:border-[var(--accent-border)]"
              >
                <Mail className="h-5 w-5 shrink-0 text-[var(--accent-primary)]" /> {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="flex w-full items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3.5 text-left text-sm text-[var(--text-primary)] transition hover:border-[var(--accent-border)]"
              >
                {copied ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                ) : (
                  <Copy className="h-5 w-5 shrink-0 text-[var(--accent-primary)]" />
                )}
                {copied ? "Email copied to clipboard" : "Copy email address"}
              </button>
              <a
                href={profile.phoneHref}
                className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3.5 text-sm text-[var(--text-primary)] transition hover:border-[var(--accent-border)]"
              >
                <Phone className="h-5 w-5 shrink-0 text-[var(--accent-primary)]" /> {profile.phone}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3.5 text-sm text-[var(--text-primary)] transition hover:border-[var(--accent-border)]"
              >
                <LinkedInIcon className="h-5 w-5 shrink-0 text-[var(--accent-primary)]" />{" "}
                linkedin.com/in/krunal-maurya-781a15224
              </a>
              <a
                href="/Krunal-Maurya-Resume.pdf"
                download
                className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-copper)] px-4 py-3.5 text-sm font-semibold text-[var(--accent-contrast)] shadow-md shadow-amber-500/10 transition hover:brightness-110"
              >
                <Download className="h-5 w-5 shrink-0" /> Download resume (PDF)
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <SpotlightCard className="h-fit p-6 sm:p-8">
              <form onSubmit={submit}>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">Send a message</h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Opens your email app addressed to Krunal — no backend needed.
                </p>
                <div className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">
                      Your name
                    </label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Recruiter / hiring manager"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">
                      Your email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Hi Krunal, we'd like to discuss…"
                      className={inputCls}
                    />
                  </div>
                  <MagneticButton className="w-full">
                    <button
                      type="submit"
                      className="w-full rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-copper)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition hover:brightness-110"
                    >
                      {sent ? "Opening your email app…" : "Send via email"}
                    </button>
                  </MagneticButton>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>

      <footer className="mx-auto mt-16 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] px-5 pt-8 text-sm text-[var(--text-muted)]">
        <p>© 2026 Krunal Maurya · Backend Developer · Ahmedabad, India</p>
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-[var(--text-secondary)] transition hover:text-[var(--accent-light)]"
        >
          Back to top <ArrowUp className="h-4 w-4" />
        </a>
      </footer>
    </section>
  );
}
