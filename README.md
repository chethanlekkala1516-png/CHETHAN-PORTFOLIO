# LCKR. — Personal Portfolio

> **ENGINEERING IDEAS INTO DIGITAL EXPERIENCES.**
> THINK. BUILD. INNOVATE.

The personal portfolio of **Lekkala Chethan Kumar Reddy (LCKR)** — B.Tech student in IoT and Blockchain Technology at NIAT, Annamacharya University (batch 2026–2030).

A cinematic, futuristic, fully responsive portfolio built with React, TypeScript, Three.js, GSAP, Motion and Tailwind CSS. Every piece of personal content lives in **one file** — [`src/data/portfolio.ts`](src/data/portfolio.ts) — so the site stays honest and easy to maintain.

---

## ✨ Experience highlights

- **Cinematic intro** — LCKR monogram reveal with progress counter (GSAP). Skippable, ~1.7s, shown once per session, bypassed completely for reduced-motion users.
- **Interactive 3D hero** — a floating chrome orb with orbital rings, satellites and particles lit in electric violet / ice blue (Three.js, lazy-loaded, mouse parallax). A CSS orb renders as an automatic fallback when WebGL is unavailable.
- **Premium navigation** — floating glass header with animated active-pill (Motion layout animation), live local clock, and a fullscreen mobile menu with staggered links.
- **Skills Universe** — an orbital technology composition plus a filterable grid with honest status labels (*Learning / Exploring / Used in projects*). No fake percentages.
- **Project Cinema** — oversized alternating project presentations with 3D hover tilt, designed preview artwork, expandable problem/approach/features/learnings panels, and real repository links only.
- **Journey timeline** — scroll-progress timeline with verified milestones (no invented dates).
- **Achievements gallery** — reserved for verified certificates only; shows an honest empty state until real documents are added.
- **Contact experience** — validated form with accessible error/success states, wired to an env-configurable endpoint (or mailto fallback).
- **Detail layer** — custom cursor (fine-pointer devices), scroll progress bar, magnetic buttons, live clock, film-grain atmosphere, pause/resume motion control, custom scrollbar, and a small DevTools Easter egg.

### Accessibility & performance

- Semantic HTML, visible focus rings, skip-to-content link, keyboard-operable menus/dialogs, `aria-live` form feedback.
- `prefers-reduced-motion` disables smooth scrolling, GSAP/Motion entrances, the custom cursor lag and CSS loops; a manual **Pause motion** control lives in the hero.
- Three.js is code-split and lazy-loaded — it fetches behind the intro overlay so the scene is ready at reveal without blocking first paint (deferring it past the reveal was measured to hurt Lighthouse TBT, so it loads at mount); GSAP / Motion / Three are separate vendor chunks. The site is fully usable with WebGL disabled.
- `vercel.json` sends security headers (nosniff, Referrer-Policy, Permissions-Policy, frame denial, CSP in report-only mode) and immutable caching for hashed assets.
- No horizontal overflow at mobile widths; simplified particle count + pixel ratio on small screens.

---

## 🛠 Tech stack

| Layer | Technology |
| --- | --- |
| Framework | React 18 + Vite 6 |
| Language | TypeScript |
| Styling | Tailwind CSS 3 (custom design tokens) |
| 3D | Three.js (plain, lazy) — chosen over React Three Fiber to keep the bundle smaller and dependency surface minimal |
| Motion | GSAP (intro + hero timeline), Motion for React (scroll reveals, menu, filtering) |
| Scroll | Lenis (disabled for reduced motion) |
| Icons | Lucide React |
| Fonts | Space Grotesk (display), Sora (brand), Inter (body) |

Design tokens: background `#08080D`, surface `#161620`, accent `#9875FF`, ice `#68D8FF`, text `#F5F5FA`, muted `#A0A0B2` — defined in `tailwind.config.js` and `src/styles/index.css`.

---

## 🚀 Getting started

```bash
# Node 18+ recommended (developed on Node 26)
npm install
npm run dev        # http://localhost:5173
```

> Windows note: if PowerShell blocks `npm.ps1`, use `npm.cmd` (execution policy) — e.g. `npm.cmd install`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Type-check + production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | TypeScript check only (`tsc -b --noEmit`) |
| `npm run lint` | ESLint (flat config) |

---

## 📁 Project structure

```
src/
  data/portfolio.ts        ← ALL personal content (edit this!)
  components/
    Intro.tsx              ← cinematic intro overlay
    Cursor.tsx  ProgressBar.tsx
    layout/  Nav.tsx · Footer.tsx
    three/   HeroScene.tsx ← lazy WebGL chrome orb
    ui/      Reveal · Magnetic · SectionHeading · LocalClock
  sections/  Hero · About · Skills · Projects · Journey · Achievements · Contact
  hooks/useReducedMotion.ts
  lib/scroll.ts            ← Lenis singleton + scroll helpers
  styles/index.css         ← design system, scrollbar, cursor, reduced-motion
  App.tsx · main.tsx
public/  favicon.svg/ico · apple-touch-icon.png · og-image.svg/png · profile.jpg (+profile-400.jpg) · robots.txt · sitemap.xml
scripts/ generate-og-image.ps1 · generate-icons.ps1   ← regenerate social card / icons
```

---

## ✏️ How to edit

### Personal information
Open **`src/data/portfolio.ts`** and edit `profile` (name, institution, batch, tagline). Social links live in `socials`. **Never invent** employment, awards or statistics — when something becomes true, add it there and the UI updates everywhere.

### Add a project
Append an entry to the `projects` array with title, description, problem, approach, features, learnings and stack. Set `github` / `live` to real URLs, or leave `null` to show an elegant "coming soon" state. The `visual` object controls the designed preview artwork.

### Add a real screenshot
1. Capture the project at ~1440px wide, crop to the main UI, export **WebP ~1600×1000, under 200 KB**.
2. Save it under `public/projects/` (e.g. `public/projects/findit.webp`).
3. In that project's entry set `image: '/projects/findit.webp'`.

The project panel and the expanded detail gallery switch to the screenshot automatically (with hover tilt). Leave `image` unset/`null` to keep the designed preview panel, or tweak `visual.from/to/glyph/blocks` for its artwork.

### Add an achievement / certificate
Push an entry into the `achievements` array (`title`, `issuer`, `year`, `image`, `summary`). Put scans in `public/achievements/`. The gallery renders automatically; entries with `image: null` get a designed tile instead.

### Add your résumé (PDF)
Drop the file at `public/resume.pdf` — "MY RÉSUMÉ" buttons appear automatically in the hero and footer (they check the file exists and stay hidden until it does).

### Configure the contact form (message delivery)
Delivery order on submit: **(1)** `VITE_CONTACT_ENDPOINT` if set → **(2)** the built-in serverless function `api/contact.ts` (Resend) → **(3)** the visitor's mail app (`mailto:` fallback, honestly labelled — never a fake "sent").

**Enable real inbox delivery (free, ~2 minutes, one-time):**
1. Create a free account at [resend.com](https://resend.com) signing up with the inbox that should receive messages (e.g. `chethanlekkala1516@gmail.com`), verify that email, then create an **API key** (starts with `re_…`).
2. In Vercel → project `lckr-portfolio` → **Settings → Environment Variables** (Production), add:
   - `RESEND_API_KEY` = your key *(server-only secret — never add a `VITE_` prefix; `VITE_` variables ship to the browser)*
   - `CONTACT_TO_EMAIL` = the receiving inbox (defaults to the owner Gmail above)
   - `CONTACT_FROM_EMAIL` = *(optional)* leave unset to use Resend's sandbox sender `onboarding@resend.dev`, which can only deliver to the Resend account owner's email — exactly right for a contact form. Set it only after verifying a domain in Resend.
3. Also add `VITE_CONTACT_EMAIL` = your email as a **persistent** project env var (Production) — it is baked in at build time (for the displayed address + mailto fallback). ⚠️ A one-off `vercel deploy --env …` flag does **not** persist into the Vite build; use the dashboard/CLI env storage, then redeploy.
4. Redeploy (`npx vercel --prod` or push). Until the Resend key exists, `/api/contact` returns `503 not-configured` and the form falls back to the visitor's mail app.

Alternatives: set `VITE_CONTACT_ENDPOINT` to any service accepting `POST { name, email, subject, message }` JSON (Formspree, Web3Forms, …) — it takes priority. Locally, copy `.env.example` to `.env.local`; use `vercel env pull .env.local` + `vercel dev` to test `/api/contact` on your machine. Backend liveness: `GET /api/health` → `{ ok: true, … }`. Unknown URLs render a custom 404 page (SPA rewrite → `NotFound`).

### SEO / deployment domain
Production: **https://lckr-portfolio.vercel.app** (canonical, `robots.txt`, and `sitemap.xml` already point there; OG/Twitter cards use absolute URLs). If you attach a custom domain later, update those three files + the `og:url`/`og:image` tags to match. The social preview uses `og-image.png` (some platforms ignore SVG) — regenerate it with `powershell -ExecutionPolicy Bypass -File scripts\generate-og-image.ps1` after any brand change.

---

## ☁️ Deployment (Vercel)

`vercel.json` is included (Vite framework, SPA rewrite to `index.html`).

```bash
npm run build   # verify locally first
```

Then either import the repo in the [Vercel dashboard](https://vercel.com/new) or run `npx vercel --prod`. Static assets are served directly; the rewrite only handles client-side routes (also acts as the branded fallback for unknown paths).

---

## ✅ Quality checklist (run before every deploy)

```bash
npm install
npm run lint
npm run typecheck
npm run build
npm run dev   # manually verify: navigation, intro skip, mobile menu,
              # project expanders, form validation, no console errors,
              # no horizontal scroll at 360px width
```

---

*LCKR. — Lekkala Chethan Kumar Reddy · THINK. BUILD. INNOVATE.*
