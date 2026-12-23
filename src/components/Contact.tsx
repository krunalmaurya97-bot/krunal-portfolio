"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  Briefcase,
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  Mail,
  Phone,
} from "lucide-react";
import LinkedInIcon from "@/components/LinkedInIcon";
import { MagneticButton, SectionHeader, SpotlightCard } from "@/components/ui/MotionPrimitives";
import { profile } from "@/data/portfolio";

const roleOptions = ["Node.js Backend", "PHP / Laravel", "Full-Stack", "Backend Lead", "Other"];
const workModeOptions = ["Remote", "Hybrid", "On-site"];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    role: roleOptions[0],
    workMode: workModeOptions[0],
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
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

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      company: "",
      role: roleOptions[0],
      workMode: workModeOptions[0],
      message: "",
      website: "",
    });
    setStatus("idle");
    setErrorMsg("");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/shortlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company,
          role: form.role,
          workMode: form.workMode,
          message: form.message,
          website: form.website,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Could not send right now. Please try emailing directly.");
        return;
      }

      setStatus("sent");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again or email directly.");
    }
  };

  const mailtoFallbackHref = () => {
    const subject = encodeURIComponent(
      `HR Shortlist: ${form.company || "Company"} — ${form.role}`
    );
    const body = encodeURIComponent(
      `Company: ${form.company}\nRole: ${form.role}\nWork Mode: ${form.workMode}\nNotes: ${form.message}\n\n— ${form.name} (${form.email})`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const inputCls =
    "w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition focus:border-[var(--accent-primary)]";

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 py-14 sm:py-16"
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
              number="05"
              title="Contact"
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
              <div>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  Shortlist for a role
                </h3>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  Delivered directly to Krunal&apos;s inbox.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-6 text-center"
                  >
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--accent-primary)]" />
                    <h4 className="mt-3 font-display text-lg font-bold text-[var(--text-primary)]">
                      Shortlist received!
                    </h4>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                      Thank you{form.name ? `, ${form.name}` : ""}. Krunal has received your details in his inbox and
                      will respond shortly.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)]"
                    >
                      Submit another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="shortlist-form"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={submit}
                    className="mt-5 space-y-4"
                  >
                    {/* Honeypot field for spam protection */}
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => setForm({ ...form, website: e.target.value })}
                      className="hidden"
                      aria-hidden="true"
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                        >
                          HR / Recruiter name
                        </label>
                        <input
                          id="contact-name"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your name"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                        >
                          Work email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@company.com"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                      >
                        Company name
                      </label>
                      <input
                        id="contact-company"
                        required
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Company / Hiring organization"
                        className={inputCls}
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-role"
                          className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                        >
                          Role / Stack
                        </label>
                        <select
                          id="contact-role"
                          value={form.role}
                          onChange={(e) => setForm({ ...form, role: e.target.value })}
                          className={inputCls}
                        >
                          {roleOptions.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="contact-workmode"
                          className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                        >
                          Work mode
                        </label>
                        <select
                          id="contact-workmode"
                          value={form.workMode}
                          onChange={(e) => setForm({ ...form, workMode: e.target.value })}
                          className={inputCls}
                        >
                          {workModeOptions.map((w) => (
                            <option key={w} value={w}>
                              {w}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                      >
                        Interview slot / role notes (optional)
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Share JD link, interview availability, or compensation range..."
                        className={inputCls}
                      />
                    </div>

                    {status === "error" && (
                      <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-400">
                        <p>{errorMsg}</p>
                        <a
                          href={mailtoFallbackHref()}
                          className="mt-1.5 inline-block font-semibold underline hover:text-rose-300"
                        >
                          Send via your email app instead →
                        </a>
                      </div>
                    )}

                    <MagneticButton className="w-full">
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-copper)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition hover:brightness-110 disabled:opacity-60"
                      >
                        {status === "submitting" ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                          </>
                        ) : (
                          <>
                            <Briefcase className="h-4 w-4" /> Send shortlist to Krunal
                          </>
                        )}
                      </button>
                    </MagneticButton>
                  </motion.form>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>

      <footer className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] px-5 pt-6 text-sm text-[var(--text-muted)]">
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
