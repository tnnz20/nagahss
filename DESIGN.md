---
name: Pawadahan Utuh Aluh HSS (Nagahss)
description: Gading & Burgundy editorial design system built on mannadesign.net's layout, fluid Aspekta & Fira Mono typography, sharp burgundy arrow-box buttons, and restrained motion.
colors:
  canvas: '#f8f5f0'
  surface: '#ede6dd'
  surface-light: '#fbf9f6'
  canvas-hover: '#ede6dd'
  ink: '#1b1416'
  ink-light: '#3d3336'
  ink-muted: '#5a4f4b'
  ink-subtle: '#9a8f89'
  accent: '#6e1f2f'
  accent-hover: '#581825'
  accent-soft: '#c96c7d'
typography:
  display:
    fontFamily: 'Aspekta, ui-sans-serif, system-ui, sans-serif'
    fontSize: '6rem'
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: '-0.03em'
  h2:
    fontFamily: 'Aspekta, ui-sans-serif, system-ui, sans-serif'
    fontSize: '4.5rem'
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: '-0.02em'
  statement:
    fontFamily: 'Aspekta, ui-sans-serif, system-ui, sans-serif'
    fontSize: '2.5rem'
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: '0em'
  pullquote:
    fontFamily: 'Aspekta, ui-sans-serif, system-ui, sans-serif'
    fontSize: '2rem'
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: '0em'
  h3:
    fontFamily: 'Aspekta, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.5rem'
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: '-0.01em'
  body:
    fontFamily: 'Aspekta, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.125rem'
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: '0em'
  small:
    fontFamily: 'Aspekta, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: '-0.01em'
  label:
    fontFamily: 'Fira Mono, ui-monospace, SFMono-Regular, monospace'
    fontSize: '0.875rem'
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: '0.12em'
rounded:
  none: '0px'
  xs: '1px'
  sm: '2px'
  md: '4px'
  full: '9999px'
spacing:
  margin-x: '64px'
  section-y: '160px'
  hero-y: '112px'
  gutter: '32px'
  element: '48px'
  label: '24px'
  tight: '16px'
  micro: '8px'
components:
  button-dark:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.canvas}'
    typography: '{typography.small}'
    rounded: '{rounded.xs}'
    padding: '6px 6px 6px 12px'
    height: '44px'
  button-dark-hover:
    backgroundColor: '{colors.ink}'
  button-outline:
    backgroundColor: 'transparent'
    textColor: '{colors.ink}'
    typography: '{typography.small}'
    rounded: '{rounded.xs}'
    padding: '5px 5px 5px 11px'
    height: '44px'
  button-outline-hover:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.canvas}'
  button-light:
    backgroundColor: '{colors.canvas}'
    textColor: '{colors.ink}'
    typography: '{typography.small}'
    rounded: '{rounded.xs}'
    padding: '6px 6px 6px 12px'
    height: '44px'
  button-light-hover:
    backgroundColor: '{colors.surface}'
  button-large:
    backgroundColor: '{colors.canvas}'
    textColor: '{colors.ink}'
    typography: '{typography.pullquote}'
    rounded: '{rounded.sm}'
    padding: '10px 12px 12px 24px'
    height: '86px'
  button-large-hover:
    backgroundColor: '{colors.surface}'
  tag-pillar:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.accent}'
    typography: '{typography.label}'
    rounded: '{rounded.none}'
    padding: '6px 8px'
  back-to-top:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.canvas}'
    rounded: '{rounded.xs}'
    width: '44px'
    height: '44px'
  back-to-top-hover:
    backgroundColor: '{colors.accent}'
---

# Design System: Pawadahan Utuh Aluh HSS (Nagahss)

## Overview

**Creative North Star: "The Gading & Burgundy Editorial Press"**

This design system pairs the layout rhythm, fluid typography, button geometry, and restrained motion language of `https://mannadesign.net/` with the **Gading & Burgundy** heritage palette for **Pawadahan Utuh Aluh Kabupaten Hulu Sungai Selatan (`@nagahss`)**. Hierarchy comes from full-bleed band alternation (**Canvas** ivory, **Ink** espresso-plum dark, and **Surface** warm stone), generous vertical spacing, crisp `1px` hairlines, and surgical **Burgundy** (`#6e1f2f`) accents guiding eyes to eyebrow dots, arrow boxes, hero emphasis, active program tabs, and peak agenda highlights.

**Key Characteristics:**

- Warm **Gading & Burgundy** palette (`#f8f5f0`, `#ede6dd`, `#1b1416`, `#6e1f2f`, `#c96c7d` on dark).
- Self-hosted **`Aspekta` (500 / 600)** for all UI and editorial prose, paired with **`Fira Mono` (500)** strictly for uppercase tracked labels, tags, categories, and legal metadata.
- Signature rectangular buttons featuring a **dual-copy rolling label** and a **Burgundy arrow box** with horizontal pass-through motion.
- Flat elevation relying solely on tonal band alternation and `1px` structural hairlines.
- Progressive-enhancement motion respecting `prefers-reduced-motion` and touch-device hover gating.

## Colors

All color tokens live in `app/assets/css/main.css` under `@theme` using collision-free English names.

### Brand Accent

- **Accent Burgundy** (`#6e1f2f`, `--color-accent`): Button arrow boxes, eyebrow dots, progress bars, hero accent word (`berkarya.`), hero crest tile, Pilar 03 typographic plate, `PILAR 0X/04` tag text, `FOKUS PROMOSI:` label, active program tab & arrow, FAQ open icon & `@nagahss` links, Disporapar crest ring, CTA dots, focus outlines, and selection background.
- **Accent Hover** (`#581825`, `--color-accent-hover`): Hover fill for Burgundy button arrow boxes and inline accent links.
- **Accent Soft** (`#c96c7d`, `--color-accent-soft`): WCAG-AA readable rose-burgundy used exclusively on dark **Ink** bands for peak agenda phase `02.` top border and numeral and mobile overlay link hover.

### Light Surfaces & Dark Ink Ramp

- **Canvas** (`#f8f5f0`, `--color-canvas`): Primary ivory page background (`html`/`body`), sticky header, hero, pillars band, FAQ band, footer, primary text on dark bands, and solid light/large button fills.
- **Surface** (`#ede6dd`, `--color-surface`): Alternating stone band (motto pullquote, programs switcher), pillar tag background, marquee dividers, sticky header bottom hairline, light-band borders, and hover fill for light/large buttons.
- **Surface Light** (`#fbf9f6`, `--color-surface-light`): Rest fill for the circular marquee pause/play button.
- **Canvas Hover** (`#ede6dd`, `--color-canvas-hover`): Alias token matching warm stone hover fill on light buttons.
- **Ink** (`#1b1416`, `--color-ink`): Dark full-bleed bands (About, Agenda, Final CTA), mobile menu overlay, primary text on light bands, and standard dark button background.
- **Ink Light** (`#3d3336`, `--color-ink-light`): Pillar context prose and secondary emphasis on light surfaces.
- **Ink Muted** (`#5a4f4b`, `--color-ink-muted`): Inactive program tab rows, closed FAQ questions, category labels, marquee labels, and secondary body copy.
- **Ink Subtle** (`#9a8f89`, `--color-ink-subtle`): Secondary statements, stat captions, organizer metadata, agenda phase descriptions, and dark-band dividers (at `30%` opacity).

### Named Rules

**The Surgical Burgundy Rule.** Reserve `#6e1f2f` (`#c96c7d` on dark bands) for focal signals—dots, arrow boxes, active state, peak phase `02.`, the hero accent word, and the two brand plates (hero crest tile & Pilar 03)—never full-page body washes.

**The Surface Alternation Rule.** Adjacent full-bleed landing sections must never share the same background token; alternate **Canvas** (`#f8f5f0`), **Ink** (`#1b1416`), and **Surface** (`#ede6dd`) down the vertical rhythm.

## Typography

**Display & Body Font:** `Aspekta` (`@fontsource/aspekta` weights `500` and `600`, fallback `ui-sans-serif, system-ui, sans-serif`).
**Label & Mono Font:** `Fira Mono` (`@fontsource/fira-mono` weight `500`, fallback `ui-monospace, SFMono-Regular, monospace`).

Both fonts are self-hosted via Fontsource in `nuxt.config.ts` with `provider: 'none'` in `fonts.families` so `@nuxt/fonts` skips duplicate downloads.

### Fluid Hierarchy (CSS utility classes in `app/assets/css/main.css`)

| Role                               | Class             | Font / Weight     | Fluid Formula                                                                                   | 1440px | Line Height             | Tracking             |
| ---------------------------------- | ----------------- | ----------------- | ----------------------------------------------------------------------------------------------- | ------ | ----------------------- | -------------------- |
| **Display (Hero H1)**              | `.type-display`   | `Aspekta` `600`   | `calc(clamp(3.25rem, 2.229rem + 4.19vw, 6rem) + clamp(0rem, (100vw - 1440px) / 30, 1rem))`      | `96px` | `0.9` (`0.99` `<768px`) | `-0.03em`            |
| **Section H2 / Stats / Phases**    | `.type-h2`        | `Aspekta` `600`   | `calc(clamp(2.5rem, 1.757rem + 3.048vw, 4.5rem) + clamp(0rem, (100vw - 1440px) / 40, 0.75rem))` | `72px` | `1.02`                  | `-0.02em`            |
| **Statement / Program Tab**        | `.type-statement` | `Aspekta` `500`   | `clamp(1.562rem, 1.214rem + 1.429vw, 2.5rem)`                                                   | `40px` | `1.1`                   | `0em`                |
| **Pullquote / Large CTA**          | `.type-pullquote` | `Aspekta` `500`   | `clamp(1.375rem, 1.143rem + 0.9524vw, 2rem)`                                                    | `32px` | `1.3`                   | `0em`                |
| **Card Title / FAQ / Footer Link** | `.type-h3`        | `Aspekta` `600`   | `clamp(1.25rem, 1.157rem + 0.381vw, 1.5rem)`                                                    | `24px` | `1.2`                   | `-0.01em`            |
| **Body Lead**                      | `.type-body`      | `Aspekta` `500`   | `clamp(1rem, 0.9536rem + 0.1905vw, 1.125rem)`                                                   | `18px` | `1.4`                   | `0em`                |
| **Small / Nav / Button**           | `.type-small`     | `Aspekta` `500`   | `clamp(0.875rem, 0.8286rem + 0.1905vw, 1rem)`                                                   | `16px` | `1.4`                   | `-0.01em`            |
| **Eyebrow / Tag / Metadata**       | `.type-label`     | `Fira Mono` `500` | `clamp(0.75rem, 0.7036rem + 0.1905vw, 0.875rem)`                                                | `14px` | `1.4`                   | `0.12em` (uppercase) |

_Stat numbers (`13.7K+`, `1.688+`) and agenda phase indices (`01.`, `02.`, `03.`) apply `tabular-nums` for crisp vertical alignment._

## Layout

- **Container (`.manna-container`):** Fluid content width `--content-max: clamp(1224px, calc(100vw - 200px), 1720px)` (resolving to **`1240px`** at a `1440px` viewport), centered with horizontal page margins `--space-margin-x: clamp(24px, 9.143px + 3.81vw, 64px)` (`64px` desktop, `24px` mobile).
- **Vertical Section Rhythm:** `--space-section-y: clamp(96px, 72.23px + 6.095vw, 160px)` (`160px` top & bottom at `1440px`, `96px` mobile).
- **Hero Padding:** Top `--space-hero-y: clamp(48px, min(18.29px + 7.619vw, 16vh - 32px), 128px)` (`112px` at `1440×900`), bottom `max(16px, calc(var(--space-hero-y) - 32px))` (`80px`).
- **Grid Splits (`lg` `1024px+`):**
  - About, Agenda, FAQ: asymmetric `716fr / 404fr` with `120px` gap at `xl` (`1280px+`).
  - Pillars (4 rows): `796fr / 412fr` with `32px` gap.
  - Programs switcher: `612fr / 588fr` with `40px` gap.
  - Footer links: `2` columns on mobile, `4` columns on `lg+`.
- **Breakpoints:** Standard Tailwind v4 (`sm` `640px`, `md` `768px`, `lg` `1024px`, `xl` `1280px`).
- **Smooth Scroll & Anchor Offset:** `html.scroll-smooth` in `nuxt.config.ts` (falling back to `scroll-behavior: auto` under `prefers-reduced-motion: reduce`), paired with `section[id] { scroll-margin-top: 64px; }` in `app/assets/css/main.css` so in-page anchors clear the compressed `60px` sticky header.
- **Alternating Band Sequence:** Header (`canvas`) → Hero + Marquee + 4-Up Strip (`canvas`) → About (`ink`) → Motto Pullquote (`surface`) → 4 Pillars (`canvas`) → Agenda & Phases (`ink`) → 7 Programs Switcher (`surface`) → FAQ & Coordination (`canvas`) → Final CTA (`ink`) → Footer & Giant Wordmark (`canvas`).

## Elevation & Depth

This design system is **flat**—depth comes from tonal surface alternation and crisp `1px` borders, never soft floating card shadows.

**Shadow Vocabulary:**

- **Sticky Header Hairline (when scrolled):** `inset 0 -1px 0 var(--color-surface)` (`#ede6dd`).
- **All Cards, Buttons, Plates, and Sections:** `none`.

## Shapes

Sharp, architectural rectangles paired with circular semantic marks:

- **Photos, Content Plates, Pillar Tags:** `0px` (`rounded-none`).
- **Modal Container:** `2px` (`rounded-[2px]`).
- **Standard, Outline & Back-to-Top Buttons + Inner Arrow Box:** `1px` (`rounded-[1px]`).
- **Large Final CTA Button:** `2px` (`rounded-[2px]`) with `4px` (`rounded-[4px]`) inner arrow box.
- **Eyebrow Dots, Official Crest Badges, Marquee Toggle:** `9999px` (`rounded-full`).
- **Hairline Rules:** `1px` (`border-surface` `#ede6dd` on Canvas, `border-ink/20` on FAQ & coordination rule, `border-ink-subtle/30` on Ink dark bands, `border-ink-subtle` on Stone programs list, `border-t-2 border-accent-soft` on peak phase `02.`).

## Components

### Buttons (`UiActionButton.vue`)

Signature compact (`self-start`) rectangular button containing a clipped dual-copy rolling label (`.m-roll`) and a **Burgundy** (`#6e1f2f`) square arrow box (`.m-arrow-box`).

- **`dark` (Hero, Footer, Modal submit):** Ink background (`#1b1416`), Canvas text (`#f8f5f0`), `44px` min height, padding `6px 6px 6px 12px`, `32×32px` Burgundy arrow box with Canvas arrow.
- **`outline` (Sticky Header):** Transparent background, `1px solid #1b1416` border, padding `5px 5px 5px 11px`, `32×32px` Burgundy arrow box. Hover/focus inverts the button body (`#1b1416` bg, `#f8f5f0` text) and deepens the arrow box to `#581825`.
- **`light` (Dark About band, Mobile menu overlay):** Canvas background (`#f8f5f0`), Ink text (`#1b1416`), `32×32px` Burgundy arrow box. Hover shifts body fill to `#ede6dd`.
- **`large` (Final Dark CTA band):** Canvas background (`#f8f5f0`), Ink text (`32px` `.type-pullquote`), `86px` min height (`72px` mobile), padding `10px 12px 12px 24px`, `64×64px` (`48×48px` mobile) Burgundy arrow box (`4px` radius) with `30×26px` arrow.
- **Interactive Motion:** Press scales to `0.97` (`200ms cubic-bezier(0.22, 1, 0.36, 1)`). On hover-capable fine pointers, label track translates `-100%` (`500ms`) and arrow runs `m-arrow` horizontal pass-through (`600ms`).

### Smart-Hide Sticky Header (`LandingHeader.vue`)

`76px` tall at page top, compressing smoothly to `60px` when scrolled (`>8px`) with a `1px` inset `#ede6dd` bottom hairline. Translates `-100%` off-screen when scrolling down past `120px`, revealing immediately on upward scroll. Below `1024px`, a `44×44px` geometric menu button opens a full-screen **Ink** (`#1b1416`) overlay with staggered links (`100ms–420ms`), Escape-key close, scroll lock, and an inverted `light` CTA.

### Section Eyebrow (`UiSectionEyebrow.vue`)

`12×12px` circular **Burgundy** (`#6e1f2f`) dot paired with uppercase `.type-label` (`Fira Mono`, `14px`, `0.12em` tracking). Optional bottom border (`bordered`) or progress bar (`bg-ink-subtle/30` track, `bg-accent` fill).

### Hero Marquee & 4-Up Expanding Strip (`LandingHero.vue`)

Seamless continuous horizontal identity track (`m-marquee-left`, `50s linear infinite`) with `1px × 48px` `#ede6dd` dividers, a right-edge `#f8f5f0` fade mask, and a `44×44px` accessible Pause/Play toggle (`36×36px` `#fbf9f6` visual circle) that initializes paused (`▶`) under `prefers-reduced-motion: reduce`. Directly below sits a flush 4-card strip (`360px` tall desktop, `2×2` grid mobile): three editorial photos plus one **Burgundy** (`#6e1f2f`) crest tile. Hovering any card on desktop widens it (`flex-grow: 1 → 1.45` over `500ms`) while fading out its `20%` `#1b1416` veil (`400ms ease`).

### Pillars Rows (`LandingPillarsBand.vue`)

Four `border-t border-surface` rows displaying either an edge-to-edge photo or a flat **Burgundy** (`#6e1f2f`) typographic plate (Pillar 03), paired with a sharp `0px`-radius `#ede6dd` tag (`PILAR 0X/04` in `#6e1f2f`), `.type-h3` title, `.type-label` categories, context paragraph, Burgundy `FOKUS PROMOSI:` block, and animated underline link (`.m-case-link`).

### Programs Switcher (`LandingProgramsBand.vue`)

Accessible `role="tablist"` switching on click, mouse hover (`pointerType === 'mouse'`), focus, and keyboard arrow/`Home`/`End` navigation. Titles render in `.type-statement` (`40px`); inactive rows sit in `#5a4f4b` and transition to **Burgundy** (`#6e1f2f`) on selection as the `32×26px` arrow fades in. Switching re-mounts the keyed `tabpanel` (`loading="eager"` `<NuxtImg>`) with `.m-panel-enter` (`250ms`).

### FAQ Accordion (`LandingFaqBand.vue`)

Native mutually exclusive `<details name="nagahss-faq">` elements with custom SVG `+` icons (`22×22px`) rotating `45deg` and tinting `#6e1f2f` on open (`200ms ease`). Answer height animates smoothly via `interpolate-size: allow-keywords` and `::details-content` (`450ms`).

### Collaboration Modal (`LandingCollabModal.vue`)

Centered `UModal` styled in Canvas (`#f8f5f0`) with `1px` `#ede6dd` frame, sharp `1px`-radius inputs focusing to `#6e1f2f`, accessible `role="alert"` inline validation errors in `#6e1f2f`, and a summary preview card with a `2px` Burgundy left accent bar and clipboard copy fallback.

### Stat Counter (`LandingAboutBand.vue`)

A one-shot `IntersectionObserver` (`threshold: 0.15`) animates the two `ABOUT_STATS` metrics (`13.7K+`, `1.688+`) via `requestAnimationFrame` and `easeOutCubic` (`formatStatCounter` in `shared/utils/format-stat.ts`) over `1200ms`, or a gentler `700ms` in-place count-up under `prefers-reduced-motion: reduce`. SSR renders the final values immediately, `tabular-nums` prevents horizontal jitter, and `<span class="sr-only">` keeps screen-reader output static.

### Back-to-Top Button (`UiBackToTop.vue`)

Fixed bottom-right `44×44px` control (`right-5 bottom-5`, `lg:right-8 lg:bottom-8`, `z-40`, `rounded-[1px]`) in **Ink** (`#1b1416`) with a `1px` `border-ink-subtle/30` border and **Canvas** (`#f8f5f0`) upward `UiArrowIcon` (`-rotate-90`). Reveals past `window.scrollY > 480` via `opacity`, `transform`, and delayed `visibility` (`200ms` in / `160ms` out) with matching `:aria-hidden` and `:tabindex` so the hidden state cannot be focused or clicked. Press scales to `0.97`; fine-pointer hover fills **Accent Burgundy** (`#6e1f2f`) and nudges the arrow `-2px` upward. Under reduced motion, transforms and transitions collapse to `0.01ms` and clicking scrolls with `behavior: 'auto'`.

### Motion Grammar

- **Primary easing:** `--ease-manna: cubic-bezier(0.22, 1, 0.36, 1)`.
- **Exit easing (arrow pass):** `--ease-exit: cubic-bezier(0.5, 0, 0.75, 0)`.
- **Scroll reveals (`useScrollReveal.ts`):** Progressive enhancement—SSR and no-JS render 100% visible; `html.m-motion` activates single-fire `IntersectionObserver` reveals (`fade`, `rule`, `image` over `900ms`).
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` sets `html { scroll-behavior: auto; }`, keeps `.m-marquee-track` paused until explicitly toggled on (`.is-playing`), disables movement/reveal transforms so every element stays visible, collapses `.m-back-to-top` visibility swaps with `transform: none` (`0.01ms`), and switches the stat counter to a gentler `700ms` in-place count-up.

## Do's and Don'ts

### Do:

- **Do** use `@theme` English tokens (`bg-canvas`, `bg-surface`, `bg-ink`, `bg-accent`, `text-accent`, `text-accent-soft`, `text-ink`, `text-ink-light`, `text-ink-muted`, `text-ink-subtle`) instead of raw hex values inside Vue components.
- **Do** use `#c96c7d` (`accent-soft`) instead of `#6e1f2f` when burgundy sits directly on `#1b1416` dark bands so contrast meets WCAG AA.
- **Do** keep `Aspekta` weights strictly to `500` and `600` and reserve `Fira Mono` (`500`, `0.12em`, uppercase) for labels, tags, categories, and legal metadata.
- **Do** gate hover-driven transforms and rolling animations behind `@media (hover: hover) and (pointer: fine)` and ship `prefers-reduced-motion` overrides alongside every animation.
- **Do** use `self-start` on `UiActionButton` inside `flex-col` containers and `min-height: 44px` on interactive controls.
- **Do** apply `tabular-nums` to stat figures and agenda phase indices.

### Don't:

- **Don't** put dark burgundy (`#6e1f2f`) text on `#1b1416` dark bands—use `#c96c7d` (`accent-soft`) or `#f8f5f0` (`canvas`).
- **Don't** add drop shadows to cards, sections, plates, tags, or buttons; rely on tonal alternation and `1px` hairlines.
- **Don't** use rounded cards (`rounded-lg`, `rounded-xl`) on photos, content plates, or pillar tags—keep structural edges at `0px` and buttons at `1px–2px`.
- **Don't** use `transition: all`, `ease-in` on UI entrances, or `scale(0)` reveals.
- **Don't** rely on Unicode glyphs (`+`, `×`) instead of crisp authored SVG icons for UI controls.
- **Don't** hide core mobile content (pillars, programs, institution profile, or tab panels) with `hidden lg:*` classes.
