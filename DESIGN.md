---
name: Eat2Cup
description: High-contrast confectionery press-sheet and split-counter storefront for edible waffled biscuit cups.
colors:
  botanical-emerald: "#0B4A38"
  toasted-wafer: "#E9BA7D"
  roasted-terracotta: "#A83814"
  espresso-ink: "#1D1108"
  warm-buttercream: "#FCF6EC"
  sage-mist: "#CBE0D7"
typography:
  display:
    fontFamily: "\"Archivo Black\", sans-serif"
    fontSize: "clamp(3.15rem, 6.2vw, 5.8rem)"
    fontWeight: 400
    lineHeight: 0.89
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "\"Archivo Black\", sans-serif"
    fontSize: "clamp(2.1rem, 4vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  title:
    fontFamily: "\"Archivo Black\", sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "0em"
  body:
    fontFamily: "\"Work Sans\", sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "\"Work Sans\", sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  dock-counter: "36px"
spacing:
  xs: "10px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "56px"
  2xl: "88px"
components:
  button-primary:
    backgroundColor: "{colors.warm-buttercream}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.none}"
    padding: "18px 32px"
  button-primary-hover:
    backgroundColor: "{colors.roasted-terracotta}"
    textColor: "{colors.warm-buttercream}"
  button-secondary:
    backgroundColor: "{colors.espresso-ink}"
    textColor: "{colors.warm-buttercream}"
    rounded: "{rounded.none}"
    padding: "14px 18px"
  button-secondary-hover:
    backgroundColor: "{colors.roasted-terracotta}"
  button-accent:
    backgroundColor: "{colors.roasted-terracotta}"
    textColor: "{colors.warm-buttercream}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
  button-accent-hover:
    backgroundColor: "{colors.espresso-ink}"
  size-tab:
    textColor: "{colors.warm-buttercream}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  size-tab-active:
    backgroundColor: "{colors.roasted-terracotta}"
    textColor: "{colors.warm-buttercream}"
  card-kit:
    backgroundColor: "{colors.warm-buttercream}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.none}"
    padding: "28px 24px"
  nav-dock:
    backgroundColor: "{colors.warm-buttercream}"
    textColor: "{colors.espresso-ink}"
    padding: "14px 40px 16px 56px"
    width: "64%"
  drawer-bag:
    backgroundColor: "{colors.warm-buttercream}"
    textColor: "{colors.espresso-ink}"
    width: "440px"
---

# Design System: Eat2Cup

## Overview

**Creative North Star: "The Confectionery Press Sheet"**

Eat2Cup rejects sterile eco-packaging whites in favor of a bold confectionery press-sheet and split bakery counter. Full-bleed color fields—deep botanical emerald paired with toasted wafer gold on the flagship Caramel Chai palette—stage a monumental waffled biscuit cup right across the color seam, letting physical texture and scale do the selling before a paragraph is ever read.

When a visitor selects Matcha Gelato, Dark Cocoa, or Berry Cream, the entire seven-token palette re-keys smoothly (`360ms`) across the hero split, construction band, sample-kits band, and local bag drawer. Crisp rectangular controls, heavy `2px`–`4px` espresso-ink rules, and tabular measurements replace rounded pill clutter so every oz, ml, and hold-time claim reads like a stamped packaging spec.

**Key Characteristics:**
- Edge-to-edge dual color-field blocking (`64%` primary / `36%` secondary) anchored by an isolated 3D cup centerpiece
- Dynamic flavor-driven theming across four complete seven-token palettes (`Caramel Chai`, `Matcha Gelato`, `Dark Cocoa`, `Berry Cream`)
- Ultra-compressed `Archivo Black` display headings paired with `Work Sans` tabular specs (`tabular-nums`)
- Zero pill tags: sharp `0px` rectangular controls and cards, balanced by a single `36px` top-right architectural curve on the bottom-left flavor counter dock

## Colors

The palette pairs saturated confectionery field colors with high-contrast espresso ink and warm buttercream surfaces, shifting temperature dynamically per active flavor while defaulting to Caramel Chai.

### Primary
- **Botanical Emerald** (`#0B4A38`): Dominant hero left-column stage (`--bg-primary`), Baked Wall Architecture band background, and drawer checkout button fill; shifts to `#123D26` (Matcha Gelato), `#26130B` (Dark Cocoa), and `#5C1124` (Berry Cream).

### Secondary
- **Toasted Wafer Gold** (`#E9BA7D`): Hero right-column `36%` split backdrop (`--bg-secondary`), Sample Kits section canvas, header bag counter badge, and construction metric highlights; shifts to `#C8DF98` (Matcha Gelato), `#E4B684` (Dark Cocoa), and `#F3C8BD` (Berry Cream).

### Tertiary
- **Roasted Terracotta** (`#A83814`): Active interaction and price accent (`--accent`) used for selected size tabs, active flavor dock underlines, primary CTA hover state, size-column prices, Sample Kit `Add Box` CTAs, `3px` focus-visible outlines, and text selection; shifts to `#A83B10` (Matcha Gelato), `#A83814` (Dark Cocoa), and `#0B4A38` (Berry Cream).

### Neutral
- **Espresso Ink** (`#1D1108`): Primary foreground ink (`--ink`) on light buttercream and wafer surfaces, heavy `2px`–`4px` structural rules, header bag trigger, size column CTAs, cup ruler badge fill, and footer background; shifts to `#131D10`, `#160B06`, and `#22090F` across alternate flavors.
- **Warm Buttercream** (`#FCF6EC`): Default page ground (`--cream`), hero primary CTA fill, display copy on dark bands, flavor dock counter, Sample Kit cards, and bag drawer canvas (`--accent-text` shares `#FCF6EC` in Caramel Chai); shifts to `#FAFDF5`, `#FDF6ED`, and `#FFF6F4`.
- **Sage Mist** (`#CBE0D7`): Muted light ink (`--muted-primary`) for supporting body copy and section notes placed over `--bg-primary`; shifts to `#C6DDD0`, `#DFC7B8`, and `#EED0D6`.

### Named Rules
**The Flavor-Keyed Seven-Token Rule.** All seven theme custom properties (`--bg-primary`, `--bg-secondary`, `--accent`, `--accent-text`, `--ink`, `--cream`, `--muted-primary`) swap together as a cohesive flavor unit over `360ms`, never mixing accent colors from one flavor onto another flavor's surface.

**The Scarcity of Terracotta Rule.** Reserve `--accent` for active selection states, key prices, focus rings, and secondary kit CTAs rather than large background fills so active controls cut cleanly against both emerald and buttercream.

## Typography

**Display Font:** `Archivo Black` (with `sans-serif` fallback)
**Body Font:** `Work Sans` (with `sans-serif` fallback)

**Character:** Heavyweight, tightly tracked geometric grotesk display headers (`400` static black weight) locked into crisp `Work Sans` (`400`–`800` variable weight) specs with `font-variant-numeric: tabular-nums` for aligned capacities, dimensions, and pack pricing.

### Hierarchy
- **Display** (`400`, `clamp(3.15rem, 6.2vw, 5.8rem)`, `0.89` line-height, `-0.03em` tracking): Uppercase hero statement (`SIP. BITE. ZERO WASTE.`) only.
- **Headline** (`400`, `clamp(2.1rem, 4vw, 3.4rem)`, `0.95` line-height, `-0.025em` tracking): Uppercase section headers (`Three Sizes. Measured.`, `Built Like A Cup.`, `Sample Kits`) paired with a `3px` bottom rule.
- **Title** (`400`, `1.35rem`–`1.75rem`, `1.05` line-height): Size column titles (`1.75rem`), Sample Kit titles (`1.5rem`), bag drawer heading (`1.4rem`), and construction spec titles (`1.35rem`).
- **Body** (`500`–`600`, `0.94rem`–`1.1875rem`, `1.5` line-height): Hero subcopy (`max-width: 46ch`), section notes (`max-width: 38ch`), construction details, and kit summaries.
- **Label** (`700`–`800`, `0.75rem`–`0.875rem`, `0.04em`–`0.12em` tracking, uppercase): Header navigation links, bag trigger, kit audience tags, drawer subtotal label, and tabular size/ruler captions.

### Named Rules
**The Tabular Spec Rule.** Every ounce, milliliter, millimeter dimension, hold time, temperature, price, and bag count applies `font-variant-numeric: tabular-nums` so switching flavors or sizes never causes horizontal layout jitter.

**The Single-Weight Display Rule.** `Archivo Black` ships exclusively at weight `400`; never synthesize bold weights on display headings or uppercase CTAs.

## Layout

Desktop (`> 1080px`) uses full-bleed `56px` horizontal gutters and `84px`–`88px` vertical band padding across four alternating color blocks: the split hero stage (`min(100svh, 920px)` with a `1.04fr / 0.96fr` grid over a `64% / 36%` color split), the cream three-column size comparison grid (`repeat(3, minmax(0, 1fr))`, `32px` gap), the primary-colored three-row construction spec list (`1.1fr 1.6fr 0.6fr`), and the secondary-colored three-column Sample Kits grid (`24px` gap).

At `1080px` and below, the flavor dock expands to `100%` width in a `2`-column grid and the size, craft, and kit grids collapse to single columns; at `780px` and below, page gutters tighten to `22px`, header navigation links hide, the hero split field disappears, and the cup stage renders directly over `--bg-secondary` with `56px` vertical section padding.

### Named Rules
**The Alternating Band Ground Rule.** Full-width sections alternate distinct color grounds (`hero split` -> `cream` -> `primary` -> `secondary` -> `ink` footer) so each product dimension owns an unmistakable backdrop without card-nesting clutter.

## Elevation & Depth

Surfaces rely primarily on high-contrast color blocking and `2px`–`4px` structural `--ink` borders rather than heavy card elevation; shadows appear sparingly to float the isolated 3D cup imagery, the primary hero CTA, the cup ruler badge, and the anchored bottom-left flavor counter dock above the split backdrop.

### Shadow Vocabulary
- **Hero CTA Lift** (`box-shadow: 0 14px 28px rgba(15, 8, 4, 0.24)`): Separates the buttercream primary action button from the dark emerald left field.
- **Hero Cup Drop** (`filter: drop-shadow(0 28px 36px rgba(20, 10, 4, 0.36))`): Grounds the transparent 3D cup cutout across the vertical seam between primary and secondary fields.
- **Ruler Badge Float** (`box-shadow: 0 12px 24px rgba(0, 0, 0, 0.25)`): Lifts the `2px` accent-bordered dimension callout next to the hero cup.
- **Counter Dock Rise** (`box-shadow: 0 -10px 30px rgba(15, 8, 4, 0.14)`): Casts an upward shadow along the top edge of the cream flavor dock.
- **Size Cup Drop** (`filter: drop-shadow(0 12px 18px rgba(29, 17, 8, 0.25))`): Anchors the three comparative cup silhouettes to their `3px` baseline rule.

### Named Rules
**The Structural Rule Over Card-Shadow Rule.** Content containers (`.kit-card`, `.bag-drawer`, `.size-column`, `.spec-table`) stay flat (`0` box-shadow) and achieve hierarchy through `1px`–`4px` crisp `--ink` borders and background contrast.

## Shapes

The system enforces strict `0px` sharp rectangular geometry across every button, size selector tab, Sample Kit card, quantity stepper, ruler badge, and drawer panel, pairing crisp corners with `2px`–`4px` solid borders and `4px`–`5px` hairline dividers. The sole curved architectural element is the bottom-left flavor counter dock (`.flavor-dock`), which carries `border-top-right-radius: 36px` on desktop (`> 1080px`) to echo a physical bakery counter edge before flattening to `0px` when full-width on smaller viewports.

### Named Rules
**The Zero-Pill Rule.** Never apply `rounded-full` or pill border-radii to flavor tags, size options, audience labels, or CTAs; reserve `36px` top-right rounding strictly for the desktop flavor counter dock.

## Components

Every interactive control responds immediately with crisp color inversions (`160ms`–`180ms`), slight tactile press compression (`scale(0.97)`–`scale(0.98)` over `120ms`–`130ms`), and high-visibility `3px solid var(--accent)` focus outlines (`3px` offset).

### Buttons
- **Shape:** Sharp rectangular (`0px` radius).
- **Primary (`.cta-primary`):** Warm Buttercream (`#FCF6EC`) fill with Espresso Ink (`#1D1108`) `Archivo Black` uppercase text (`18px 32px` padding) and `Hero CTA Lift` shadow; includes a `18px` Lucide `ArrowRight` icon.
- **Hover / Focus:** Transitions to `--accent` (`#A83814`) fill with `--accent-text` (`#FCF6EC`); compresses to `scale(0.97)` on `:active`.
- **Secondary & Accent:** Header bag trigger (`.bag-trigger`) and size column CTA (`.col-btn`) use `--ink` fill and `--cream` text (`12px 22px` and `14px 18px`), flipping to `--accent` on hover. Sample Kit `Add Box` (`.kit-add`) inverts that pairing: `--accent` fill (`12px 20px`) flipping to `--ink` on hover.

### Size Selector Tabs
- **Style:** Architectural rectangular tabs (`0px` radius, `2px solid rgba(252, 246, 236, 0.45)`, `10px 16px` padding, `min-width: 108px`) stacking bold ounce labels over tabular ml and price.
- **State:** Unselected hovers gain `rgba(252, 246, 236, 0.08)` tint and solid `--cream` border; active (`aria-checked="true"`) fills solid `--accent` (`#A83814`) with `--accent-text`.

### Cards / Containers
- **Corner Style:** Sharp rectangular (`0px` radius).
- **Background:** Sample Kit cards (`.kit-card`) sit on `--cream` over the `--bg-secondary` band; Size comparison columns (`.size-column`) sit transparently on `--cream` with a `3px` top accent indicator when selected.
- **Shadow Strategy:** Flat (`0` shadow); depth comes from borders and `drop-shadow` on isolated cup photography.
- **Border:** `2px solid var(--ink)` on `.kit-card`; `3px solid var(--ink)` baseline under `.size-visual` and `.section-head`.
- **Internal Padding:** `28px 24px` (`20px` gap) on Sample Kit cards; `20px 0 0` on size columns.

### Navigation & Flavor Dock
- **Top Header (`.site-header`):** `56px` horizontal padding (`20px 22px` mobile), custom inline SVG waffle-cup `brand-glyph` (`34px`) beside `Archivo Black` wordmark (`1.5rem`), three uppercase `0.875rem` links with `2px` `--bg-secondary` scale-X hover underline, and the right-aligned bag button with a `--bg-secondary` count chip.
- **Flavor Counter Dock (`.flavor-dock`):** `64%` width bottom-left `--cream` slab (`36px` top-right radius on desktop, `0px` below `1080px`) holding four equal columns; active flavor receives a `3px` `--accent` bottom border and `rgba(29, 17, 8, 0.06)` tint.

### Signature Component: Slide-Over Sample Bag Drawer
- **Drawer & Backdrop (`.bag-drawer`):** `min(440px, 100vw)` right-edge panel on `--cream` with a `4px solid var(--ink)` left border, animated in over `320ms` (`cubic-bezier(0.32, 0.72, 0, 1)`) above a `rgba(20, 10, 4, 0.56)` backdrop (`Escape` key dismissible).
- **Controls:** `40px` square `2px solid var(--ink)` close button (`X`), `28px` square `2px solid var(--ink)` quantity stepper buttons (`Minus`/`Plus`), uppercase `--accent` `Remove` link, and full-width `--bg-primary` confirmation button (`16px` padding).

## Do's and Don'ts

### Do:
- **Do** keep all seven flavor CSS custom properties (`--bg-primary`, `--bg-secondary`, `--accent`, `--accent-text`, `--ink`, `--cream`, `--muted-primary`) synchronized when adding or switching flavors.
- **Do** apply `.tabular` (`font-variant-numeric: tabular-nums`) to every cup capacity, millimeter measurement, temperature badge, hold duration, pack price, and cart count.
- **Do** retain `3px solid var(--accent)` `:focus-visible` outlines with `3px` offset and `@media (prefers-reduced-motion: reduce)` fallbacks that drop `transform` animations to `none`.
- **Do** keep copy concise (`max-width: 46ch` on hero subcopy, `38ch` on section notes) and pair every action control with sharp `0px` corners.

### Don't:
- **Don't** introduce `rounded-full` pill tags, category chips, or rounded buttons anywhere in the storefront.
- **Don't** place a pre-headline eyebrow or kicker above the hero `h1` (`SIP. BITE. ZERO WASTE.`).
- **Don't** replace `Archivo Black` or `Work Sans` with generic system/display fonts or synthesize faux weights on `Archivo Black`.
- **Don't** wrap size comparison columns or construction spec rows in heavy drop-shadowed cards; preserve the flat `2px`–`3px` ruled layout.
