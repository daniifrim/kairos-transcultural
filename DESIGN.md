---
version: alpha
name: Kairos Transcultural 2027
description: Restrained, editorial, photography-forward design system for the Kairos Transcultural public site, its admin login flow and its admin dashboard.
colors:
  background: "#FFFFFF"
  foreground: "#1D1713"
  muted: "#FBF6F2"
  muted-foreground: "#69615D"
  sand: "#F6ECE6"
  accent: "#FFECE2"
  border: "#E5DCD7"
  input: "#8E847E"
  primary: "#B65400"
  primary-hover: "#9C4700"
  primary-foreground: "#FFFFFF"
  primary-ink: "#A54B00"
  brand: "#E16600"
  destructive: "#E7000B"
  whatsapp: "#15803D"
  whatsapp-hover: "#166534"
typography:
  display:
    fontFamily: Newsreader
    fontSize: 64px
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: -0.022em
  title:
    fontFamily: Newsreader
    fontSize: 46px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.016em
  lead:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  card-title:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
  small:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  eyebrow:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.14em
rounded:
  sm: 6px
  md: 8px
  lg: 10px
  xl: 14px
  2xl: 18px
  full: 9999px
spacing:
  gutter-mobile: 16px
  gutter-tablet: 24px
  gutter-desktop: 32px
  container: 1152px
  section-mobile: 80px
  section-tablet: 112px
  section-desktop: 128px
  header-gap: 48px
  nav-height: 64px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    height: 48px
  button-whatsapp:
    backgroundColor: "{colors.whatsapp}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    height: 48px
  button-whatsapp-hover:
    backgroundColor: "{colors.whatsapp-hover}"
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
  section-sand:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.foreground}"
  lead:
    textColor: "{colors.muted-foreground}"
    typography: "{typography.lead}"
  chip:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary-ink}"
    rounded: "{rounded.full}"
  icon:
    textColor: "{colors.brand}"
    size: 20px
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  input-outline:
    backgroundColor: "{colors.input}"
    width: 1px
  card:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.xl}"
    padding: 24px
  media-frame:
    backgroundColor: "{colors.muted}"
    rounded: "{rounded.2xl}"
  eyebrow:
    textColor: "{colors.primary-ink}"
    typography: "{typography.eyebrow}"
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    height: 40px
---

# Kairos Transcultural: design system and 2027 redesign spec

This file is the single source of truth for Workers 2, 3 and 4. If code and this file disagree,
follow this file. If this file is silent, choose the most restrained option that obeys the rules
below, and write it down in your report.

## Overview

Kairos Transcultural is a two-week Christian mission experience: the Kairos course (theory) and a
transcultural stay with the Batwa communities in Uganda (practice). The audience is Romanian
Christians who decide to apply, and the people who must trust the organisers enough to send a
WhatsApp message. The admin area serves two or three organisers who manage participants.

**Taste thesis.** A warm documentary. The photographs carry the emotion; the type carries the
authority; the interface steps back. It feels like a well-made printed field report, not a SaaS
landing page.

- **Restrained:** one accent hue (burnt orange, hue 50), warm neutrals, no gradients, no glow,
  no decorative blobs, no badges for effect.
- **Editorial:** a classical serif (Newsreader) for display headings only; Inter for everything
  else. Left-aligned reading columns, generous whitespace, hairline rules instead of boxes.
- **Photography-forward:** large, calm, rounded photo frames without shadows. One dark ink band
  for the gallery so the photos glow.
- **As simple as possible, but not simpler:** fewer boxes, fewer shadows, fewer colours, fewer
  JS listeners. Keep every word of copy. Add structure only where it improves reading or access.

Signature moment: the hero. A large serif `Kairos Transcultural 2027` on white beside the
full-height sunset boat photograph, a quiet "seats taken" line with a thin capacity bar, and two
calm buttons.

### Hard rules (owner decisions, apply to every worker)

1. **Year.** Change `2026` to `2027` only in these places: `src/app/layout.tsx` (metadata title,
   Open Graph title, Open Graph image alt, Twitter title), `src/components/landing/Hero.tsx` (H1),
   `src/components/landing/Navbar.tsx` (wordmark `Kairos 2026`), and
   `src/components/admin/CohortSelector.tsx:176` (placeholder `ex: Kairos 2026`). Change nothing
   else. Keep `Imagini din Kairos Transcultural 2023, 2024 și 2025` and all gallery `alt` texts.
2. **Copy is frozen.** Keep all Romanian copy byte-for-byte: punctuation, diacritics (comma-below
   `ș ț`), capitalisation, and existing quirks such as `cursrul Kairos` (FAQ answer 4) and
   `Claritate în chemarea` (Impact item 2). You may change markup, element type (for example `h3`
   to `p`), classes and visual position, but the DOM reading order of text must stay the same.
   Do not delete a text block. Do not add marketing copy. CSS `text-transform: uppercase` is
   allowed because the source text stays the same.
3. **Accessibility-only text** is allowed (`aria-label`, `sr-only` text, skip link, `alt` for an
   image that has none). Use only the exact strings in [Accessibility text](#accessibility-text-the-complete-list).
   Report every one you add.
4. **Palette.** Keep the logo files and the existing hues. New tokens below are only tints and
   shades of the existing hues (orange hue 50, warm sand hue 53, the existing green and red).
5. **Do not break:** login, signup, auth callback, pending-approval, admin, API routes (including
   `src/app/api/webhooks/tally/route.ts`), Supabase calls, `src/middleware.ts`. Do not touch
   `supabase/`, `.env*`, `wrangler.jsonc`, `open-next.config.ts`. No deploys, no messages.
6. **Dependencies.** Add no new runtime dependency. Everything below uses what is installed:
   Next 16.5, React 19.2, Tailwind 4.1, `tw-animate-css`, Radix, `embla-carousel-react`,
   `lucide-react`, `next/font/google`, `next/image`.

## Colors

One accent hue, used in three strengths, on warm neutrals. The original brand orange `#E16600`
stays as `brand`, but it fails WCAG AA as text and as a fill behind white text (3.44:1 on white,
2.96:1 on sand). So text and fills use darker shades of the **same hue 50**.

| Token (CSS var) | oklch | ≈ Hex | Role |
| --- | --- | --- | --- |
| `--background` | `oklch(1 0 0)` | `#FFFFFF` | Page and card surface |
| `--foreground` | `oklch(0.21 0.012 50)` | `#1D1713` | Ink: headings, body, dark gallery band |
| `--muted` | `oklch(0.975 0.007 53)` | `#FBF6F2` | Quiet fills: media placeholders, tab list, table header |
| `--muted-foreground` | `oklch(0.5 0.012 50)` | `#69615D` | Secondary text, captions, lead paragraphs |
| `--sand` (new) | `oklch(0.949 0.0135 53)` | `#F6ECE6` | Section band, footer, auth background (existing footer colour) |
| `--secondary` | `oklch(0.975 0.007 53)` | `#FBF6F2` | shadcn secondary (same as muted) |
| `--secondary-foreground` | `oklch(0.21 0.012 50)` | `#1D1713` | Text on secondary |
| `--accent` | `oklch(0.955 0.025 50)` | `#FFECE2` | Hover fill for ghost/outline, icon chips, selection |
| `--accent-foreground` | `oklch(0.21 0.012 50)` | `#1D1713` | Text on accent |
| `--border` | `oklch(0.9 0.012 53)` | `#E5DCD7` | Hairlines, card borders, dividers (decorative) |
| `--input` | `oklch(0.62 0.015 53)` | `#8E847E` | Input, select and outline-button borders (3.66:1, meets 1.4.11) |
| `--primary` | `oklch(0.56 0.148 50)` | `#B65400` | Primary button fill, focus ring, large orange text |
| `--primary-hover` (new) | `oklch(0.5 0.132 50)` | `#9C4700` | Primary button hover and press |
| `--primary-foreground` | `oklch(1 0 0)` | `#FFFFFF` | Text on primary |
| `--primary-ink` (new) | `oklch(0.52 0.138 50)` | `#A54B00` | Small orange text: eyebrows, links, roles, footer text |
| `--brand` (new) | `#E16600` | `#E16600` | Original orange: decorative icons, capacity bar, eyebrow on the dark band |
| `--ring` | `oklch(0.56 0.148 50)` | `#B65400` | Focus outline (same as primary) |
| `--destructive` | `oklch(0.577 0.245 27.325)` | `#E7000B` | Keep as is (already 4.76:1 with white) |
| `--popover`, `--card` | `oklch(1 0 0)` | `#FFFFFF` | Keep white |
| `--popover-foreground`, `--card-foreground` | `oklch(0.21 0.012 50)` | `#1D1713` | Ink |

WhatsApp buttons keep the existing Tailwind green, one step darker: `bg-green-700`
(`#15803D`, 5.02:1 with white) and `hover:bg-green-800` (`#166534`). `bg-green-600` fails
(3.30:1). The frontmatter lists `whatsapp` for reference only: do not add a CSS variable for it;
use the Tailwind classes.

Leave the `.dark` block, `--chart-*` and `--sidebar-*` in `globals.css` unchanged. The site has
no dark mode and no theme toggle.

### Verified WCAG 2.2 AA pairs

Computed with the WCAG relative-luminance formula from the oklch values above (sRGB, after gamut
mapping). AA needs 4.5:1 for normal text, 3:1 for large text (≥24px, or ≥18.66px at weight 700)
and for UI boundaries and focus indicators.

| Foreground | Background | Ratio | Allowed use |
| --- | --- | --- | --- |
| foreground `#1D1713` | white | 17.75 | All text |
| foreground | sand `#F6ECE6` | 15.27 | All text |
| muted-foreground `#69615D` | white | 6.02 | All text |
| muted-foreground | sand | 5.18 | All text |
| muted-foreground | muted `#FBF6F2` | 5.60 | All text |
| white | primary `#B65400` | 4.92 | Button labels, any size |
| white | primary-hover `#9C4700` | 6.32 | Button labels on hover |
| primary `#B65400` | white | 4.92 | Text any size, focus ring |
| primary | sand | 4.23 | Large text and focus ring only |
| primary-ink `#A54B00` | white | 5.81 | Small orange text |
| primary-ink | sand | 5.00 | Small orange text |
| primary-ink | accent `#FFECE2` | 5.07 | Badge text, chips |
| brand `#E16600` | white | 3.44 | Decorative or large graphics only, never body text |
| brand | sand | 2.96 | Decorative only |
| brand | foreground `#1D1713` | 5.16 | Eyebrow text and focus ring on the dark band |
| sand | foreground | 15.27 | Headings on the dark band |
| `sand/70` (≈ `#B5ACA7`) | foreground | 7.97 | Secondary text on the dark band |
| input `#8E847E` | white | 3.66 | Input and outline-button borders |
| white | green-700 `#15803D` | 5.02 | WhatsApp button label |
| white | destructive `#E7000B` | 4.76 | Destructive button, "Locuri epuizate" block |

Failing pairs in the current site (fixed by the tokens above): white on `#E16600` 3.44 (all
primary buttons), `#E16600` on `#F6ECE6` 2.96 (whole footer), `text-primary` on white 3.44
(hero highlight, eyebrows, organiser roles), white on `green-600` 3.30 (WhatsApp),
`text-muted-foreground #737373` on sand 4.07, `outline-ring/50` focus ring ≈1.9.

### Colour rules

- Use one accent per view. Orange appears as: eyebrow text, the primary button, icons, the
  capacity bar, and focus. Nothing else is orange.
- Never put `brand` (`#E16600`) text on white or sand. Use `primary-ink` for small text and
  `primary` for large text and fills.
- Never use opacity to make a colour lighter for text (`text-primary/80`). Use a token.
  Exception: `text-sand/70` on the dark band (verified 7.97:1).
- Remove all inline `style={{ color: '#E16600' }}` and `style={{ backgroundColor: '#F6ECE6' }}`.
  Use `text-primary-ink`, `text-primary` and `bg-sand`.
- Admin status colours may use the existing Tailwind semantic pairs `bg-green-100 text-green-800`
  and `bg-red-100 text-red-800`. Replace `orange`, `yellow`, `blue` and `purple` with
  `bg-accent text-primary-ink` (attention) or `bg-muted text-foreground` (neutral).

## Typography

### Decision: Newsreader for display, Inter for everything else

A display serif is the single largest upgrade available without new copy: it changes the site
from a generic template into an editorial document. Newsreader is a variable serif designed for
reading and headlines, with an optical-size axis (`opsz` 6 to 72), so the large H1 gets
display-cut letterforms automatically. Inter stays for UI and body text.

Romanian coverage was verified on the actual Google Fonts files: with
`subsets: ['latin', 'latin-ext']`, both Inter and Newsreader contain `Ă ă Â â Î î Ș ș Ț ț` and
the legacy cedilla forms `Ş ş Ţ ţ`. `â` and `î` come from `latin`; `ă ș ț` come from
`latin-ext`. Both subsets are required. (Instrument Serif lacks `Ţ ţ`; do not use it.)

### The font bug (P0)

`src/app/layout.tsx:7` creates Inter with `variable: "--font-inter"`, but
`src/app/globals.css:9` maps `--font-sans: var(--font-geist-sans)`, which is never defined. So
`font-sans` is invalid and the browser falls back to its default font. The screenshots show the
result: a system sans with Romanian letters `ă ș ț` drawn from a different, heavier fallback face
(look at `Biblică`, `Experiență`, `Întrebări` in the before screenshots), and `font-bold` headings
that render at regular weight. `--font-mono` points to an undefined `--font-geist-mono` too.

Fix (Worker 4 in `layout.tsx`, Worker 2 in `globals.css`):

```ts
// src/app/layout.tsx
import { Inter, Newsreader } from "next/font/google"

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
})

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  variable: "--font-newsreader",
  display: "swap",
  axes: ["opsz"],
})

// Put both variables on <html>, so the html element and every descendant can resolve them:
// <html lang="ro" className={`${inter.variable} ${newsreader.variable}`} suppressHydrationWarning>
// <body className="bg-background font-sans text-foreground antialiased">
```

Load only the normal (roman) style of Newsreader. Do not load italics.

### Type scale

The four custom sizes are Tailwind theme tokens (defined by Worker 2, see the CSS contract
below), so `text-display`, `text-title`, `text-lead` and `text-eyebrow` set size, line height,
tracking and weight in one class. Display sizes are fluid (`clamp`) between 360px and 1440px
viewports, so no breakpoint classes are needed.

| Role | Classes | Size (360 → 1440) | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Display (H1) | `font-serif text-display` | 36 → 64px | 1.04 | -0.022em | 500 | Hero H1 only |
| Title (H2) | `font-serif text-title` | 32 → 46px | 1.08 | -0.016em | 500 | Every section H2 |
| Eyebrow | `text-eyebrow uppercase text-primary-ink` | 12px | 16px | 0.14em | 600 | Line above an H2 |
| Lead | `text-lead text-muted-foreground` | 18 → 20px | 1.6 | 0 | 400 | First paragraph after an H2, hero paragraph |
| Pull line | `font-serif text-2xl leading-snug text-foreground` | 24px | 1.375 | 0 | 400 | Experience question line only |
| Card title (H3) | `text-base font-semibold text-foreground` | 16px | 1.4 | 0 | 600 | Feature items, fact cards, FAQ is separate |
| Name (H3) | `font-serif text-2xl font-medium` | 24px | 1.25 | 0 | 500 | Organiser names |
| FAQ question | `text-base md:text-lg font-medium` | 16 → 18px | 1.45 | 0 | 500 | Accordion trigger |
| Body | `text-base leading-relaxed` | 16px | 1.625 | 0 | 400 | Paragraphs |
| Small | `text-sm` | 14px | 1.5 | 0 | 400/500 | Descriptions in grids, roles, labels |
| Caption | `text-xs` | 12px | 1.33 | 0 | 400/500 | Footer "Admin", meta |
| Wordmark | `font-serif text-xl font-semibold` (nav), `font-serif text-2xl font-medium` (footer) | 20 / 24px | 1.2 | 0 | 600 / 500 | `Kairos 2027`, `Kairos Transcultural` |
| Numbers | add `tabular-nums` | n/a | n/a | n/a | n/a | Seat counter, admin stats, dates, gallery counter |

Rules:

- Serif (`font-serif`) is allowed only on: hero H1, section H2s, the Experience question line,
  organiser names, and the two wordmarks (nav, footer, admin header). Everything else is Inter.
- Change letter-spacing only through the `text-display`, `text-title` and `text-eyebrow` tokens.
  Do not add `tracking-*` classes anywhere else.
- Global base styles (Worker 2) apply `text-wrap: balance` to `h1, h2, h3` and
  `text-wrap: pretty` to `p`. Do not repeat these classes in components.
- Measure: a lead paragraph sits in a `max-w-2xl` header block; body paragraphs use
  `max-w-[65ch]`.
- `<strong>` inside lead paragraphs: `[&_strong]:font-semibold [&_strong]:text-foreground`.
- Keep `lang="ro"` on `<html>`. It makes `uppercase` produce correct Romanian capitals.

## Layout

### Container and grid

- `container-page` (custom utility, Worker 2): `mx-auto w-full max-w-[72rem]` with side padding
  16px (`< 640`), 24px (`≥ 640`), 32px (`≥ 1024`). At 1440px the content is 1088px wide. Use it in
  the navbar, every section and the footer, so all left edges line up.
- Narrow content (FAQ list) uses a 12-column grid inside `container-page`, not a smaller container.
- Breakpoints are Tailwind defaults. Verify at 360, 390, 768, 1024 and 1440 widths:
  - `< 640` (360, 390): one column everywhere. Full-width buttons in the hero.
  - `sm 640`: two-column feature grids.
  - `md 768`: two-column cards (details, organisers), hamburger menu still visible.
  - `lg 1024`: desktop navigation, split hero, split text and image sections, 4-column impact grid.
  - `xl 1280` and up: no new layout, only more whitespace.
- No horizontal scroll at 360px. No element may have a fixed width larger than 328px on mobile
  (admin `w-[180px]`/`w-[200px]` selects must become `w-full sm:w-[180px]`).

### Vertical rhythm

- `section-y` (custom utility, Worker 2): padding block 80px (`< 768`), 112px (`≥ 768`), 128px
  (`≥ 1024`). Every landing section uses it, except the hero.
- Section header block to content: `mt-12 md:mt-16`.
- Inside a header block: eyebrow, then H2 with `mt-3`, then lead with `mt-5`.
- Inside grids: `gap-x-8 gap-y-10` for hairline feature items; `gap-4 md:gap-6` for cards.
- `html { scroll-padding-top: 5rem }` (64px sticky nav + 16px air), so every `#anchor` lands
  below the navbar. Do not add `scroll-mt-*` classes.

### Section surfaces (strict alternation)

Backgrounds alternate so that no two neighbouring sections share a surface. This separates
sections without boxes or rules.

| # | Section | Surface | Classes |
| --- | --- | --- | --- |
| 1 | Hero | white | `bg-background` |
| 2 | VideoSection | sand | `bg-sand` |
| 3 | KairosCourse | white | `bg-background` |
| 4 | Experience | sand | `bg-sand` |
| 5 | Impact | white | `bg-background` |
| 6 | PracticalDetails | sand | `bg-sand` |
| 7 | ImageCarousel (gallery) | dark ink | `bg-foreground text-sand` |
| 8 | Organizers | sand | `bg-sand` |
| 9 | FAQ | white | `bg-background` |
| 10 | Footer | sand | `bg-sand` |

### Section header pattern (use it in every section)

Left-aligned. Never centre a section header or a multi-line paragraph.

```tsx
<div className="max-w-2xl">
  <p className="text-eyebrow uppercase text-primary-ink">Teoria</p>
  <h2 className="mt-3 font-serif text-title text-foreground">Cursul Kairos</h2>
  <p className="mt-5 text-lead text-muted-foreground">…existing copy…</p>
</div>
```

On the dark band: eyebrow `text-brand`, H2 `text-sand`, lead `text-sand/70`.

## Elevation & Depth

Depth comes from surface contrast (white on sand, photos on ink), not from shadows.

- No shadow on photos, videos, cards, accordion items or sections. Remove every `shadow-sm`,
  `shadow-lg` and `shadow-2xl` from landing components and from the `Card` primitive.
- Allowed shadows: `shadow-md` on floating layers only (dropdown menu, select content, popover,
  mobile menu panel) and `shadow-lg` on dialogs. The skip link gets `shadow-md` when visible.
- Borders: 1px `border-border` hairlines separate cards from the surface. Inputs and outline
  buttons use `border-input` because they are interactive boundaries.
- The navbar is a solid surface with a hairline bottom border: `bg-background/90 backdrop-blur-md`
  (static blur on a 64px bar is cheap; never animate it).
- Z-index scale (use only these): `z-10` carousel controls and in-flow overlays, `z-40` sticky
  header, `z-50` dialogs, popovers, toasts and the focused skip link. No arbitrary `z-[…]`.

## Shapes

The existing `--radius: 0.625rem` stays. Use the role, not a random step.

| Element | Class | Radius |
| --- | --- | --- |
| Buttons, inputs, selects, nav links, small chips | `rounded-md` | 8px |
| Menus, popovers, toasts, tab list | `rounded-lg` | 10px |
| Cards (fact cards, organiser cards, auth card, admin panels) | `rounded-xl` | 14px |
| Photos and video frames | `rounded-2xl` | 18px |
| Badges, round icon buttons, capacity bar | `rounded-full` | pill |

Icon-only controls on the landing page (carousel, mobile menu) are 44px squares (`size-11`).
Icons are `lucide-react`, stroke default, sizes: 16px in buttons (`size-4`), 20px in feature
items (`size-5`), 24px in fact cards (`size-6`). Icon colour: `text-brand` on white and sand,
`text-sand` on ink.

## Components

### Buttons (`src/components/ui/button.tsx`, Worker 2)

- Base: replace `transition-all` with
  `transition-[color,background-color,border-color,transform] duration-150 ease-out`. Add
  `active:translate-y-px`. Replace the ring focus with the outline focus:
  `outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`.
  Keep `disabled:opacity-50` and `disabled:pointer-events-none`.
- `default`: `bg-primary text-primary-foreground hover:bg-primary-hover`.
- `outline`: `border border-input bg-background text-foreground hover:bg-accent`. No `shadow-xs`.
- `secondary`: `bg-secondary text-secondary-foreground hover:bg-accent`.
- `ghost`: `hover:bg-accent hover:text-accent-foreground`.
- `link`: `text-primary-ink underline-offset-4 hover:underline`.
- `destructive`: keep, but use `hover:bg-destructive/90` only (it stays above 4.5:1).
- Sizes: keep `default h-10`, `sm h-9`, `icon size-10`. Change `lg` to
  `h-12 px-6 text-base has-[>svg]:px-5`. Landing-page buttons always use `size="lg"`.
- Do not pass colour overrides from call sites (remove `className="border-primary text-primary
  hover:bg-primary/10"` in Hero). The only allowed call-site colour override is the WhatsApp
  button: `className="bg-green-700 text-white hover:bg-green-800"`.

### Card (`src/components/ui/card.tsx`, Worker 2)

`Card` base becomes `flex flex-col gap-6 rounded-xl border border-border bg-card py-6
text-card-foreground`. Remove `bg-muted/50` and `shadow-sm`. `CardTitle` stays Inter
`font-semibold leading-tight`.

### Inputs, select, textarea (Worker 2)

`border-input bg-background` (not transparent), no `shadow-xs`, `h-10`, keep
`text-base md:text-sm` (16px on mobile prevents iOS zoom). Focus: `focus-visible:border-ring
focus-visible:ring-[3px] focus-visible:ring-ring/20` (the solid `border-ring` is the 3:1
indicator; the soft ring is extra). Placeholder `placeholder:text-muted-foreground`. Apply the
same to `select.tsx` trigger and `textarea.tsx`.

### Accordion (`src/components/ui/accordion.tsx`, Worker 2)

- Item: `border-b border-border` (also on the last item).
- Trigger: remove `hover:underline`; add `hover:text-primary-ink`, `transition-colors
  duration-150`, and the outline focus. Chevron: `size-5 text-muted-foreground transition-transform
  duration-200 ease-out`, rotates 180° when open (keep the existing selector).
- Content: keep `animate-accordion-up/down` (height animation on a small, isolated panel is an
  accepted exception) and add `motion-reduce:animate-none`.

### Dialog, alert dialog, dropdown, select content (Worker 2)

Overlay `bg-foreground/40` (not `bg-black/50`). Content `rounded-xl border-border`. Keep the
existing fade and zoom (`opacity` and `transform` only). Change the dialog close button text
from `Close` to `Închide` (`dialog.tsx:75`, accessibility-only text).

### Badge, tabs, table, avatar (Worker 2)

Badge `secondary` becomes `bg-accent text-primary-ink` (5.07:1). Tabs list `bg-muted`, active
trigger `bg-background text-foreground shadow-sm` (the only allowed small shadow, it marks
state). Table header cells `text-muted-foreground font-medium`, rows `border-border`. Avatar
fallback `bg-accent text-primary-ink`.

### Toaster (`src/components/ui/sonner.tsx`, Worker 2)

The app has no `ThemeProvider`, so `useTheme()` returns `system` and toasts render dark on a dark
OS while the site is light. Remove the `next-themes` usage and pass `theme="light"`.

### Feature item (pattern, no new component)

Used for the 4 course dimensions and the 4 impact items, so both read as one system:

```tsx
<div className="border-t border-border pt-5">
  <div className="flex items-center gap-3">
    <Icon className="size-5 text-brand" />
    <h3 className="text-base font-semibold text-foreground">{title}</h3>
  </div>
  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
</div>
```

### Fact card (pattern)

Used only in PracticalDetails:
`rounded-xl border border-border bg-card p-6 md:p-8`, icon `size-6 text-brand`, H3
`mt-5 text-base font-semibold`, description `mt-2 text-muted-foreground`.

### Media frame (pattern)

Every photo and video: `relative overflow-hidden rounded-2xl bg-muted` with a fixed aspect ratio
class (`aspect-[4/3]`, `aspect-video`, `aspect-[3/2]`) and `next/image` with `fill` and
`className="object-cover"` inside. No border, no shadow, no hover zoom.

## Do's and Don'ts

Do:

- Keep every Romanian string byte-for-byte. Compare with `git diff --word-diff` before you commit.
- Use tokens (`text-primary-ink`, `bg-sand`, `border-border`) and the four type tokens.
- Use real links (`<a href="#course">`) for in-page navigation.
- Give every image a known aspect ratio, so nothing shifts while it loads.
- Check every change at 360, 390, 768, 1024 and 1440 widths.

Don't:

- Don't add gradients, glows, blurs on photos, glass cards, parallax, scroll-jacking, counters
  that animate, or decorative shapes.
- Don't centre section headers or multi-line paragraphs.
- Don't add shadows to photos, cards or sections.
- Don't use raw hex values or inline `style` colours in components.
- Don't use `transition-all`, `h-screen` or `min-h-screen` (use `min-h-dvh` or `svh`).
- Don't animate `width`, `height`, `top`, `left`, `margin`, `padding`, `filter` or
  `backdrop-filter` (accordion height is the one exception).
- Don't add `motion/react` or any other animation library.

## Motion

Motion is feedback, not decoration. CSS only. Composite properties (`transform`, `opacity`) only.

| Token | Value | Use |
| --- | --- | --- |
| Feedback | `duration-150 ease-out` | Hover and press: colour, background, border, `translate-y-px` |
| UI transition | `duration-200 ease-out` | Accordion chevron, mobile menu entrance |
| Entrance (one time) | `duration-500 ease-out` | Hero text block on first paint only |
| Carousel slide | Embla default | User or autoplay slide change |
| Autoplay interval | 6000ms | Gallery |

Rules:

1. Use only Tailwind's built-in `ease-out`. No custom cubic-bezier curves.
2. Hero entrance: the hero text wrapper gets
   `motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500`.
   Never animate the hero image (it is the LCP element). Nothing else animates on load.
3. No scroll-triggered reveals. They hide content from full-page screenshots and slow readers.
4. Mobile menu panel: `animate-in fade-in slide-in-from-top-1 duration-200`. No exit animation.
5. Hover never moves an element more than 1px. Photos never scale on hover.
6. Global reduced-motion guard in `globals.css` (Worker 2):

   ```css
   @media (prefers-reduced-motion: reduce) {
     *, ::before, ::after {
       animation-duration: 0.01ms !important;
       animation-iteration-count: 1 !important;
       transition-duration: 0.01ms !important;
       scroll-behavior: auto !important;
     }
   }
   ```

7. Smooth anchor scrolling comes from CSS only:
   `@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth } }`.
   Remove `scrollIntoView` and the scroll listener from `Navbar.tsx`.
8. Gallery autoplay (WCAG 2.2.2 Pause, Stop, Hide) must:
   - have a visible pause/play button;
   - start paused when `prefers-reduced-motion: reduce` matches;
   - pause while the pointer is over the carousel or focus is inside it;
   - pause while the section is off-screen (one `IntersectionObserver`) and while
     `document.hidden` is true;
   - resume only if the user has not pressed pause.

## Accessibility (WCAG 2.2 AA targets)

- **Landmarks:** `<header>` (navbar) → `<main id="main" tabIndex={-1} className="outline-none">`
  → `<footer>`. Today `src/app/page.tsx:22` wraps the navbar and footer inside `<main>`.
- **Skip link:** the first focusable element in `<body>` (layout), targeting `#main`. Every page
  that renders under the root layout must have an element with `id="main"`: home `main`,
  login, signup and pending-approval wrappers, and the admin dashboard `<main>`.
- **Headings:** exactly one H1 per page (hero H1 on `/`). Every section has one H2. Fix
  `VideoSection.tsx:5-10`: the eyebrow `h2` becomes a `p`, the `h3` `Kairos Transcultural`
  becomes the `h2`. The footer `h3` (`Footer.tsx:11`) becomes a `p` (it is a wordmark, not a
  section heading). The admin dashboard H1 stays.
- **Focus:** visible 2px `outline-ring` with 2px offset on every interactive element (meets 2.4.7
  and 1.4.11 on white and sand; on the dark band use `focus-visible:outline-brand`). Never
  `outline-none` without a replacement. Sticky header must not cover the focused element: the
  `scroll-padding-top` rule handles this (2.4.11).
- **Target size (2.5.8):** all landing controls ≥ 44×44px; admin icon buttons ≥ 36px
  (`size-9`), never the 8px gallery dots.
- **Keyboard:** mobile menu opens with Enter or Space, closes with Escape and returns focus to the
  menu button. Carousel previous/next/pause are native buttons. FAQ uses the Radix accordion
  (arrow keys work).
- **Forms:** labels exist (keep). Add `autoComplete` (`email`, `current-password`,
  `new-password`, `name`). Show errors next to the form, not only in a toast: render the same
  error string that the toast shows in a `<p role="alert" className="text-sm text-destructive">`
  above the submit button. No new strings.
- **Images:** keep all existing `alt` texts. The hero photo is decorative in context: `alt=""`.
- **Embeds:** keep the iframe `title` attributes.
- **Motion:** see Motion rules 6 to 8.
- **Language:** `lang="ro"` stays.

### Accessibility text (the complete list)

These are the only new strings allowed. Each worker must list the ones they add in their report.

| # | Where | Element | Exact text |
| --- | --- | --- | --- |
| A1 | `layout.tsx` | Skip link | `Sari la conținutul principal` |
| A2 | `Navbar.tsx` | `<nav aria-label>` | `Navigare principală` |
| A3 | `Navbar.tsx` | Menu button `aria-label` (closed / open) | `Deschide meniul` / `Închide meniul` |
| A4 | `Hero.tsx`, `PracticalDetails.tsx`, `Organizers.tsx` | `sr-only` span inside every `target="_blank"` link | ` (se deschide într-o filă nouă)` (leading space) |
| A5 | `ImageCarousel.tsx` | Previous / next `aria-label` | `Imaginea anterioară` / `Imaginea următoare` |
| A6 | `ImageCarousel.tsx` | Pause / play `aria-label` | `Oprește derularea automată` / `Pornește derularea automată` |
| A7 | `ImageCarousel.tsx` | Visible counter (numerals only) | `{n} / 16`, `aria-hidden="true"` |
| A8 | `dialog.tsx` | Close button `sr-only` | `Închide` (replaces `Close`) |
| A9 | `CohortSelector.tsx` | Icon buttons `aria-label` | `Adaugă cohortă`, `Editează cohorta`, `Șterge cohorta` |
| A10 | `AdminManagement.tsx` | Icon buttons `aria-label` | `Aprobă administratorul`, `Revocă accesul` |
| A11 | `ParticipantsList.tsx` | Actions trigger `aria-label` | `Acțiuni` |
| A12 | `ParticipantsList.tsx` | Form toggle: `aria-label` plus `aria-pressed={form_completed}` | `Formular completat` |
| A13 | `src/app/admin/page.tsx` | Loading spinner wrapper `role="status"` with `aria-label` | `Se încarcă` |

The capacity bar in the hero is `aria-hidden="true"` (the text already states the numbers).
Lucide icons are `aria-hidden` by default in `lucide-react@0.562`; do not add labels to icons that
sit next to text.

## Performance budget

### Facts from the audit

- `public/images/hero-boat.jpg` is a **PNG** file (magic bytes `89 50 4E 47`) named `.jpg`,
  2044×1920, 1.8MB, loaded as a CSS background (no priority, no preload, not discoverable early).
  `layout.tsx:37-44` declares it as a 1920×1080 Open Graph JPEG: both wrong.
- Portraits: `florin.png` 1310×1310 2.2MB and `ionut.png` 1000×1000 1.5MB, shown at ≤ 560px.
- Gallery: `20240429_092500.jpg` 4000×3000 3.6MB, `IMG20251214154138.jpg` 3264×2448 3.7MB,
  `IMG20251214164539.jpg` 4096×3072 6.9MB, `IMG20251214164738.jpg` 4096×3072 6.2MB. The 16
  gallery files total ≈ 23MB.
- `kairos-course.avif` is 7900×5256 (41 megapixels, ≈166MB decoded in memory on a phone).
- Logos: `apme-logo.png` 3426×1237 and `tlf-logo.png` 2201×1703, shown at 56px high.
- Production runs on Cloudflare Workers through OpenNext **without an `IMAGES` binding**. The
  OpenNext image handler then returns the original file for every `/_next/image` request (see
  `node_modules/@opennextjs/cloudflare/dist/cli/templates/images.js`). So `next/image`
  optimisation does not resize anything in production, and each image costs a Worker request.
- Two YouTube iframes load eagerly (each pulls ≈ 1MB of YouTube JS).

### Decisions (Worker 4)

1. Set `images: { unoptimized: true }` in `next.config.ts`, with a comment: "Cloudflare Workers
   deploy has no IMAGES binding; sources in public/images are pre-sized." `next/image` still
   gives lazy loading, `preload`, intrinsic sizing and `sizes`, and the files are served directly
   as static assets. If the owner later adds Cloudflare Images, remove this line.
2. Pre-size the assets once with the installed `ffmpeg` (verified to work here; it encodes
   `libwebp` and decodes the AVIF):

   ```bash
   cd public/images
   ffmpeg -i hero-boat.jpg -vf "scale=1600:-2" -c:v libwebp -quality 80 hero-boat.webp        # ≈ 38KB
   ffmpeg -i hero-boat.jpg -vf "scale=1200:630:force_original_aspect_ratio=increase,crop=1200:630" -q:v 3 og-image.jpg  # ≈ 65KB
   ffmpeg -i florin.png -vf "scale=1000:-2" -c:v libwebp -quality 80 florin.webp            # ≈ 71KB
   ffmpeg -i ionut.png -vf "scale=1000:-2" -c:v libwebp -quality 80 ionut.webp              # ≈ 49KB
   ffmpeg -i kairos-course.avif -vf "scale=1600:-2" -c:v libwebp -quality 80 kairos-course.webp  # ≈ 85KB
   # Gallery: resize in place only the four files wider than 2048px (keeps paths and alt texts)
   for f in gallery/20240429_092500.jpg gallery/IMG20251214154138.jpg gallery/IMG20251214164539.jpg gallery/IMG20251214164738.jpg; do
     ffmpeg -y -i "$f" -vf "scale=2048:-2" -q:v 3 "/tmp/$(basename "$f")" && mv "/tmp/$(basename "$f")" "$f"
   done
   # Logos: same artwork, smaller files, transparency kept
   ffmpeg -y -i apme-logo.png -vf "scale=640:-2" /tmp/apme-logo.png && mv /tmp/apme-logo.png apme-logo.png
   ffmpeg -y -i tlf-logo.png -vf "scale=480:-2" /tmp/tlf-logo.png && mv /tmp/tlf-logo.png tlf-logo.png
   ```

   Keep the original `hero-boat.jpg`, `florin.png`, `ionut.png` and `kairos-course.avif` files
   (external caches may link them). After resizing the logos, read their new pixel sizes and use
   them as `width`/`height`.
3. Every `<img>` and CSS background image becomes `next/image`:

   | Image | Props |
   | --- | --- |
   | Hero `hero-boat.webp` | `fill preload sizes="(min-width: 1024px) 50vw, 100vw" alt=""` (Next 16: `priority` is deprecated, use `preload`) |
   | Course `kairos-course.webp` | `fill sizes="(min-width: 1024px) 544px, 100vw"` |
   | Experience `batwa-tribe.avif` | `fill sizes="(min-width: 1024px) 544px, 100vw"` |
   | Gallery slides | `fill sizes="(min-width: 1024px) 830px, 88vw"`, lazy (default) |
   | Organisers `florin.webp`, `ionut.webp` | `fill sizes="(min-width: 768px) 544px, 100vw"` |
   | Footer logos | `width` and `height` from the resized files, `className="h-12 w-auto md:h-14"` |

4. YouTube: add `loading="lazy"` to both iframes and switch the host to
   `https://www.youtube-nocookie.com/embed/…` (same video IDs, keep `?rel=0` on the promo). Keep
   the default referrer policy (YouTube rejects embeds without a referrer).
5. Fonts: `display: "swap"`, variable files, `latin` + `latin-ext` only.
6. Remove the inline `<script>` in `layout.tsx:63-85` that patches `console.error`. It hides real
   hydration errors and runs before every page.
7. Budget for `/` on a 390px phone: LCP image ≤ 60KB, total image bytes before first scroll
   ≤ 150KB, no layout shift from images (CLS ≤ 0.05), no YouTube requests before the video
   section is near the viewport.

## Copy guardrails

- Frozen strings that look odd but must not change: `cursrul Kairos` (FAQ), `Claritate în chemarea`
  (Impact), `Kairos Transcultural Promo` (iframe title), `Mai multe informații`,
  `Document cu Informații Complete`, `Întrebări Frecvente`, `Detalii Practice`.
- The footer year comes from `new Date().getFullYear()`. It is not copy; keep it dynamic.
- Before committing, run `git diff -U0 -- src | grep -E '^[-+]' | grep -vE '^(\+\+\+|---)'` and
  read every changed line that contains Romanian text. Only the 2026→2027 lines and the
  accessibility strings above may differ.

## Implementation blueprint

### Worker 2: foundation (`globals.css`, `Navbar`, `Hero`, `Footer`, `src/components/ui/*`)

#### 1. `src/app/globals.css` contract

Keep the file structure. Make these changes (this block was compile-tested with the project's
Tailwind 4.1.18; every class below generates):

```css
@theme inline {
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  --font-serif: var(--font-newsreader), ui-serif, Georgia, serif;
  /* delete the --font-mono line: Geist Mono is not loaded; Tailwind's default mono stack applies */
  /* keep all existing --color-* and --radius-* mappings, and add: */
  --color-primary-hover: var(--primary-hover);
  --color-primary-ink: var(--primary-ink);
  --color-brand: var(--brand);
  --color-sand: var(--sand);
}

@theme {
  --text-display: clamp(2.25rem, 1.667rem + 2.593vw, 4rem);
  --text-display--line-height: 1.04;
  --text-display--letter-spacing: -0.022em;
  --text-display--font-weight: 500;
  --text-title: clamp(2rem, 1.708rem + 1.296vw, 2.875rem);
  --text-title--line-height: 1.08;
  --text-title--letter-spacing: -0.016em;
  --text-title--font-weight: 500;
  --text-lead: clamp(1.125rem, 1.083rem + 0.185vw, 1.25rem);
  --text-lead--line-height: 1.6;
  --text-eyebrow: 0.75rem;
  --text-eyebrow--line-height: 1rem;
  --text-eyebrow--letter-spacing: 0.14em;
  --text-eyebrow--font-weight: 600;
}

:root {
  --radius: 0.625rem;
  --background: oklch(1 0 0);
  --foreground: oklch(0.21 0.012 50);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.21 0.012 50);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.21 0.012 50);
  --primary: oklch(0.56 0.148 50);
  --primary-hover: oklch(0.5 0.132 50);
  --primary-foreground: oklch(1 0 0);
  --primary-ink: oklch(0.52 0.138 50);
  --brand: #e16600;
  --sand: oklch(0.949 0.0135 53);
  --secondary: oklch(0.975 0.007 53);
  --secondary-foreground: oklch(0.21 0.012 50);
  --muted: oklch(0.975 0.007 53);
  --muted-foreground: oklch(0.5 0.012 50);
  --accent: oklch(0.955 0.025 50);
  --accent-foreground: oklch(0.21 0.012 50);
  --destructive: oklch(0.577 0.245 27.325);
  --border: oklch(0.9 0.012 53);
  --input: oklch(0.62 0.015 53);
  --ring: oklch(0.56 0.148 50);
  /* keep --chart-* and --sidebar-* unchanged */
}

@utility container-page {
  margin-inline: auto;
  width: 100%;
  max-width: 72rem;
  padding-inline: 1rem;
  @variant sm { padding-inline: 1.5rem; }
  @variant lg { padding-inline: 2rem; }
}

@utility section-y {
  padding-block: 5rem;
  @variant md { padding-block: 7rem; }
  @variant lg { padding-block: 8rem; }
}

@layer base {
  * { @apply border-border; }
  html { scroll-padding-top: 5rem; }
  @media (prefers-reduced-motion: no-preference) {
    html { scroll-behavior: smooth; }
  }
  body { @apply bg-background text-foreground; }
  h1, h2, h3 { text-wrap: balance; }
  p { text-wrap: pretty; }
  ::selection { background-color: var(--accent); color: var(--foreground); }
  :focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
}

/* plus the reduced-motion block from the Motion section */
```

Remove `outline-ring/50` from the `*` rule (it set a 50%-alpha outline colour that fails 3:1).

#### 2. `src/components/landing/Navbar.tsx`

- Structure: `<header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">`
  → `<nav aria-label="Navigare principală" className="container-page flex h-16 items-center justify-between">`.
- Wordmark: `<a href="#hero" className="font-serif text-xl font-semibold text-foreground">Kairos 2027</a>`.
- Desktop links (`hidden lg:flex items-center gap-1`): `<a href={item.href}>` with
  `rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground`.
  Keep `navItems` order and names exactly.
- Mobile (`lg:hidden`): `Button variant="ghost" size="icon"` with `className="size-11"`,
  `aria-expanded`, `aria-controls="mobile-menu"`, `aria-label` A3. Panel `id="mobile-menu"`:
  `absolute inset-x-0 top-full border-b border-border bg-background shadow-md` with
  `animate-in fade-in slide-in-from-top-1 duration-200`; links `block px-4 py-3 text-base
  font-medium` inside `container-page` (each ≥ 48px tall). Close on link click and on Escape
  (one `keydown` listener while open); on Escape return focus to the menu button.
- Delete: the `isAdmin` state and effect (the navbar only renders on `/`), the scroll listener and
  `isScrolled`, `scrollToSection`. The transparent-over-photo state goes away.

#### 3. `src/components/landing/Hero.tsx`

- Section: `<section id="hero" className="grid bg-background lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2">`.
- Image column (first in DOM, stays first on mobile):
  `<div className="relative h-[40svh] min-h-64 lg:order-last lg:h-auto">` with `next/image`
  `src="/images/hero-boat.webp" alt="" fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover"`.
  Delete the CSS background and both gradient overlays.
- Text column: `flex items-center px-4 py-12 sm:px-6 md:py-16 lg:py-20 lg:pr-16 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))]`
  (the left padding aligns the H1 with the navbar wordmark and the container edge). Inner wrapper
  `w-full max-w-xl` plus the hero entrance classes from Motion rule 2.
- H1: `font-serif text-display text-foreground` with text `Kairos Transcultural 2027`.
  Verify it wraps to at most two lines at 390 and 1440 (three lines are acceptable at 1024).
- Lead: `mt-6 text-lead text-muted-foreground`; the highlighted span becomes
  `font-medium text-primary-ink` (was `text-primary font-semibold`, 3.44:1).
- Counter (same text nodes, new presentation):

  ```tsx
  const ratio = capacity > 0 ? Math.min(confirmedCount / capacity, 1) : 0
  // …
  <div className="mt-8 max-w-xs">
    <p className="text-lg font-medium text-foreground">
      Locuri ocupate:{' '}
      <span className={`tabular-nums font-semibold ${isFull ? 'text-destructive' : 'text-primary-ink'}`}>{confirmedCount}</span>
      <span className="tabular-nums text-muted-foreground"> / {capacity}</span>
    </p>
    <div aria-hidden="true" className="mt-3 h-1 overflow-hidden rounded-full bg-sand">
      <div className="h-full origin-left rounded-full bg-brand" style={{ transform: `scaleX(${ratio})` }} />
    </div>
  </div>
  ```

- Full state: keep the block and both strings; classes `mt-10 inline-block rounded-xl bg-destructive px-6 py-4 text-white`.
- CTAs: `mt-10 flex flex-col gap-3 sm:flex-row`. Primary `Button size="lg" asChild` →
  `<Link href="#signup">Înscrie-te acum</Link>`. Secondary `Button size="lg" variant="outline" asChild`
  → the Google Docs link, `Info` icon, text `Mai multe informații`, then the A4 `sr-only` span.
- Hero stays a Client Component only if it needs to; it has no state, so remove `'use client'`.

#### 4. `src/components/landing/Footer.tsx`

- Remove `'use client'` and the unused `Button` and `MessageCircle` imports. Remove all inline
  `style` props.
- `<footer className="bg-sand py-14 md:py-16">` → `container-page flex flex-col items-center gap-8 text-center`.
- Wordmark `<p className="font-serif text-2xl font-medium text-primary">Kairos Transcultural</p>`
  (was `h3`; `primary` on sand is 4.23:1, valid for 24px large text).
- Logos: `flex flex-wrap items-center justify-center gap-10`, two `next/image` with the resized
  pixel sizes, `alt="APME"` and `alt="TLF"` unchanged.
- Copyright `text-sm text-primary-ink`; `Admin` as `next/link` `text-xs text-primary-ink
  underline-offset-4 hover:underline`.

#### 5. `src/components/ui/*`

Apply the Components section: `button`, `card`, `input`, `textarea`, `select`, `accordion`,
`dialog`, `alert-dialog`, `dropdown-menu`, `badge`, `tabs`, `table`, `avatar`, `sonner`.
Change classes only; do not change component APIs or exports.

### Worker 3: content sections, auth pages, admin polish

Use the patterns from Layout and Components. Text nodes stay identical and in the same DOM order.

#### `VideoSection.tsx` (sand)

`section-y bg-sand` → `container-page`. Header pattern with the eyebrow `p` (was `h2`),
H2 `Kairos Transcultural` (was `h3`), lead paragraph. Video: `mt-12 md:mt-16 relative aspect-video
overflow-hidden rounded-2xl bg-foreground/5` with the iframe `absolute inset-0 size-full`,
`loading="lazy"`, `youtube-nocookie.com` host, same `title`. Remove `shadow-2xl`.

#### `KairosCourse.tsx` (white)

`section-y bg-background` → `container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16`.
Left: header pattern (eyebrow `Teoria`, H2, lead with the `<strong>` styling), then
`mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2` of four feature items (one column below 640px).
Right: media frame `aspect-[4/3]` with `kairos-course.webp`, `alt="Studiu Kairos"`.

#### `Experience.tsx` (sand)

`section-y bg-sand` → same grid. Keep the DOM order (image first, text second) and the mobile
order (text first): image `order-2 lg:order-1`, text `order-1 lg:order-2`. Text: header pattern
(eyebrow `Practica`, H2), then the question `Cum poți înțelege o lume pe care nu ai văzut-o?` as
the pull line (`mt-6 font-serif text-2xl leading-snug text-foreground`), then the paragraph
`mt-4 text-lead text-muted-foreground`. Image: media frame `aspect-[4/3]`, `batwa-tribe.avif`,
same `alt`.

#### `Impact.tsx` (white)

`section-y bg-background` → `container-page`. Header pattern (the long eyebrow stays one string;
`max-w-2xl` lets it wrap), lead with `<strong>` styling. Video media frame `mt-12 md:mt-16`,
lazy, nocookie, same `title`. Items: `mt-12 md:mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2
lg:grid-cols-4` of four feature items (icon `size-5 text-brand`). No card boxes, no hover
colour change.

#### `PracticalDetails.tsx` (sand)

`section-y bg-sand` → `container-page`. Header pattern (eyebrow `Logistică`, H2
`Detalii Practice`, lead). Facts: `mt-12 md:mt-16 grid gap-4 md:grid-cols-3 md:gap-6` of fact
cards. CTA: `mt-10` `Button size="lg"` (left-aligned), `FileText` icon, text, A4 span.

#### `ImageCarousel.tsx` (dark ink band)

- `<section id="gallery" aria-labelledby="gallery-title" className="section-y bg-foreground text-sand">`
  → `container-page`. Header: eyebrow `text-brand`, H2 `id="gallery-title"` `text-sand`,
  subtitle `mt-5 text-lead text-sand/70` (text unchanged).
- Embla: `useEmblaCarousel({ loop: true, align: 'center' })`. Viewport `mt-12 md:mt-16
  overflow-hidden`; track `flex gap-4 md:gap-6 touch-pan-y`; slide
  `min-w-0 flex-[0_0_88%] md:flex-[0_0_80%] lg:flex-[0_0_72%]`; media frame `aspect-[3/2]
  rounded-2xl bg-sand/5`; `next/image fill` with the same `src` and `alt`.
- Controls row below the viewport: `mt-6 flex items-center justify-between`. Left: counter
  A7 (`text-sm tabular-nums text-sand/70`). Right: `flex gap-2` with three native buttons
  (pause/play, previous, next), each `inline-grid size-11 place-items-center rounded-full border
  border-sand/25 text-sand transition-colors duration-150 hover:bg-sand/10
  focus-visible:outline-brand`, icons `Pause`/`Play`, `ChevronLeft`, `ChevronRight`
  (`size-5`), labels A5 and A6. Remove the 16 dots and the controls that overlay the photo.
- Autoplay (no new dependency), replacing the current unconditional `setInterval`:

  ```ts
  const [userPaused, setUserPaused] = useState(false)
  const [interacting, setInteracting] = useState(false) // pointer over or focus inside the carousel
  const [visible, setVisible] = useState(false)          // IntersectionObserver on the section
  // on mount: if matchMedia('(prefers-reduced-motion: reduce)').matches → setUserPaused(true)
  // on 'visibilitychange': treat document.hidden like !visible
  const playing = !userPaused && !interacting && visible
  useEffect(() => {
    if (!emblaApi || !playing) return
    const id = setInterval(() => emblaApi.scrollNext(), 6000)
    return () => clearInterval(id)
  }, [emblaApi, playing])
  ```

  The pause/play button toggles `userPaused`; its label and icon follow `userPaused`.
  Set `interacting` with `onPointerEnter/onPointerLeave` and `onFocus/onBlur` (check
  `relatedTarget` so focus moving between controls does not toggle it) on the carousel wrapper.

#### `Organizers.tsx` (sand)

`section-y bg-sand`. Keep `<div id="signup"></div>` as the first child of the section.
`container-page`, header pattern, then `mt-12 md:mt-16 grid gap-6 md:grid-cols-2`. Card:
`flex flex-col overflow-hidden rounded-xl border border-border bg-card`; photo `relative
aspect-[4/3]` (`object-cover object-[50%_30%]`, `florin.webp` / `ionut.webp`, same `alt`);
body `flex flex-1 flex-col p-6 md:p-8`: name H3 (`font-serif text-2xl font-medium`), role
`mt-1 text-sm font-medium text-primary-ink`, description `mt-4 text-muted-foreground`, button
wrapper `mt-auto pt-6`. Button `size="lg"` with
`className="bg-green-700 text-white hover:bg-green-800"`, `MessageCircle` icon, text unchanged,
A4 span.

#### `FAQ.tsx` (white)

`section-y bg-background` → `container-page grid gap-10 lg:grid-cols-12 lg:gap-16`. Header
pattern in `lg:col-span-4` (eyebrow `Informații`, H2 `Întrebări Frecvente`, no lead). Accordion
in `lg:col-span-8` with `border-t border-border`; items take the primitive defaults (no
`rounded-lg px-6 shadow-sm bg-muted/50` boxes); trigger `py-5 text-base md:text-lg font-medium`;
content `pb-6 pr-10 text-base leading-relaxed text-muted-foreground`. Questions and answers
unchanged.

#### Auth pages: `login`, `signup`, `pending-approval`

- Wrapper becomes `<main id="main" tabIndex={-1} className="grid min-h-dvh place-items-center bg-sand px-4 py-12 outline-none">`.
- Card `w-full max-w-md` (white card on sand, hairline, no shadow). `CardTitle` `text-xl
  font-semibold`. Submit `Button size="lg" className="w-full"`.
- Inputs get `autoComplete`: login `email` / `current-password`; signup `name` / `email` /
  `new-password`.
- Inline error (same string as the toast) in `<p role="alert">` above the submit button; clear it
  on the next submit. Keep the toasts.
- Signup: the `Ai deja cont? Conectează-te` link becomes `next/link` with `text-primary-ink
  underline-offset-4 hover:underline`.
- Pending: icon chip `mx-auto mb-4 grid size-12 place-items-center rounded-full bg-accent`,
  icon `size-6 text-primary-ink`. `Deconectare` stays `variant="outline"`.
- Do not change any Supabase call, redirect or toast string.

#### Admin (`src/components/admin/*`, `src/app/admin/page.tsx`)

- `CohortSelector.tsx:176` placeholder `ex: Kairos 2027`.
- `AdminHeader`: `border-b border-border bg-background`; wordmark `font-serif text-xl
  font-medium text-primary`; the `Admin Principal` chip uses `Badge variant="secondary"`.
- `AdminDashboard`: `<main id="main" tabIndex={-1} className="mx-auto max-w-7xl px-4 py-8 outline-none sm:px-6 lg:px-8">`;
  page bg `bg-muted`; the toolbar `flex flex-col gap-3 sm:flex-row sm:items-center`, so
  controls wrap on 390px.
- `StatsCards`: one neutral style for all four (`grid size-9 place-items-center rounded-lg
  bg-accent`, icon `size-4 text-primary-ink`), value `text-3xl font-semibold tabular-nums`.
  Remove the green, orange, blue and purple pairs.
- `ParticipantsList` and `AdminManagement`: panel `overflow-hidden rounded-xl border
  border-border bg-card` (not `bg-white rounded-lg shadow`); table in an `overflow-x-auto`
  wrapper; selects `w-full sm:w-[180px]`; status colours per Colour rules; form toggle button
  `inline-grid size-9 place-items-center rounded-md hover:bg-accent` with A12 (remove
  `hover:scale-110`); destructive text `text-destructive` (not `text-red-600`); date cells
  `tabular-nums`. Icon-button labels A9 to A11.
- `CohortSelector` delete confirm: `AlertDialogAction` `bg-destructive hover:bg-destructive/90`.
- `src/app/admin/page.tsx` loading state: `grid min-h-dvh place-items-center` with A13.

### Worker 4: document, metadata, page assembly, performance and final audit

#### `src/app/layout.tsx`

- Fonts as in Typography; variables on `<html>`.
- Delete the unused `Navbar` import and the `console.error` patch `<script>`; keep `<head>`
  empty (Next manages it).
- Skip link (A1) as the first child of `<body>`:
  `<a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:shadow-md">`.
- Metadata (only the year changes in human text):

  ```ts
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://kairostranscultural.ifrim.tech"),
  title: "Kairos Transcultural 2027 | Uganda",
  openGraph: {
    title: "Kairos Transcultural 2027 | Uganda",
    url: "/",
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: "Kairos Transcultural 2027 - Uganda Mission" }],
    // description, type, locale, siteName unchanged
  },
  twitter: { card: "summary_large_image", title: "Kairos Transcultural 2027 | Uganda", images: ["/images/og-image.jpg"] /* description unchanged */ },
  ```

  Keep `description`, `keywords`, `authors`, `icons` exactly.
- `export const viewport: Viewport = { themeColor: "#ffffff" }`.

#### `src/app/page.tsx`

```tsx
<>
  <Navbar />
  <main id="main" tabIndex={-1} className="outline-none">
    <Hero … /> <VideoSection /> <KairosCourse /> <Experience /> <Impact />
    <PracticalDetails /> <ImageCarousel /> <Organizers /> <FAQ />
  </main>
  <Footer />
</>
```

Add `export const metadata = { alternates: { canonical: "/" } }`. Keep `revalidate = 60` and the
`getActiveCohortStats()` call.

#### New: `src/app/robots.ts`

Allow `/`; disallow `/admin`, `/login`, `/signup`, `/pending-approval`, `/api/`. Set
`sitemap` only if you also add a sitemap (not required).

#### Performance and assets

`next.config.ts` `images.unoptimized`, the ffmpeg commands, `next/image` props table, lazy
YouTube. See Performance budget.

#### Final audit (Worker 4 runs last)

1. `npm run lint` and `npm run build` pass.
2. Screenshots of `/`, `/login`, `/signup`, `/pending-approval` at 360, 390, 768, 1024, 1440.
   Compare with `/tmp/kairos-screenshots/before/`. Check: one H1, H1 wraps as specified, no
   horizontal scroll at 360, every anchor lands below the navbar.
3. Keyboard pass: skip link appears first and jumps to main; every control shows the focus
   outline; mobile menu opens, Escape closes it and returns focus; FAQ arrow keys work; gallery
   pause button works and autoplay stops on focus.
4. Reduced motion (DevTools rendering emulation): no hero entrance, gallery starts paused, no
   smooth scroll.
5. Contrast spot check in DevTools on: hero highlight, eyebrow on white and sand, footer text,
   WhatsApp button, primary button, gallery text on ink.
6. Romanian copy diff check from Copy guardrails. Diacritics render in Inter and Newsreader (no
   heavier fallback glyphs for `ă ș ț`).
7. Network on a throttled phone profile: LCP request is `hero-boat.webp`; no YouTube requests
   before scrolling to the video section; no image above 700KB.

## Audit: prioritised problems

Line numbers refer to commit `50de784`.

### P0 (broken, visible to every visitor, or failing AA everywhere)

| # | Problem | Where | Fix owner |
| --- | --- | --- | --- |
| P0-1 | Font wiring bug: `--font-sans: var(--font-geist-sans)` is undefined, Inter never applies, Romanian `ă ș ț` render from a heavier fallback face, `font-bold` headings render light. | `globals.css:9-10`, `layout.tsx:7-10,86` | W2 + W4 |
| P0-2 | Primary orange fails contrast: white on `#E16600`-like `--primary` is 3.44:1 on every primary button; `text-primary` small text (eyebrows, hero highlight, roles) is 3.44:1 on white. | `globals.css:57,68`, every `text-primary` | W2 tokens, W3 call sites |
| P0-3 | Footer text `#E16600` on `#F6ECE6` is 2.96:1 (wordmark, copyright, Admin link), via inline styles. | `Footer.tsx:8,11,27,32` | W2 |
| P0-4 | Gallery autoplays every 5s forever, with no pause control and no reduced-motion check (WCAG 2.2.2). | `ImageCarousel.tsx:52-58` | W3 |
| P0-5 | LCP image is a 1.8MB PNG named `.jpg`, loaded as a CSS background (late discovery, no preload). OG metadata claims 1920×1080 JPEG; the file is a 2044×1920 PNG. | `Hero.tsx:18-25`, `layout.tsx:37-44`, `public/images/hero-boat.jpg` | W2 + W4 |
| P0-6 | Gallery and portraits download ≈ 27MB of images (four gallery JPEGs of 3.6 to 6.9MB, 2.2MB and 1.5MB PNG portraits), all raw `<img>` without lazy loading; production has no image optimiser. | `ImageCarousel.tsx:82`, `Organizers.tsx:48`, `public/images/*` | W4 assets, W3 markup |

### P1 (significant UX, accessibility or quality defects)

| # | Problem | Where | Fix owner |
| --- | --- | --- | --- |
| P1-1 | Heading hierarchy: eyebrow is an `h2` and the real title is an `h3`; footer wordmark is an `h3` under the FAQ section. | `VideoSection.tsx:5-10`, `Footer.tsx:11` | W3, W2 |
| P1-2 | Icon-only buttons without names: mobile menu, carousel prev/next, 16 carousel dots (8px targets, no label), admin icon buttons, form toggle. | `Navbar.tsx:84-95`, `ImageCarousel.tsx:93-121`, `CohortSelector.tsx:154-166`, `AdminManagement.tsx:74-79`, `ParticipantsList.tsx:238-256` | W2, W3 |
| P1-3 | No skip link; `<main>` wraps the nav and footer, so landmarks are wrong. | `page.tsx:22-38`, `layout.tsx` | W4 |
| P1-4 | Navigation uses `<button>` + `scrollIntoView` instead of links; no `aria-expanded`; menu does not close on Escape; scroll listener runs on every scroll event; dead `isAdmin` check. | `Navbar.tsx:22-43,68-79,84-115` | W2 |
| P1-5 | Desktop navbar text is white over the photo half and dark over the white half; 7 links crowd at 768px. | `Navbar.tsx:66-75` | W2 |
| P1-6 | Focus indicator is a 50%-alpha ring (≈1.9:1), below the 3:1 needed for focus visibility. | `globals.css:120`, `button.tsx:8`, `input.tsx:12` | W2 |
| P1-7 | WhatsApp CTA `green-600` with white text is 3.30:1. | `Organizers.tsx:65` | W3 |
| P1-8 | Two eager YouTube iframes (≈ 2MB JS) on first load. | `VideoSection.tsx:21-27`, `Impact.tsx:46-52` | W3 |
| P1-9 | No `metadataBase`, so the relative OG image URL cannot resolve to an absolute URL for social cards. | `layout.tsx:12` | W4 |
| P1-10 | Visual noise: every block is a grey box with a shadow (`bg-muted/50 shadow-sm`, `shadow-lg`, `shadow-2xl`), centred headers mixed with left-aligned splits, and no surface rhythm (white section after white section). | `card.tsx:10`, all landing sections | W2, W3 |
| P1-11 | 390px: the 2×2 course cards squeeze to ≈ 150px columns; the hero CTAs sit below the fold under a 50vh photo; hero uses `vh` (jumps with the mobile URL bar). | `KairosCourse.tsx:46`, `Hero.tsx:15-17` | W3, W2 |
| P1-12 | Login and signup errors appear only in a toast, far from the form; no `autoComplete`. | `login/page.tsx:32-35,55-73`, `signup/page.tsx:35-58,78-108` | W3 |

### P2 (polish and hygiene)

| # | Problem | Where | Fix owner |
| --- | --- | --- | --- |
| P2-1 | Inline script patches `console.error` and hides hydration errors. | `layout.tsx:63-85` | W4 |
| P2-2 | Toaster follows the OS theme through `next-themes` without a provider; dark toasts on a light site. | `sonner.tsx:14-18` | W2 |
| P2-3 | Admin uses off-palette rainbow colours (blue, purple, yellow) for stats and badges. | `StatsCards.tsx:23-48`, `AdminManagement.tsx:56-62`, `ParticipantsList.tsx:55-59` | W3 |
| P2-4 | Admin fixed-width selects (`w-[180px]`, `w-[200px]`) overflow at 360 to 390px. | `ParticipantsList.tsx:172,183`, `CohortSelector.tsx:141` | W3 |
| P2-5 | Dialog close label is English (`Close`). | `dialog.tsx:75` | W2 |
| P2-6 | `kairos-course.avif` is 41 megapixels; heavy to decode on phones. | `public/images/kairos-course.avif` | W4 |
| P2-7 | Footer is a Client Component only to compute the year, with unused imports. | `Footer.tsx:1-4` | W2 |
| P2-8 | `transition-all` on buttons and accordion triggers; `hover:scale-110` on a table icon. | `button.tsx:8`, `accordion.tsx:38`, `ParticipantsList.tsx:240` | W2, W3 |
| P2-9 | Auth pages and admin are indexable (no robots rules). | `src/app/robots.ts` (missing) | W4 |
| P2-10 | Footer logos are 3426px and 2201px PNGs shown at 56px high. | `Footer.tsx:15-24`, `public/images/*-logo.png` | W4 |

### Out of scope (report only, do not change)

- `src/middleware.ts` matcher does not exclude `.avif` (or `.ico`, `.woff2`), so each AVIF request
  runs a Supabase `auth.getUser()` call. Next 16 also renames `middleware` to `proxy`. Owner
  decision; touching auth middleware is outside this redesign.
- `CLAUDE.md` says "standalone output configured", but `next.config.ts` has no `output` setting
  (the current deploy is OpenNext on Cloudflare).
