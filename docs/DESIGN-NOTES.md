# Design Notes — chinmoysarkar.com

## Color Palette

Only four colors are used, defined as CSS custom properties in `portfolio/src/app/globals.css`:

| Token | Hex | Usage |
|---|---|---|
| `--color-ink` | `#131B2B` | Page background, darkest surfaces |
| `--color-navy` | `#2F4A63` | Card backgrounds, borders, subtle surfaces |
| `--color-teal` | `#5B91A3` | Links, buttons, accents, interactive elements |
| `--color-mint` | `#CFEAE0` | Primary text on dark backgrounds, headings |

Opacity variants (e.g. `mint/80`, `teal/85`) are used for secondary text and hover states.

## Contrast Checks (WCAG AA)

| Foreground | Background | Ratio | Use | Pass |
|---|---|---|---|---|
| mint `#CFEAE0` | ink `#131B2B` | 10.8:1 | Body text, headings | AA ✓ |
| teal `#5B91A3` | ink `#131B2B` | 4.5:1 | Links, accent text | AA ✓ |
| ink `#131B2B` | teal `#5B91A3` | 4.5:1 | Button text on teal bg | AA ✓ |
| mint/80 | ink `#131B2B` | ~8.5:1 | Secondary body text | AA ✓ |
| mint/70 | ink `#131B2B` | ~7.3:1 | Tertiary text | AA ✓ |
| mint/50 | ink `#131B2B` | ~5.1:1 | Footer text, muted | AA ✓ |
| teal `#5B91A3` | navy/40 on ink | ~4.1:1 | Tags on card bg | AA (large) ✓ |

Navy (`#2F4A63`) is never used as a text color on ink — it is only for surfaces and borders (ratio 1.8:1 against ink, insufficient for text).

## Typography

- Font: Inter via `next/font/google`, self-hosted
- Weights: 400 (body), 500 (medium emphasis), 600 (subheadings), 700 (headings)
- Body size: 16px (1rem) minimum, 18px on `md`+
- Line height: 1.5+ for body text

## Spacing

- Sections: `py-14` (56px) mobile, `py-20` (80px) desktop
- Section headings: `mb-10` (40px) mobile, `mb-14` (56px) desktop
- Max content width: 1100px (hero/grid), prose blocks naturally narrower via `max-w-2xl`

## Animation

- Hover/focus transitions only: `transition-colors duration-200` or `transition-transform duration-200`
- Project card hover: `-translate-y-1` (4px lift)
- All transitions use CSS, no JS animation
- `prefers-reduced-motion: reduce` disables all transitions and animations

## Layout

- Single page, no navbar
- Centered column, max-width 1100px
- Mobile-first: stacked layout, then side-by-side on `md` (768px)
- Hero: photo + text side by side on desktop, stacked on mobile
- Projects: 2-column grid on `md`, single column on mobile
