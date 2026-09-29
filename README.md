# Sthitha's Training & Placement — Website

A Next.js (App Router) marketing site for Sthitha's Training & Placement, built with
Tailwind CSS v4 and Framer Motion.

## Design concept

"Sthitha" means steady / firmly established in Sanskrit — the whole visual system is
built around that idea:

- A signature **scroll-progress rail** (`GrowthLine`) on the left edge of desktop
  screens tracks how far you are down the page, like a survey line along steady ground.
- The hero uses animated **topographic contour lines** as a "steady ground" motif.
- Palette: warm stone paper, near-black "bedrock" ink, a deep steady navy, an ochre
  "milestone" accent, and a moss green "growth" accent.
- Type: Fraunces (display serif, grounded/sturdy) + Inter (body) + JetBrains Mono
  (stats, labels, data).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm run start
```

## Pages

- `/` — Home: hero, what we do, numbers, six-year lessons, hiring partners, and a
  bridge section linking to About and Contact.
- `/about` — Why Sthitha's, leadership team, and the commitment statement.
- `/contact` — lead form.

Navbar and footer live in `src/app/layout.tsx` so they're shared across every page.
The scroll-progress rail (`GrowthLine`) adapts its milestone labels per route.

## Project structure

```
src/
  app/
    layout.tsx        — shared chrome: background, nav, scroll rail, footer, fonts
    page.tsx            — Home
    about/page.tsx        — About
    contact/page.tsx        — Contact
    globals.css               — design tokens (colors, type, textures, animations)
  components/
    Navbar.tsx            — sticky nav with routed links + mobile menu
    AnimatedBackground.tsx  — site-wide drifting contour lines + ambient glow
    GrowthLine.tsx            — signature scroll-progress rail (per-route markers)
    Reveal.tsx                  — scroll-reveal animation wrapper
    PageHeader.tsx                — inner-page hero band (About / Contact)
    PageBridge.tsx                  — homepage cards linking to About / Contact
    Hero.tsx
    Services.tsx                      — "What Do We Do?"
    Counter.tsx                         — animated count-up numbers
    Stats.tsx                            — "By The Numbers"
    WhySthitha.tsx                         — "Why Sthitha's?" (on About)
    Commitment.tsx                          — commitment statement band
    Lessons.tsx                              — "6 Years of Sustainability"
    Team.tsx                                   — leadership cards (on About)
    Partners.tsx                                 — hiring partners marquee
    Contact.tsx                                    — lead form (on Contact)
    Footer.tsx
```

## Notes / next steps

- The contact form is UI-only right now (simulates a submit). Wire the `handleSubmit`
  function in `src/components/Contact.tsx` to an API route, email service, or CRM
  webhook to actually receive leads.
- Company/partner names in the marquee are text-based since no logo files were
  provided — drop real logo SVGs/PNGs into `public/logos/` and swap them in for a
  more polished look.
- Replace the leadership initials in `Team.tsx` with real headshots when available.
