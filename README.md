# Elementum — Landing Page

React + Vite implementation of the Elementum Figma design (thinkers/doers hero,
progress sections, offer list, testimonial, newsletter, footer). Fully responsive
across mobile, tablet, and desktop.

## Stack
- React 19 (Vite)
- Plain CSS per-component (no framework) — Kalam (display) + Poppins (body) from Google Fonts

## Run locally
```
npm install
npm run dev
```

## Build
```
npm run build
```
Outputs static files to `dist/`.

## Deploy to Vercel

**Option A — Vercel CLI (fastest, from this folder):**
```
npm i -g vercel
vercel login
vercel --prod
```
Framework preset: Vite (auto-detected). Build command: `npm run build`. Output dir: `dist`.

**Option B — GitHub + Vercel dashboard:**
1. Push this folder to a new GitHub repo:
   ```
   git init
   git add .
   git commit -m "Elementum landing page"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
2. Go to vercel.com → New Project → Import the repo → Deploy (Vite preset auto-detected).

## Structure
```
src/
  components/
    Header.jsx / .css      — sticky nav, mobile hamburger menu
    Hero.jsx / .css        — headline, subtext, avatar cluster
    Journey.jsx / .css     — "Tomorrow..." + "See how we can help..." rows
    Offer.jsx / .css       — "What we can offer you!" list
    Testimonial.jsx / .css — customer quote + avatar cluster
    Newsletter.jsx / .css  — subscribe CTA (mint section)
    Footer.jsx / .css      — link columns + copyright
    Avatar.jsx             — reusable avatar image
    Decor.jsx              — reusable SVG primitives (Blob, Squiggle, Underline, Triangle)
```

## Notes
- Avatar/photo images are placeholder sources (pravatar.cc, picsum.photos) standing
  in for the real Figma assets — swap the URLs in `Avatar.jsx` / `Journey.jsx` for
  final imagery.
- Respects `prefers-reduced-motion`; visible focus states on interactive elements.
