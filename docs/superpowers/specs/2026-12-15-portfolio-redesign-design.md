# Portfolio redesign: interview edition

Date: 2026-12-15
Status: awaiting approval

## Intent

Nikhil has a job interview tomorrow and will use the live site
(ngwaradkar.github.io/nikhil) to walk the interviewer through his projects.
The current site reads as a generic AI-made template (black background, blue
glow gradients, glass cards, gradient headline text, three CTAs, 14 sections)
and is pitched at freelance clients (pricing, testimonials, "send me your
workflow", WhatsApp). The redesign has to look original and credible, put
the projects and career first, and make every project's screenshots open
large and readable.

## Goals

- An original, considered visual design that does not look like a theme.
- Projects are the centre of the page. Clicking one opens a full-screen
  project view: problem / what was built / result at the top, then every
  screenshot at full readable width, scrolled through like the real app.
- Tall screenshots (up to 1920x7700) stay readable: shown at container
  width with natural height, never shrunk to fit the viewport. A zoom view
  shows a screenshot at native 1:1 pixels with panning.
- Each project has its own URL (`#/project/<id>`) so a project can be opened
  directly during the interview; browser Back closes it.
- Keyboard: Esc closes, left/right arrows move between projects.
- Pages and screenshots load fast on a normal connection.
- Works on a laptop screen (1366 to 1920 wide), a shared/projected screen,
  and a phone (390 wide).

## Non-goals

- Pricing, testimonials, "why hire me", client process, services,
  "send me your workflow" form, prefilled WhatsApp sales message.
- 3D scenes, tilt cards, animated pipeline diagrams, scroll-jacking.
- New copy that makes claims not already in the content file. Existing
  facts and numbers are reused; wording is tightened only.
- A CMS, blog, dark-mode toggle, or analytics.

## Anti-goals (failure even if it works)

- Looks like a template: dark navy plus blue/cyan glow, glassmorphism,
  gradient text, pill chips everywhere, centred hero with stacked CTAs,
  emoji/arrow-laden metric cards.
- Any screenshot a viewer has to squint at.
- Anything invented an interviewer could catch out (anonymous quotes,
  unverifiable badges).
- Broken site the night before: build or deploy failure, broken image paths
  under the `/nikhil/` base path.

## Constraints

- Stack stays: Vite + React + TypeScript + Tailwind 4, base path `/nikhil/`.
- Live deploy runs from `main` via `.github/workflows/deploy.yml`. Work is on
  branch `claude/inspiring-sagan-1zheq6`; it goes live only when merged to
  `main` (Nikhil's call, see "Left open").
- Deadline: ready today.
- Content source stays `src/data/portfolio-data.ts` (projects, experience,
  education, certification, award, skills, contact).

## Approaches considered

1. Restyle in place: new colours and fonts on the existing 14 sections.
   Fastest, but keeps the template layout that causes the problem.
2. **Rebuild the page around projects on the same stack (chosen).** New
   layout and visual language, five sections, a dedicated project view.
   More work, still doable today; reuses content and screenshots.
3. Plain static HTML. No gain over 2 and loses the working deploy setup.

Nikhil picked 2.

## Design

### Visual language (Claude's call: Nikhil handed over the look)

A production-planning sheet, not a tech startup page.

- Light, paper-toned page so the mostly dark Streamlit screenshots stand out:
  paper `#F3F0E8`, ink `#16150F`, muted text `#6B675C`, hairline rules
  `#D8D3C6`. One accent, a shopfloor andon orange `#E4572E`, used sparingly
  (current-role marker, link hover, active states). No gradients, no glows,
  no glass.
- Type: an editorial serif for headings (Newsreader), IBM Plex Sans for body,
  IBM Plex Mono for labels, numbers, project codes and dates. Self-hosted via
  @fontsource so nothing depends on Google Fonts at interview time.
- Left-aligned layout on a visible 12-column grid with thin ruled lines
  between rows, like a schedule sheet. Big serif numbers for project codes
  (01 to 06). Generous whitespace.
- Screenshots sit in a plain ink-coloured window frame (thin bar with the
  app's domain in mono text). No device mockups, no tilt, no shadows beyond a
  single soft one.
- Motion: only short fades on the project view opening and images loading.
  Respects reduced-motion.

### Page structure

```
 NIKHIL WARADKAR                     Projects  Experience  Skills  Contact
 ─────────────────────────────────────────────────────────────────────────
 PPC & SCM professional, Pune        [serif, large, left]
 I build the tools my planning team uses every shift.
 12+ yrs Tata Motors / Rheinmetall · Python · Streamlit · SAP PP/MM
 Award: Excellence in Digital Transformation Using AI, Feb 2026

 3.5 h → <10 s   |  980+ vehicles  |  10 data sources  |  13 lines
 daily reporting    live float        merged             scheduled
 ─────────────────────────────────────────────────────────────────────────
 PROJECTS
 01  VIN Allocation & PPC Operations Center      [screenshot crop]
     plantest.streamlit.app · Python, Streamlit   Open project →
 ──
 02  13-Line Finite Capacity Scheduler            [screenshot crop]
 ... (06 rows, alternating nothing; same layout each row)
 ─────────────────────────────────────────────────────────────────────────
 EXPERIENCE   (timeline, mono dates left, role + existing bullets right)
 SKILLS       (grouped plain lists, no bars or percentages)
 EDUCATION · CERTIFICATION · AWARD
 CONTACT      email · phone · LinkedIn · GitHub
```

Hero numbers come from the existing `heroMetrics`; the hero sentence is a
tightened version of the existing positioning line, in first person, aimed
at an employer.

### Project view (`#/project/<id>`)

```
 ← All projects        01 / 06        Prev  Next        Close (Esc)
 ─────────────────────────────────────────────────────────────────
 01  Automotive VIN Allocation & PPC Operations Center
     plantest.streamlit.app ↗   Python · Pandas · Streamlit · ...

 PROBLEM            WHAT I BUILT          RESULT
 (problem text)     (solution + key       (businessOutcome +
                     features, 4-5)         metrics)
 ─────────────────────────────────────────────────────────────────
 Screen 1 of 4 · Main Operations Center — caption
 [ full-width screenshot, natural height, scroll to read ]   [Zoom]
 Screen 2 of 4 · ...
```

- Full-screen overlay with its own scroll; page behind doesn't scroll.
- Screenshot column max width about 1280 px; image at 100 % of that width.
- Clicking a screenshot (or Zoom) opens the zoom viewer: image at native
  1:1 size, pan by drag/scroll, Esc or click outside to return.
- A sticky mini-index on wide screens lists the screens of this project for
  jumping.

### Content changes

- Remove sections: TrustStrip, WhoIHelp, WhatIAutomate, ExcelShowcase,
  StreamlitShowcase, BusinessImpact, HowIWork, Testimonials, WhyNikhil,
  PricingGuide, the workflow form in Contact. Remove their data (pricing,
  testimonials, why-points, process steps, services) from the data file.
- Drop the freelance "availability" line and the WhatsApp sales CTA.
  Contact keeps email, phone, LinkedIn, GitHub.
- Fix screenshot assignments: `vin_production_plan_fleet.png` is a byte
  duplicate of `_main` and is not used; the unused
  `float_reports_portal_main.png` (TCF Float Vehicle Summary Report) is added
  to project 03 (shortage and float portal), first.
- Update page `<title>`/meta description from "consultant" wording to a
  professional profile.

### Images

- Convert screenshots to WebP (quality about 85, 1920 wide for full, smaller
  for card crops) in a one-off script; commit the WebP files, point the data
  file at them. The largest is 6.2 MB PNG today.
- Cards on the home page use the top of the screenshot (object-position top),
  lazy-loaded. Full images lazy-load in the project view, first one eager.
- `public/screenshots/` and `Project Screenshots/` are left untouched.

### Code shape

- New components under `src/components/` for the new sections and project
  view; old section and ui components that are no longer used are deleted.
- Dependencies no longer used (three, @react-three/*, gsap, @gsap/react,
  likely framer-motion) are removed from package.json.
- Hash-based routing with a small hook (`useHashRoute`), no router library.

## Verification

- `npm run build` and `npm run lint` pass.
- A Playwright check against `vite preview` at `/nikhil/`: home renders,
  every project opens from its card and from a direct `#/project/<id>` URL,
  every screenshot loads (no broken image), first screenshot renders at
  1000 px or wider on a 1440 px window, Esc and Back close the view, arrows
  move between projects, no console errors.
- Screenshots of home and one project view at 1440, 1366 and 390 wide,
  reviewed by eye.

## Left to the builder

- Exact spacing scale, font sizes, hover states, mobile layout details.
- Wording edits that shorten existing text without new claims.
- Card crop sizes and WebP quality.

## Left open for Nikhil

- Going live: the site deploys from `main`. After review, either Nikhil
  merges the branch, or asks Claude to open a pull request into `main`.
