# Krunal Maurya — Backend Developer Portfolio (Next.js)

Portfolio website for **Krunal Maurya**, Backend Developer (Node.js / Express.js / PHP / Laravel / CodeIgniter), Ahmedabad, India. Immediate joiner.

Built with **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion + Lucide icons**, based on deep research into what hiring managers look for in developer portfolios (layered case studies: 3-second headline for recruiters + deep technical read for engineers; no skill-percentage bars; no invented metrics).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Production

```bash
npm run build
npm run start
```

## Structure

- `src/data/portfolio.ts` — all content (profile, projects, skills, experience) in one editable file
- `src/components/` — Header, Hero (animated terminal), Projects (case studies), Skills, Experience, Contact
- `public/Krunal-Maurya-Resume.pdf` — downloadable résumé (original client PDF)
- `src/app/layout.tsx` — SEO metadata, Open Graph, JSON-LD Person schema
- `src/app/robots.ts` / `sitemap.ts` — SEO routes

## Before deploying on your own domain

Update `SITE_URL` in `src/app/layout.tsx`, `src/app/robots.ts` and `src/app/sitemap.ts` to the real domain (placeholder: https://krunalmaurya.dev).

## Editing content

Edit `src/data/portfolio.ts` only — every section reads from it. Add GitHub links there / in Hero + Contact when ready.
