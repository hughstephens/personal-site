# hughstephens.com

A one-page synthwave / outrun personal site for Hugh Stephens — *"a CRT at dusk."*
Static [Astro](https://astro.build) build, self-hosted fonts, and a single
[Motion](https://motion.dev) island driving the advanced motion. Deploys to
Cloudflare Pages.

## Develop

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # → dist/
npm run preview    # serve the built site
```

## Design system

The brand (colors, type, glows, voice) is ported from the generated
**Hugh Stephens Design System** into `src/styles/tokens/`. Synthwave neon on
purple-black voids: magenta `#ff2e97` (primary), cyan `#2ef2ff`, electric violet.
Type: Monoton (wordmark), Orbitron (headings), Space Mono (body). All copy lives
in `src/data/content.ts`.

## Motion

- **CSS ambient loops** (compositor-only): drifting nebula + parallax starfields,
  neon flicker, glow pulse, floor grid, marquee, scanlines.
- **Motion island** (`src/scripts/motion.ts`, lazy-loaded): CRT boot sequence,
  scroll-scrubbed sun + grid, staggered reveals, typewriter eyebrows, glitch
  wordmark, neon cursor + trail, shooting stars, Tanqueray the cat cameo.
- **Easter eggs**: Konami code → palette swap (Miami/Toxic/Vapor), mini terminal
  (`>_ Terminal` in the footer), the cat.
- Everything degrades under `prefers-reduced-motion` and a footer motion toggle.
  Content is visible by default — motion only enhances.

## Performance / a11y

Zero framework runtime; the motion library is dynamically imported. Lighthouse
(mobile): Performance LCP ~0.2s / CLS 0, Accessibility 100, Best Practices 100,
SEO 100.

## Deploy

```bash
npm run build
npx wrangler pages deploy dist --project-name=personal-site
```
