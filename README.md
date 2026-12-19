# BethaLyfe — Good Life Meds landing clone

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4.

The landing page is a faithful, code-rebuilt clone of
[goodlifemeds.com](https://www.goodlifemeds.com/) — original **Good Life Meds**
brand, copy and imagery, stored locally under `public/` (nothing hotlinks to
the reference CDN). Design discipline (tokens, accessibility, motion) follows
the **71UI** system in [`design.md`](./design.md).

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
npm run lint
```

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, `src/` directory, Cache Components + Partial Prefetching) |
| Styling | Tailwind CSS v4, tokens defined in `src/app/globals.css` |
| Fonts | Inter (text/display), Geist Mono (labels), Fraunces 700 (wordmark only) via `next/font` |
| Icons | `lucide-react` + inline SVG (wordmark arrows, social glyphs, seals) |
| Motion | CSS keyframes + IntersectionObserver-free native behaviour; `motion` is available for future work |
| Theme | Light default, dark via `<html data-theme="dark">` (unused by the clone) |
| Utilities | `clsx` + `tailwind-merge` (`cn()` in `src/lib/utils.ts`), `class-variance-authority`, `@radix-ui/react-slot`, `next-themes`, `tw-animate-css` |

## Design tokens

All colors, type, radii, spacing, shadows and easings live in `src/app/globals.css`
as Tailwind v4 theme tokens. Use semantic utilities only — never raw hex values
in components.

- **71UI core:** `bg-canvas`, `bg-surface`, `text-ink-strong`, `text-ink`,
  `border-hairline`, `bg-primary`, etc., plus the `type-*` roles and the
  motion/radius/spacing scales documented in `design.md`.
- **Clone art direction (`@theme static`):** `cream` `#fffef8`, `cream-2`,
  `charcoal` `#323232`, `charcoal-deep` `#222222`, `ink-warm` `#57544d`,
  `ink-muted` `#6b6860`, `sage` `#5e784f` (weight-loss accent, 4.9:1 on white),
  `sage-strong`, `sage-soft` (sage text on charcoal), `clay` `#96643f` (small
  text), `clay-bright` `#b07c56` (56px+ display text only, 3.5:1),
  `clay-peach` `#b6835d` (wellness button fill with dark label, 4.8:1),
  `hairline-warm`, `scrim` (all overlays are `color-mix`ed from it), plus small
  functional accents for the verification seal and privacy icon.
- **Display utilities:** `type-hero`, `type-mega`, `type-section`, `type-sub`,
  `type-lead`, `type-feature`, `type-card-title`, `type-eyebrow`.
- **Components:** `.btn` + `.btn-dark` / `.btn-sage` / `.btn-clay` / `.btn-white`
  / `.btn-quiet`; `.shell` (1440px frame with fluid gutters); `.hero-scrim`,
  `.panel-scrim`, `.panel-scrim-light`, `.hiw-scrim`, `.medical-glow`;
  `.proof-card` (frosted glass with an opaque fallback under
  `prefers-reduced-transparency`).

### Fidelity notes

- The reference types in "PP Neue Montreal" (not licensed here); Inter is the
  substitute, so a few line wraps and the footer CTA headline size are tuned to
  keep the same silhouette. Fraunces Bold stands in for the "Good Life" serif
  wordmark and is the only third family.
- Reference peach `#C89A77` with white text fails AA (2.5:1), so wellness
  buttons use the peach fill with charcoal text instead, and card eyebrows use
  the darker `clay` token. `clay-bright` is reserved for ≥56px headings.
- The three frosted overlays on the medical portrait are blurred placeholder
  boxes in the reference capture; here they carry real proof points (licensed
  in all 50 states · 100% online · 3–5 day delivery).
- The LegitScript seal is a script-injected third-party asset; it is replaced
  with a generic inline "Verified pharmacy" shield.
- Testimonials are fictionalized patient stories paired with the reference
  video assets; product names, category copy and FAQ answers follow the
  reference.

## Page structure

`src/app/page.tsx` composes the clone from `src/components/`:

| Section | Component | Notes |
| --- | --- | --- |
| Floating header | `site-header.tsx` | Centred 904×54 frosted glass bar (13px from the top, dark-tinted for AA over every section); hover/click mega menu (Escape + blur close); mobile drawer in a native `<dialog>` |
| Hero | `hero.tsx` | Muted looping MP4 (`public/videos/hero.mp4`) with poster; pauses offscreen, on user request, and defaults to the poster under reduced motion; dismissible "Most Popular" card |
| Intro + pillars | `intro-section.tsx` | Still-life backdrop, display heading, four quality pillars |
| Weight Loss / Daily Wellness | `product-showcase.tsx` | Seven/eight-card scroll-snap sliders with prev/next buttons, safety-information `<dialog>` per product, editorial follow-up block |
| Testimonials | `testimonials.tsx` | Four-tile collage; click opens a `<dialog>` with the real MP4 (controls, autoplay, Escape/backdrop close) |
| Medical support | `medical-section.tsx` | Cut-out portrait with three frosted proof cards (stacked cards on mobile) |
| How it works | `how-it-works.tsx` | Dark panel, staggered step cards with dotted connectors |
| Health Guide | `health-guide.tsx` | Five article cards in the reference 2+4 / 3 layout |
| FAQ | `faq.tsx` | Five-item accordion (`aria-expanded` / `aria-controls`) + pills artwork |
| Footer | `site-footer.tsx`, `newsletter-form.tsx` | Charcoal panel, link columns, support inboxes, newsletter with status message, green CTA card, legal bar |

### Motion

One authored entrance: hero headline/CTA rise (opacity + translate + blur,
700ms `ease-out-expo`), one-time hero video settle, and a delayed feature-card
entrance. Everything else is interaction feedback (hover/active, mega menu,
drawer, dialogs, accordion, slider) and is disabled or shortened under
`prefers-reduced-motion`.

### Accessibility

- Skip link, single `<h1>`, landmark sections with `aria-labelledby`.
- Visible focus rings on every control (cream rings over dark media).
- AA contrast for every text/background pair (see token notes above).
- Native `<dialog>` modals (focus trap + Escape), labelled carousel controls,
  labelled accordion and menu triggers, descriptive labels on icon buttons.
- Decorative imagery is `alt=""` / `aria-hidden`; informative imagery has
  descriptive alt text.

## Project layout

```
public/
  images/         # reference imagery downloaded locally (webp/avif/png/jpg)
  videos/         # hero.mp4, hiw.mp4 (unused backdrop), testimonial-1..4.mp4
src/
  app/
    globals.css   # 71UI tokens + clone tokens, utilities, keyframes
    layout.tsx    # Inter + Geist Mono + Fraunces, metadata
    page.tsx      # landing page composition
  components/     # header, hero, sections, dialogs, footer
  lib/
    content.ts    # nav, products, testimonials, articles, FAQ, footer data
    utils.ts      # cn()
design.md         # 71UI design system (source of truth)
```

### Media provenance

Images and videos in `public/` were downloaded from the reference site's public
CDN for this clone and transcoded locally with ffmpeg (H.264 MP4, no audio,
`faststart`). Replace them — together with brand name, copy and the
`@theme static` palette — before using this project as BethaLyfe.
