"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, Mail, MapPin, Terminal as TerminalIcon } from "lucide-react";
import LinkedInIcon from "@/components/LinkedInIcon";
import { MagneticButton } from "@/components/ui/MotionPrimitives";
import { profile, stats } from "@/data/portfolio";

const marqueeItems = [
  "Node.js",
  "Express.js",
  "PHP",
  "Laravel",
  "CodeIgniter",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Redis",
  "Socket.IO",
  "Sequelize ORM",
  "JWT + RBAC",
  "Mastercard Gateway",
  "Firebase Push",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  return (
    <section id="top" className="bg-architectural-grid relative overflow-hidden pt-28 pb-10 sm:pt-36 sm:pb-14">
      {/* Ambient Obsidian & Copper Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/3 h-[28rem] w-[42rem] -translate-x-1/2 rounded-full bg-[var(--accent-primary)]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 right-0 h-80 w-80 rounded-full bg-[var(--accent-copper)]/10 blur-[110px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-light)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.availability} · {profile.location}
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mt-6 font-display text-4xl font-bold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.75rem]"
          >
            {profile.name}
            <span className="mt-2 block bg-gradient-to-r from-[var(--accent-light)] via-[var(--accent-primary)] to-[var(--accent-copper)] bg-clip-text text-transparent">
              {profile.role}
            </span>
          </motion.h1>

          <motion.div
            variants={itemVariants}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] sm:text-[13px]"
          >
            <TerminalIcon className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>{profile.stackLine}</span>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {profile.headline}
          </motion.p>

          <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton>
              <a
                href="/Krunal-Maurya-Resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-copper)] px-6 py-3 text-sm font-semibold text-[var(--accent-contrast)] shadow-lg shadow-amber-500/15 transition hover:brightness-110"
              >
                <Download className="h-4 w-4" /> Download resume
              </a>
            </MagneticButton>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition hover:border-[var(--accent-border)] hover:text-[var(--accent-light)]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition hover:border-[var(--accent-border)] hover:text-[var(--accent-light)]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-6 flex items-center gap-2 text-sm text-[var(--text-muted)]"
          >
            <MapPin className="h-4 w-4 text-[var(--accent-primary)]" />
            <span>
              {profile.location} · {profile.experience} experience
            </span>
          </motion.p>
        </motion.div>

        {/* Right Portrait Showcase + Bento Stats */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            {/* Ambient Frame Glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[var(--accent-primary)]/30 via-transparent to-[var(--accent-copper)]/25 opacity-70 blur-xl"
            />

            <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-2.5 shadow-2xl shadow-black/40">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[var(--bg-elevated)]">
                <Image
                  src="/krunal-portrait.jpg"
                  alt="Krunal Maurya — Backend Developer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                />

                {/* Floating Identity Tag */}
                <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="font-display text-sm font-semibold text-white">{profile.name}</p>
                    <p className="font-mono text-[11px] text-amber-300">
                      {profile.role} · {profile.experience}
                    </p>
                  </div>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-400/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                    READY
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats Bento Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.3 }}
        className="relative mx-auto mt-12 max-w-6xl px-5"
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-4 transition hover:border-[var(--accent-border)]"
            >
              <div className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs leading-snug text-[var(--text-secondary)]">{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Infinite Tech Stack Marquee */}
      <div className="relative mt-14 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 py-3.5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--bg-canvas)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--bg-canvas)] to-transparent" />
        <div className="overflow-hidden">
          <div className="animate-marquee items-center gap-8">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
