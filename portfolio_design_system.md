---
name: "Ink & Ember Editorial"
description: "An ink-black editorial portfolio system pairing soft lilac and lava orange accents with expressive serif headlines and crisp technical metadata."
---

## Overview

Ink & Ember Editorial is a dark-mode personal portfolio system built for Abdurrahman Luqman Yusuf — a student, teacher, and web developer. It balances editorial warmth with technical clarity: an ink-black canvas creates quiet depth, soft lilac carries primary interactive focus and academic/teaching highlights, and lava orange marks key actions, live engineering work, and focal accents.

The visual language draws from **Minimalism** and **Editorial** print systems: generous whitespace, borderless tonal surface steps, expressive serif display typography, and monospace metadata.

## Colors

The palette anchors on a warm ink-black ground (`#100E11`) and plum-charcoal elevated surfaces (`#1A161C`), avoiding pure `#000000` to prevent light-text halation.

- **Soft Lilac (`#DFC5FE`)**: Primary interactive color for active navigation states, primary buttons, and teaching/research highlights. Paired with deep plum ink (`#25113E`) for high-contrast text.
- **Lava Orange (`#FF4F1F`)**: High-energy secondary accent reserved for key calls to action, featured badges, and developer project markers. Paired with ink black (`#100E11`) for accessible legibility.

```yaml
colors:
  surface: "#100E11"
  on-surface: "#E7E1E5"
  on-surface-muted: "#B0A9B3"
  surface-container: "#1A161C"
  surface-container-high: "#241F27"
  outline: "#4A454E"
  soft-lilac: "#DFC5FE"
  on-soft-lilac: "#25113E"
  lava-orange: "#FF4F1F"
  on-lava-orange: "#100E11"
  primary: "#DFC5FE"
  on-primary: "#25113E"
  primary-container: "#3A2755"
  on-primary-container: "#EDDCFF"
  accent: "#FF4F1F"
  on-accent: "#100E11"
  accent-container: "#3C0800"
  on-accent-container: "#FFDBD2"
```

## Typography

A three-voice typographic hierarchy pairs **Fraunces** for editorial display and section headings, **Inter** for readable narrative copy and UI controls, and **IBM Plex Mono** for dates, role tags, and technical metadata.

```yaml
typography:
  display-lg:
    fontFamily: "Fraunces"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 62px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Fraunces"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Fraunces"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Fraunces"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Fraunces"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "IBM Plex Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts use a **Fixed-Max-Width Grid** (`1160px` max container) with 12 columns and `24px` gutters, collapsing to a single-column **Fluid Grid** on mobile with `20px` page margins. A strict `8px` spacing scale governs all internal padding and section rhythm, keeping section gaps (`64px`) clearly distinct from component padding (`16px`–`24px`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Depth is conveyed through **Tonal Layers** rather than drop shadows. Content rests on the ink-black `surface` (`#100E11`), cards step up to `surface-container` (`#1A161C`), and interactive hover states lift to `surface-container-high` (`#241F27`). Hairline `1px` borders in `outline` (`#4A454E`) at low opacity are used sparingly for structural dividers and outlined pills.

## Shapes

A soft editorial shape language pairs generous `12px` and `20px` card radii with `9999px` pill controls for role filter chips and primary buttons. Nested media inside padded cards steps down one radius tier (`12px` inside `20px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and understated. Interactive hover and filter state transitions resolve in `120ms` so role filtering and accordion milestones feel immediate, while modal or drawer surfaces decelerate smoothly over `240ms`. Nothing loops or animates purely for decoration, and `prefers-reduced-motion` is respected.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice**: Thoughtful, direct, and grounded—reflective of an educator and engineer who explains complex ideas plainly without hype or buzzwords.
- **Capitalisation**: Sentence case for headings, navigation links, and button labels; uppercase monospace only for short role/date metadata tags (`STUDENT`, `TEACHER`, `DEVELOPER`).
- **Button and action labels**: Verb-led outcome labels (`Read essay`, `Explore project`, `Get in touch`), never generic `Submit` or `Click here`.
- **Numbers & dates**: ISO-style or crisp month-year formats (`2025 · 6 min read`) using `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
