# Portfolio Redesign (Interview Edition) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the template-looking freelance site with a light, sheet-style
job-interview portfolio whose projects open in a full-screen view with
readable full-width screenshots.

**Architecture:** One React page (Intro, Projects, Experience, Skills and
credentials, Contact) plus a `ProjectView` overlay driven by the URL hash
`#/project/<id>`. Content stays in `src/data/portfolio-data.ts`, trimmed to
what the new page uses. Screenshots are converted once to WebP with known
dimensions.

**Tech Stack:** Vite 8, React 19, TypeScript, Tailwind 4, @fontsource
(Newsreader, IBM Plex Sans, IBM Plex Mono), Python Pillow (one-off image
conversion), Playwright (pre-installed, e2e checks).

**Spec:** `docs/superpowers/specs/2026-12-15-portfolio-redesign-design.md`

## Global Constraints

- Vite `base` stays `/nikhil/`; every asset URL goes through `getAssetUrl()`.
- Colours: paper `#F3F0E8`, ink `#16150F`, muted `#6B675C`, rule `#D8D3C6`,
  accent `#E4572E`. No gradients, glows, glass, or gradient text.
- Fonts: Newsreader (headings), IBM Plex Sans (body), IBM Plex Mono (labels,
  numbers, codes, dates), self-hosted via @fontsource. No Google Fonts link.
- No pricing, testimonials, services, why-me, process, workflow form,
  WhatsApp sales CTA, availability line, 3D, tilt or animated diagrams.
- No new factual claims; reuse existing text and numbers, shorten only.
- Motion: short fades only, disabled under `prefers-reduced-motion`.
- `public/screenshots/` and `Project Screenshots/` are not touched.
- Commits end with the session's Co-Authored-By / Claude-Session lines.

## Review Focus

1. Deep link opened cold (`/nikhil/#/project/paint-aging-analytics` in a new
   tab) shows that project, and Close returns to the home page, not a blank
   page. Pinned in Task 4.
2. Unknown project id in the hash (`#/project/nope`) shows the home page, no
   crash. Pinned in Task 4.
3. Very tall screenshot (vin_production_plan, 1920x7707) renders at full
   column width and the overlay scrolls through it; nothing is clipped to the
   viewport height. Pinned in Task 4.
4. Phone width 390: no horizontal page scroll on home or project view; the
   Problem/Built/Result columns stack. Pinned in Task 5.
5. Browser Back from a project view closes it (hash history), and the home
   page keeps its scroll position. Pinned in Task 4.

---

### Task 1: Screenshot conversion and trimmed content

**Files:**
- Create: `scripts/convert_screenshots.py`
- Create: `public/projects/full/*.webp`, `public/projects/cards/*.webp`
- Delete: `public/projects/full/*.png`, `public/projects/cards/*.png`,
  `public/projects/thumbs/` (only those three folders)
- Modify: `src/data/portfolio-data.ts`
- Test: `tests/data-check.mjs`

**Interfaces:**
- Produces (in `src/data/portfolio-data.ts`):
  - `getAssetUrl(path: string): string` (unchanged)
  - `interface Screenshot { id: string; title: string; caption: string; src: string; card: string; width: number; height: number }`
  - `interface Project { id: string; number: string; title: string; tagline: string; appUrl?: string; problem: string; solution: string; keyFeatures: string[]; businessOutcome: string; metrics: Record<string,string>; technologies: string[]; screenshots: Screenshot[] }`
  - `interface Experience` (existing experience item shape)
  - `export const profile` = `{ name, roleTitle, headline, intro, location, email, phone, linkedin, github, heroMetrics: {value,label}[], award: {title,date,description} }`
  - `export const projects: Project[]` (6, current order)
  - `export const experience: Experience[]`, `education`, `certifications`, `skills: Record<string,string[]>`

- [ ] **Step 1: Write `tests/data-check.mjs`**: imports nothing from TS;
  reads `src/data/portfolio-data.ts` as text, extracts every
  `getAssetUrl("...")` path, and asserts each file exists under `public/`.
  Also asserts the text does not contain `testimonials`, `pricingTiers`,
  `whatsapp` (case-insensitive) or `.png"`. Exit 1 with the failing items
  listed.
- [ ] **Step 2: Run** `node tests/data-check.mjs`. Expected: FAIL (png paths,
  testimonials present).
- [ ] **Step 3: Write `scripts/convert_screenshots.py`**: for each PNG in
  `public/projects/full/` except `vin_production_plan_fleet.png`, write
  `full/<name>.webp` (keep 1920 width, quality 82, method 6) and
  `cards/<name>.webp` (top 1920x1200 crop resized to 960x600, quality 80);
  print `name width height` per image. Run it with `python3 -I`, then delete
  the PNGs in `full/`, `cards/` and the `thumbs/` folder.
- [ ] **Step 4: Rewrite `src/data/portfolio-data.ts`** to the Interfaces
  above. Keep all existing project, experience, education, certification,
  award and skills text. Drop every other export and the icon map.
  `profile.headline` is a first-person employer-facing version of the
  positioning line (e.g. "I plan vehicle production, and I build the tools my
  planning team uses every shift."). `heroMetrics` keep the four existing
  values with short labels. Project 03 (`shortage-float-tracker`) screenshots:
  `float_reports_portal_main` first, then `vin_dashboard_shortage`. Width and
  height come from the script output.
- [ ] **Step 5: Run** `node tests/data-check.mjs`. Expected: `OK`.
- [ ] **Step 6: Commit** data file, script, test, and image changes.

### Task 2: Design tokens, fonts, page shell

**Files:**
- Modify: `package.json` (add `@fontsource/newsreader`,
  `@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-mono`; remove `three`,
  `@react-three/fiber`, `@react-three/drei`, `@types/three`, `gsap`,
  `@gsap/react`, `framer-motion`; add script `"test:e2e": "node tests/e2e.mjs"`)
- Rewrite: `src/index.css`, `src/App.tsx`, `index.html`
- Create: `src/components/Header.tsx`, `src/components/Footer.tsx`
- Delete: everything else under `src/components/` and `src/assets/`

**Interfaces:**
- Produces Tailwind theme tokens: `bg-paper text-ink text-muted border-rule
  text-accent`, `font-serif font-sans font-mono`.
- `App` renders `<Header/>`, `<main>` with section ids `top`, `projects`,
  `experience`, `skills`, `contact`, then `<Footer/>`.

- [ ] **Step 1: Install/remove packages** with `npm install` / `npm uninstall`.
- [ ] **Step 2: Rewrite `src/index.css`**: `@import "tailwindcss"`, @fontsource
  imports (Newsreader 400/500 + italic 400, Plex Sans 400/500/600, Plex Mono
  400/500), `@theme` with the Global Constraints colours and fonts, base
  `body` paper/ink, `::selection` accent, `.rule` hairline helper,
  reduced-motion rule.
- [ ] **Step 3: Header**: name in mono caps left, anchor links right
  (Projects, Experience, Skills, Contact), hairline bottom rule, sticky with
  paper background. Footer: name, year, "Pune, India", back-to-top.
- [ ] **Step 4: `index.html`**: remove Google Fonts preconnects and keyword
  meta; title `Nikhil Waradkar — PPC & SCM Professional | Python & Streamlit
  Tools`; description from `profile.intro`; theme-color `#F3F0E8`; JSON-LD
  `@type: Person` with name, jobTitle, address, email, sameAs; no priceRange.
- [ ] **Step 5: Run** `npm run build`. Expected: success, no TS errors.
- [ ] **Step 6: Commit.**

### Task 3: Home page sections

**Files:**
- Create: `src/components/Intro.tsx`, `src/components/ProjectList.tsx`,
  `src/components/ExperienceTimeline.tsx`, `src/components/Skills.tsx`,
  `src/components/Contact.tsx`, `src/components/Section.tsx`
- Modify: `src/App.tsx`
- Test: `tests/e2e.mjs`

**Interfaces:**
- Consumes: `profile`, `projects`, `experience`, `education`,
  `certifications`, `skills` from Task 1.
- `Section({ id, label, children })`: 12-col grid; mono label in cols 1–3,
  content in cols 4–12 on desktop; stacked on mobile; hairline top rule.
- `ProjectList` renders one `<a href="#/project/<id>" data-testid="project-card">`
  per project: big serif number, title, tagline, app domain and up to 4
  technologies in mono, card image (`loading="lazy"`, `object-top`, framed in
  ink with a domain bar), "Open project →".

- [ ] **Step 1: Write `tests/e2e.mjs`**: starts `vite preview --port 4174`
  as a child process, waits for it, runs checks with Playwright chromium,
  kills the server, exits non-zero on any failure, prints each check name
  with PASS/FAIL. Home checks: page title contains "Nikhil Waradkar";
  exactly 6 `[data-testid=project-card]`; sections `#projects`,
  `#experience`, `#skills`, `#contact` exist; body text contains none of
  "Pricing", "Testimonial", "WhatsApp"; no console errors; every `img` that
  has loaded has `naturalWidth > 0`.
- [ ] **Step 2: Run** `npm run build && npm run test:e2e`. Expected: FAIL
  (no project cards).
- [ ] **Step 3: Build the five components** to the layout in the spec's page
  sketch. Intro: mono kicker (`roleTitle` shortened, location), serif
  headline, one plain paragraph, award line with accent marker, metrics as a
  4-column ledger row separated by vertical rules. Experience: mono period
  column, role/company, current role marked with an accent dot, all existing
  bullets. Skills: grouped plain lists, then Education, Certification, Award
  as three short columns. Contact: serif line, email and phone as large
  links, LinkedIn and GitHub.
- [ ] **Step 4: Run** `npm run build && npm run test:e2e`. Expected: all PASS.
- [ ] **Step 5: Commit.**

### Task 4: Project view, routing, zoom

**Files:**
- Create: `src/hooks/useHashRoute.ts`, `src/components/ProjectView.tsx`,
  `src/components/ZoomViewer.tsx`
- Modify: `src/App.tsx`, `tests/e2e.mjs`

**Interfaces:**
- `useHashRoute(): { projectId: string | null }`: parses
  `location.hash` matching `#/project/<id>`; listens to `hashchange`.
- `closeProject(): void`: if the previous history entry was the home page
  (tracked by a module flag set when we navigated in-app), `history.back()`;
  otherwise `location.hash = ""` and restore scroll to `#projects`.
- `ProjectView({ project: Project, index: number, total: number, prevId: string, nextId: string })`
  renders `role="dialog" aria-modal="true" data-testid="project-view"`,
  fixed full-screen, own scroll, locks body scroll while open.
- `ZoomViewer({ shot: Screenshot, onClose(): void })` renders
  `data-testid="zoom-viewer"`; image at native `width`, container scrolls
  both ways; drag-to-pan with pointer events.
- App: if `projectId` matches a project, render `ProjectView` over the page;
  unknown id renders home only.

- [ ] **Step 1: Add failing checks to `tests/e2e.mjs`** (1440x900 window):
  - clicking the first card shows `[data-testid=project-view]` and URL hash
    `#/project/vin-generation-dashboard`;
  - first screenshot `img` in the view has rendered width ≥ 1000;
  - every screenshot `img` in every project view (visit all 6 by hash) loads
    with `naturalWidth > 0` after scrolling into view;
  - for `vin-production-plan`, the screenshot's rendered height > 3000 and the
    view's `scrollHeight` > its `clientHeight`;
  - ArrowRight changes hash to the second project; ArrowLeft returns;
  - Escape closes the view (no `project-view` in DOM);
  - `page.goBack()` after opening from a card closes the view and `scrollY`
    equals its value before the card was clicked;
  - fresh page at `/nikhil/#/project/paint-aging-analytics` shows the view;
    clicking Close leaves the home page visible with 6 cards;
  - `/nikhil/#/project/nope` shows 6 cards and no console error;
  - clicking a screenshot opens `[data-testid=zoom-viewer]` whose image
    rendered width equals the shot's `width`; Escape closes only the zoom.
- [ ] **Step 2: Run** `npm run build && npm run test:e2e`. Expected: the new
  checks FAIL.
- [ ] **Step 3: Implement** the hook, `ProjectView` (top bar: "← All
  projects", `01 / 06`, Prev, Next, Close; header: number, title, app link
  `https://<appUrl>` opening in a new tab, technologies; three columns
  Problem / What I built (solution + up to 5 keyFeatures) / Result
  (businessOutcome + metrics as mono key/value rows); then each screenshot:
  mono caption "Screen n of m · title — caption", framed image at 100 % of a
  max-1280px column with `width`/`height` attributes, first `eager`, rest
  `lazy`, Zoom button; sticky screen index on ≥1280px), and `ZoomViewer`.
  Esc closes zoom first if open, else the project.
- [ ] **Step 4: Run** `npm run build && npm run test:e2e`. Expected: all PASS.
- [ ] **Step 5: Commit.**

### Task 5: Responsive checks, lint, visual review

**Files:**
- Modify: `tests/e2e.mjs`, any component needing fixes, `README.md`
- Delete: `.oxlintrc.json` entries only if they reference removed plugins

- [ ] **Step 1: Add checks** at 390x844 and 1366x768:
  `document.documentElement.scrollWidth <= innerWidth` on home and on one
  project view; on 390, the Problem column's `offsetTop` < What-I-built
  column's `offsetTop` (stacked).
- [ ] **Step 2: Run** `npm run build && npm run test:e2e`; fix until PASS.
- [ ] **Step 3: Run** `npm run lint`. Expected: no errors.
- [ ] **Step 4: Visual review**: capture home (full page) and
  `vin-generation-dashboard` view at 1440 and 390 into the scratchpad, look
  at each, fix anything that reads as template-like or misaligned.
- [ ] **Step 5: Replace `README.md`** with a short description of the site,
  `npm run dev`, `npm run build`, `npm run test:e2e`, and where content lives.
- [ ] **Step 6: Commit.**
