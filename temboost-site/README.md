# Yusuf Sevindik website

One-page marketing site for Yusuf Sevindik (AI & Automation Solutions), in English (`/`) and Turkish (`/tr`) with an EN/TR switch in the header. Next.js (App Router), Tailwind CSS 4, TypeScript. No external scripts, one font (Inter), fully static.

## Run locally

```bash
npm install
npm run dev      # development, http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Where things are

| What | File |
|---|---|
| All copy in both languages (edit text here) | `lib/content.ts` |
| Email, links to Gumroad/Upwork/GitHub/Fiverr, service ids | `lib/site.ts` |
| Page assembly | `components/home.tsx` |
| Header and EN/TR switch | `components/header.tsx`, `components/lang-switch.tsx` |
| Sections | `hero`, `services`, `how`, `about`, `featured`, `profiles`, `cta`, `footer` in `components/` |
| Colors, buttons, cards, animations | `app/globals.css` |
| English page and layout (`lang="en"`) | `app/(en)/` |
| Turkish page and layout (`lang="tr"`) | `app/(tr)/tr/` |
| Portrait photo | `public/yusuf.jpg` |
| Tab icon, share image | `app/icon.*`, `app/apple-icon.png`, `app/(en)/opengraph-image.png`, `app/(tr)/tr/opengraph-image.png` |

## Deploy to Vercel

```bash
npx vercel login
npx vercel link          # choose the existing project
npx vercel deploy        # preview URL
npx vercel deploy --prod # production
```

## Design system

- **Colour tokens** (in `app/globals.css`, `@theme`): ink `#07090f`, panel `#0d1119`, line `rgba(255,255,255,.08)`, mute `#98a2b3`, soft `#c8cfdb`, accent green `#4ade80`, accent cyan `#22d3ee`.
- **Type**: Inter (latin and latin-ext, so Turkish characters render), tight tracking on headings.
- **Building blocks**: `.card` (hover spotlight), `.btn` with `.btn-primary` / `.btn-ghost`, `.glass` header, `.section-rule` between sections.
- **Motion**: load-in `.rise` and scroll `.reveal`. The hero and section visuals loop a short demo while on screen and pause off screen.
- **Layering**: `.btn` sets `display` inside `@layer components` so Tailwind utilities such as `hidden` can override it.

## Living system visuals

Every animated visual shares one small graph engine (`lib/graph.ts`, `components/graph/`): nodes are HTML buttons placed on a percentage grid, connectors are SVG curves, and data "packets" travel along them.

- **Hero** (`living-system.tsx`): a simulated lead moves through Lead, Data, AI, Workflow, CRM, Marketing and Analytics. Hover or tap a node to see what it does.
- **Scroll story** (`evolution.tsx`): scroll progress drives five stages, from one workflow to one connected, AI-driven system.
- **Workflow builder** (`workflow-builder.tsx`): a lead workflow with a real decision (high or low intent), a run log and per-step detail.
- **Infrastructure** (`infrastructure.tsx`): forms, email and APIs flow into one automation layer that feeds CRM, databases, marketing and alerts.
- **Convergence** (`converge.tsx`): pure CSS scroll-driven animation into "Your business. Automated."
- All copy lives in `lib/system-content.ts` (EN and TR). Every value shown is labelled as simulated demo data, never a business claim.
- Animations run only while on screen and the tab is visible. With `prefers-reduced-motion` the visuals render in their finished static state.

## Performance rules

Measured with a headless Chrome frame-time benchmark (4x CPU throttle, scripted scroll). Keep these when editing the visuals:

- Never set a CSS variable on a container just to animate something inside it (every descendant re-resolves its styles). Write the transform on the one element instead. Parallax and the scroll story follow this.
- No infinite animations that repaint (dash offsets, background-position sweeps). Glow is a pseudo element that only fades its opacity, so no box-shadow is animated.
- No `backdrop-filter` on panels over moving content (`.glass-flat`), no `filter: blur` in scroll-driven animations.
- The scroll story measures its geometry once and only touches React state when the stage changes.

## Notes

- Each language is its own static page with correct `lang`, canonical and `hreflang` tags.
- "Let's Talk" buttons scroll to the contact section. There, the main button opens a prefilled email (`mailto:`), with Gmail and Outlook web compose links and a copy-address button for visitors without a mail app.
- Motion is CSS plus small client scripts (card spotlight, the graph visuals) and respects `prefers-reduced-motion`.
- The portrait is a 640x640 crop of `arsiv/PP.jpg`, served responsively by `next/image`.
