# Project Context & AI Agent Guidelines

> **Read this file completely before making any changes.**
> This repository is **Krunal Maurya's Backend Developer Portfolio** built with Next.js (App Router). Every design, typography, content, and layout choice below is intentional and approved by the owner. **Only modify what the user explicitly asks to change—preserve everything else.**

---

## 1. Strict Rules for AI Agents

1. **Do NOT alter or invent portfolio data** in `src/data/portfolio.ts` (personal details, experience, metrics, project descriptions, highlights, tradeoffs, skills, AI tools, education, languages) unless explicitly asked.
2. **Do NOT change the color palette, theme system, or font families** unless explicitly requested.
3. **Do NOT re-add removed UI elements**, specifically:
   - Do **not** add a Resume button back into `Header.tsx`.
   - Do **not** add an "Explore case studies" button or "Immediate Joiner" badge back into `Hero.tsx`.
   - Do **not** add text/status overlays back onto the portrait image in `Hero.tsx`.
   - Do **not** add category chips (e.g., `Agentic coding`, `AI code editor`) or a "My approach" banner back into `AiTools.tsx`.
   - Do **not** re-introduce a two-tier eyebrow + title above section headings; keep the single numbered `SectionHeader` (`01 —` through `05 —`).
4. **Do NOT replace photorealistic project images** in `public/projects/` with generic dark CGI/3D renders or broken placeholders.
5. **Respect `AGENTS.md` Next.js rules** (Next.js `16.5.3` + React `19.3.1` + Turbopack).
6. **Always verify** with `npm run lint` and `npm run build` after making code changes.

---

## 2. Tech Stack

- **Framework:** Next.js `16.5.3` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`)
- **UI Library:** React `19.3.1` + TypeScript `^5`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) + CSS custom properties in `src/app/globals.css`
- **Animations:** `framer-motion` `^15.0.3`
- **Icons:** `lucide-react` `^1.96.0` (plus custom `src/components/LinkedInIcon.tsx`)

---

## 3. Design System (Colors & Typography)

### Theme Variables (`src/app/globals.css` + `src/components/ThemeToggle.tsx`)
Follows the user's system `prefers-color-scheme` by default (Light OS → `light`, Dark OS → `dark`), with manual toggle override persisted in `localStorage` under `"portfolio-theme"`:
- **Dark (Obsidian & Burnished Amber):** `--bg-canvas: #09090b`, `--bg-surface: #101014`, `--bg-card: #141419`, `--accent-primary: #f59e0b`, `--accent-copper: #ea580c`, `--text-primary: #fafafa`
- **Light (Warm Alabaster & Ink):** `--bg-canvas: #faf8f5`, `--bg-surface: #f2efe9`, `--bg-card: #ffffff`, `--accent-primary: #d97706`, `--accent-copper: #c2410c`, `--text-primary: #18181b`

### Fonts (`src/app/layout.tsx` & `src/app/globals.css`)
- `--font-display`: **Syne** (`600`, `700`, `800`) — used for `h1`, `h2`, `h3`, `.font-display`
- `--font-sans`: **Plus Jakarta Sans** (`400`, `500`, `600`, `700`) — body text
- `--font-mono`: **JetBrains Mono** (`400`, `500`, `600`) — stack lines, badges, tags
- `--font-metric`: **Outfit** (`600`, `700`) — numeric stats (`4y 10m`, `8+`, `2`, `4`) and section numbers (`01 —` .. `05 —`) with `tabular-nums`

---

## 4. Architecture & Section Order

The page renders in this exact order (`src/app/page.tsx`):

1. **`Header`** (`src/components/Header.tsx`)
   - Floating glassmorphic bar on scroll with `IntersectionObserver` active-section pill (`layoutId="nav-active-pill"`), `ThemeToggle`, and mobile drawer.
   - Nav links: `Projects`, `Skills`, `Experience`, `AI Tools`, `Contact`. (No Resume button.)
2. **`Hero`** (`src/components/Hero.tsx`)
   - Left: Name (`Krunal Maurya`), role (`Backend Developer`), stack line, headline, `Download resume` CTA (`/Krunal-Maurya-Resume.pdf`), LinkedIn & Email icon links, location + experience.
   - Right: Clean studio suit portrait (`/krunal-portrait.jpg`) with no text overlay.
   - Below: 4-card stats strip (`Outfit` font) + infinite tech-stack marquee.
3. **`01 — Featured projects`** (`src/components/Projects.tsx`)
   - 2-column grid of `SpotlightCard`s with `Full case studies` / `Hard decisions` segmented switcher (`layoutId="project-view-pill"`).
   - Each card displays a framed 16:9 editorial photograph (`p-3.5 pb-0`, `rounded-xl`) and `codename · title`:
     - **SwiftRide** (`Ride Booking & Live Tracking`) → `/projects/swiftride-photo.jpg`
     - **CraveDash** (`Food Delivery Platform`) → `/projects/cravedash-photo.jpg`
     - **StayGrid** (`Hotel Management System`) → `/projects/staygrid-photo.jpg`
     - **BidPulse** (`Auction Management System`) → `/projects/bidpulse-photo.jpg`
   - Bottom `additionalExposure` banner.
4. **`02 — Technical skills`** (`src/components/Skills.tsx`)
   - Interactive category filter (`All` + `skillGroups` titles) with `layoutId="skills-filter-pill"` and `AnimatePresence`.
5. **`03 — Experience & education`** (`src/components/Experience.tsx`)
   - Animated vertical timeline (`scaleY` scroll-draw) for Hyperlink Infosystem Ltd + Education and Languages cards.
6. **`04 — AI-powered workflow`** (`src/components/AiTools.tsx`)
   - 3-column `SpotlightCard` grid of the 6 daily AI tools (with monogram badge, vendor, description, `useFor` tags).
7. **`05 — Contact`** (`src/components/Contact.tsx`)
   - Direct contact links (Email, one-click Copy Email, Phone, LinkedIn, `Download resume (PDF)`), mailto form, and footer with Back to top link.

---

## 5. Key Files & Assets

- `src/app/layout.tsx` — Fonts, metadata, JSON-LD, `MotionProvider`, `ScrollProgressBar`, theme pre-hydration script
- `src/app/globals.css` — Theme CSS tokens, architectural grid, marquee animation
- `src/app/page.tsx` — Section composition & order
- `src/components/ui/MotionPrimitives.tsx` — `MotionProvider`, `ScrollProgressBar`, `SpotlightCard`, `MagneticButton`, `SectionHeader`
- `src/components/ThemeToggle.tsx` — `useSyncExternalStore`-based dark/light switcher (avoids React 19 `set-state-in-effect` lint error)
- `src/data/portfolio.ts` — Single source of truth for all portfolio content
- `public/krunal-portrait.jpg` — Professional suit portrait
- `public/projects/*-photo.jpg` — Photorealistic 16:9 project case study photos
- `public/Krunal-Maurya-Resume.pdf` — Downloadable resume PDF

---

## 6. Commands

```bash
npm run dev     # Start local dev server
npm run lint    # ESLint check (must pass with 0 errors)
npm run build   # Production build + TypeScript check (requires network for Google Fonts)
```

