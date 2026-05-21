# Hardstone Mineradora — Design System

## Typography
- **Serif**: Georgia (local TTF) — use for: H1, H2, large pull quotes, hero titles, number callouts
- **Sans-serif**: HelveticaNeue (local TTC) — use for: body, labels, badges, captions, nav links, metadata
- Hierarchy: serif at large scale (≥2rem), sans for supporting text
- Line length: max 68ch for body, 42ch for large pull quotes
- Leading: 1.15 for headings, 1.6 for body

## Color Tokens (OKLCH)
```
--color-stone-950:  oklch(0.13 0.025 145)  Main bg
--color-stone-800:  oklch(0.20 0.035 145)  Card surface
--color-stone-600:  oklch(0.32 0.045 145)  Borders / dividers
--color-stone-400:  oklch(0.55 0.04 145)   Muted text
--color-stone-100:  oklch(0.82 0.012 80)   Body text
--color-stone-50:   oklch(0.97 0.005 80)   Heading text
--color-gold-500:   oklch(0.75 0.12 82)    Main gold accent
--color-gold-400:   oklch(0.84 0.10 85)    Light gold (hover)
--color-gold-600:   oklch(0.65 0.13 80)    Dark gold
```

## Spacing
8pt grid. Sections: py-24 to py-48. Cards: p-8 to p-12. Gaps: gap-6 to gap-12.

## Motion
- Ease: cubic-bezier(0.25, 0.46, 0.45, 0.94) for luxury feel
- Duration: 600–900ms for reveals, 300–500ms for interactions
- Pattern: opacity 0→1 + translateY 32px→0 on scroll enter
- NO: slides from left/right, bounce, elastic, scale > 1.05
- Hero: GSAP ScrollTrigger for video parallax fade

## Components

### Button Solid
bg: oklch(0.75 0.12 82), text: dark, hover: oklch(0.84 0.10 85)
Padding: px-8 py-3, no border-radius (squared), uppercase, tracking-widest, font-sans text-sm

### Button Ghost
text: oklch(0.75 0.12 82), underline sweep via CSS `.btn-ghost` class
Transition: color 600ms, underline 700ms, both ease-luxury

### Badge
text-xs tracking-widest uppercase, border oklch(0.32 0.045 145), px-3 py-1, rounded-sm

### Container
max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16

## Page Structure (all inner pages)
1. Hero (image/video bg + overlay + title + meta)
2. Content sections (alternate bg tones for rhythm)
3. CTA or contact teaser at bottom

## Absolute Bans (per impeccable skill)
- No side-stripe borders
- No gradient text
- No glassmorphism as default
- No hero-metric template (big number + gradient accent)
- No identical card grids
- No modal as first thought
- No em dashes — use commas, colons, periods, parentheses
