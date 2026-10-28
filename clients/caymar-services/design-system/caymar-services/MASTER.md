# Design System Master File

**Project:** caymar-services
**Option:** janney, chosen by the client on 2026-10-28 (staged at caymar-option-janney.vercel.app)
**Replaces:** the generated "Legal Services" system (authority navy and trust gold, 2026-10-21), removed at the client's choice
**Design Dials:** Variance 5/10 | Motion 3/10 (Subtle) | Density 4/10 (Standard)

The feel is taken from the client's "Bold" reference, Janney Roofing: near black
grounds, one loud orange, tall condensed capitals, square edges, numbered black
tabs and hard section changes between black, white and a warm concrete grey.
Nothing of theirs is copied but the attitude.

The live values are in `site/src/styles/tokens.css`. This file says what they
are and the rules for using them.

---

## Colour

| Role | Hex | CSS variable | Use |
|------|-----|--------------|-----|
| Black | `#0E0E0E` | `--color-black` | grounds, headings on light, the primary button's text |
| Char | `#161616` | `--color-char` | raised panels on black |
| Char 2 | `#222222` | `--color-char-2` | a second step on black |
| Orange | `#F07C1B` | `--color-orange` | the primary fill; text on black |
| Orange hot | `#FF8F33` | `--color-orange-hot` | hover on the orange fill |
| Orange ink | `#B84A08` | `--color-orange-ink` | orange as text on white or concrete; the focus ring |
| Steel | `#B8B8B8` | `--color-steel` | secondary text on black |
| Concrete | `#F3F2EF` | `--color-concrete` | the light alternate ground |
| White | `#FFFFFF` | `--color-background` | the page |
| Foreground | `#141414` | `--color-foreground` | body text |
| Muted text | `#555555` | `--color-muted-foreground` | secondary text on light |
| Border | `#D9D6CF` | `--color-border` | rules on light |
| Rule on dark | `rgb(255 255 255 / 0.14)` | `--color-rule-dark` | rules on black |
| Destructive | `#B91C1C` | `--color-destructive` | form errors |

Contrast, measured (WCAG 2.x):

| Pair | Ratio |
|------|-------|
| orange on black, black on orange | 6.99:1 |
| orange ink on white | 5.22:1 |
| orange ink on concrete | 4.66:1 |
| steel on char | 9.12:1 |
| muted on concrete | 6.66:1 |
| white on orange | 2.76:1, never used |

The old role names stay as aliases so nothing that asks for them breaks:
navy is black, gold is orange, gold-ink is orange ink, navy-soft is steel.

## Typography

| Role | Family | Notes |
|------|--------|-------|
| Headings | Oswald Variable | condensed, always set in capitals, line height 1.04 |
| Body | Archivo Variable | 1.0625rem, line height 1.6, measure 65ch |

Self hosted with `@fontsource-variable/oswald` and `@fontsource-variable/archivo`.
No Google Fonts link.

Scale: hero `clamp(2.6rem, 1.4rem + 5.2vw, 6rem)`, display
`clamp(2.1rem, 1.5rem + 2.6vw, 3.6rem)`, title `clamp(1.3rem, 1.15rem + 0.6vw, 1.65rem)`,
small 0.9375rem, label 0.875rem, the licence `clamp(2.4rem, 1.2rem + 4.6vw, 5.5rem)`.

## Space and shape

xs 4px, sm 8px, md 16px, lg 24px, xl 32px, 2xl 48px, 3xl 72px. Section padding
`clamp(3.75rem, 2.5rem + 5vw, 7.5rem)`, page margin `clamp(1rem, 0.4rem + 2.6vw, 3rem)`,
content width 1280px.

One radius, 0px: every control, frame and tab is square. One shadow, on framed
photographs only: `0 24px 48px -28px rgb(0 0 0 / 0.55)`.

## Motion

State changes 160ms, the who pays swap 260ms, easing `cubic-bezier(0.22, 1, 0.36, 1)`.
A short rise on the hero's lines on load; nothing reveals on scroll. Only
transform and opacity animate. Reduced motion makes everything instant.

## Components

- **The bar:** solid black, white links, the call as an orange outlined box, the primary as the orange fill, a 3px orange rule under it.
- **Hero:** black ground, the photograph bleeding in from the right and dissolving into the black under the type; the headline's last clause in orange.
- **Numbered tabs:** black squares with the step number, joined by one black rule.
- **Licence band:** black, the licence number in oversized type.
- **Primary button:** orange fill, black text, square, an arrow; orange hot on hover.

## Avoid

- White text on the orange.
- Orange as text on a light ground in anything but orange ink.
- Rounded corners, soft pastel grounds, gradients other than the hero's photograph fade.
- `filter` animation, `transition: all`, scroll listeners.
- Emoji icons, hidden credentials, text under 4.5:1, invisible focus.
