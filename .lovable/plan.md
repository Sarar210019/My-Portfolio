# Portfolio Site Plan — Md. Shihab Sarar

A single-page, dark, modern, lite portfolio for job applications. Built on the existing TanStack Start + Tailwind v4 stack — no backend needed.

## Design direction

- **Palette (Midnight Indigo):** bg `#0a0a1a`, surface `#141432`, deep `#1e1e5a`, accent `#4f46e5`, plus soft muted text.
- **Type:** JetBrains Mono for headings/labels, Work Sans for body (via @fontsource).
- **Vibe:** terminal-meets-product-design. Subtle grid background, mono section labels like `// 02 — projects`, soft indigo glows, restrained motion (fade/slide on scroll, hover lift on cards). Lite: no heavy libs, no images beyond a single avatar/initials block.

## Sections (single page, smooth scroll)

1. **Hero** — Name, role ("CSE Graduate · Full-Stack Developer"), one-line pitch from CV summary, CTAs: View Projects, Download CV, location + email.
2. **About** — Short bio built from CV summary; quick facts (BRAC University, Graduated Jun 2026, Dhaka).
3. **Skills** — Grouped chips: Languages, Web, Databases, Tools, Competencies.
4. **Projects** — 4 cards from CV: Medzy, 3D Space Shooter, Brain Tumor MRI Segmentation, Depression Severity Predictor. Each: title, description, tech tags, GitHub link placeholder.
5. **Experience** — Timeline: BRAC EDF (Asst. Director), GAO Tek (Team Leader), Josephite Math Club.
6. **Education** — BRAC University, SJS HSC, Gaibandha SSC.
7. **Contact** — Links only: email, phone, LinkedIn, GitHub. No form.
8. **Footer** — Minimal, copyright + back-to-top.

Sticky top nav with anchor links + active-section highlight; mobile hamburger.

## Technical details

- Routes: keep `src/routes/index.tsx` as the single page; update `__root.tsx` head with proper title/description/OG (`Md. Shihab Sarar — Full-Stack Developer`).
- Styling: extend `src/styles.css` `@theme` with indigo tokens, gradients, glow shadow. All colors via semantic tokens.
- Fonts: `bun add @fontsource/jetbrains-mono @fontsource/work-sans`, import in `src/start.ts`, register `--font-display` / `--font-sans` in `@theme`.
- Components: small focused components per section under `src/components/portfolio/`. Use existing shadcn Button/Badge/Card.
- CV download: place PDF in `public/` and link from hero.
- Motion: lightweight CSS transitions + IntersectionObserver-based reveal hook (no Framer Motion needed to stay lite).
- SEO: single H1 in hero, semantic `<section>` per block, alt text, meta + JSON-LD Person schema.
- Responsive, accessible, dark-only.

## Open items I'll use placeholders for (you can fill in later)

- GitHub repo URLs for each project (CV shows "Github" but no URLs).
- LinkedIn URL (CV shows handle `md-shihab-sarar`).
- CV PDF: I'll wire up the download link to the uploaded file.
