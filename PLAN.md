# PLAN.md — Implementation Plan for Prince's Personal Website (per SPEC.md)

## Context
SPEC.md defines a personal portfolio site for Prince Soni Adaniya: intro/about, current
academic activities, GitHub projects, resume viewer, and contact links, with a metallic,
calm color palette and an animated orange-to-red "neural network" background. Deployed to
GitHub Pages, manually maintained content, no backend.

## Tech Stack
- **React + TypeScript + Vite** — fast build, easy component structure for repeatable
  sections (project cards, contact links), good GitHub Pages support via static build output.
- **Tailwind CSS** — utility classes for the metallic/soothing palette without hand-rolling
  a large CSS file.
- **Framer Motion** — subtle entrance/hover animations on cards and sections.
- **HTML5 Canvas (plain, no extra lib)** — for the animated neural-network background
  (nodes + connecting lines pulsing/blinking, orange→red gradient), kept lightweight and
  dependency-free, rendered behind all content with reduced-motion fallback (static image)
  for accessibility.
- **GitHub Actions + GitHub Pages** — build on push to `main`, deploy `dist/` to the
  `gh-pages` branch (or Pages' native Actions deployment).

## Proposed Project Structure
```
website/
├── SPEC.md
├── PLAN.md
├── profile.jpeg           # existing, moved into src/assets or public/
├── Resume                 # existing PDF, moved into public/resume.pdf
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
├── public/
│   ├── resume.pdf
│   └── og-image.png       # generated for SEO/social preview
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── assets/
│   │   └── profile.jpeg
│   ├── components/
│   │   ├── NeuralBackground.tsx   # canvas animation
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx                # Home section
│   │   ├── About.tsx
│   │   ├── CurrentActivities.tsx   # courses table + internship note
│   │   ├── Projects.tsx            # repo cards
│   │   ├── ProjectCard.tsx
│   │   ├── Resume.tsx              # embeds/opens resume.pdf
│   │   └── Contact.tsx
│   ├── data/
│   │   ├── projects.ts             # manually maintained repo list + descriptions
│   │   └── courses.ts              # current activities data
│   └── styles/
│       └── index.css               # Tailwind entry + custom metallic palette tokens
└── .github/workflows/deploy.yml
```

## Steps

1. **Scaffold project**
   - `npm create vite@latest . -- --template react-ts` inside `website/`.
   - Install Tailwind CSS, Framer Motion; configure `tailwind.config.js` and
     `postcss.config.js`.
   - Move `profile.jpeg` into `src/assets/`, move `Resume` (already a PDF) into
     `public/resume.pdf`.

2. **Design tokens (Tailwind config)**
   - Define a metallic palette: greys/silvers/charcoal for base UI (backgrounds, text,
     borders), with an orange→red gradient reserved for the animated background and
     accent highlights (links, buttons, active states) — kept restrained per "nothing
     flashy."
   - Support both a dark-leaning default (metallic looks best on a dark base) — no
     separate light/dark toggle needed unless requested later.

3. **Neural network background (`NeuralBackground.tsx`)**
   - Canvas full-viewport, fixed position behind content (`z-index: -1`).
   - Generate N nodes at random positions; draw connecting lines between nearby nodes;
     animate opacity/glow ("blinking") and slow drift using `requestAnimationFrame`.
   - Color nodes/lines with an orange→red gradient, low opacity so it doesn't fight with
     foreground text (soothing, not flashy).
   - Respect `prefers-reduced-motion`: fall back to a static rendered frame.

4. **Content sections**
   - **Hero/Home**: profile photo, name, one-line tagline, short intro pulled from
     SPEC.md's "description for me."
   - **About**: full description text, education (IISc B.Tech Math & Computing).
   - **Current Activities**: render `data/courses.ts` (course name, code, room, days,
     timing — no professor names, per instruction) as a clean table/card list, plus an
     "Open to internship opportunities" badge/line.
   - **Projects**: `data/projects.ts` holds repo name, description (written from
     README), tech tags, and GitHub link — one `ProjectCard` per entry, manually updated
     when new repos are added.
   - **Resume**: embed `resume.pdf` via `<iframe>`/`<embed>` so it opens in-browser, plus
     a fallback "Open in new tab" link.
   - **Contact**: personal email and IISc email each clearly labeled, phone number,
     GitHub and LinkedIn icons/links — all static (`mailto:`, `tel:`, external links).

5. **SEO metadata**
   - Set `<title>`, meta description, and Open Graph tags (title/description/image) in
     `index.html`; generate a simple `og-image.png` (can reuse the profile photo or a
     branded card) in `public/`.

6. **Populate project data**
   - Fetch the list of Prince's public GitHub repos (via GitHub API or manual browsing),
     read each README, and write a one/two-line description + tags into
     `src/data/projects.ts` with the repo URL.

7. **Responsive + accessibility pass**
   - Verify layout on mobile/tablet/desktop breakpoints (Tailwind responsive classes).
   - Check color contrast of text over the animated background meets readable contrast
     despite the metallic/gradient theme.

8. **Deployment**
   - Add `.github/workflows/deploy.yml`: on push to `main`, run `npm ci && npm run build`,
     then deploy `dist/` via `actions/deploy-pages`.
   - Set Vite's `base` config to the repo name path (GitHub Pages project-site
     convention) unless using a `username.github.io` repo.
   - Enable GitHub Pages (Actions source) in repo settings.

9. **Verify end-to-end**
   - Run `npm run dev` locally, click through every section/link (resume opens in-browser,
     GitHub/LinkedIn/mailto/tel links work, project links resolve).
   - Confirm background animation runs smoothly and respects reduced-motion.
   - Push to `main`, confirm GitHub Actions deploy succeeds and the live Pages URL matches
     the design/content.

## Verification
- All SPEC.md sections present and populated (Home, About, Current Activities, Projects,
  Resume, Contact).
- No professor names appear anywhere in Current Activities.
- Resume opens in-browser (not a forced download).
- Both emails shown and clearly labeled personal vs. IISc.
- Site builds cleanly (`npm run build`) and deploys successfully to GitHub Pages.
- Background animation is present, subtle, and doesn't impair text readability.

