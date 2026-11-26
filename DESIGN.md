# Design: Raman Daksh Portfolio

The locked system. Every Hallmark & Impeccable run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the first page: Index-First / Specimen Sheet
- Theme: Studio (deal 2/3, seed software-engineer-portfolio-raman-4adb·bb2e0c17·2026-11-26·r0)
- Axes: light/roman-serif/warm · posture: restrained

## Tokens
`src/app/tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(97.2% 0.006 215);
  --color-paper-2: oklch(94% 0.009 215);
  --color-paper-3: oklch(90.5% 0.011 215);
  --color-paper-hi: oklch(99% 0.004 215);
  --color-ink: oklch(16% 0.032 250);
  --color-ink-2: oklch(34% 0.022 245);
  --color-muted: oklch(49% 0.018 240);
  --color-rule: oklch(84% 0.010 225);
  --color-accent: oklch(68% 0.172 50);
  --color-accent-ink: oklch(16% 0.032 250);
  --color-focus: oklch(52% 0.15 48);
  --color-dot: color-mix(in oklab, var(--color-ink) 20%, transparent);
  --color-mark: color-mix(in oklab, var(--color-ink) 72%, transparent);
  --font-display: "Hedvig Letters Serif", ui-serif, Georgia, serif;
  --font-body: "Geist", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 3px;
  --radius-pill: 3px;
  --rule-hair: 1px;
  --shadow-card: none;
  --shadow-sheet: 1px 2px 0 color-mix(in oklab, var(--color-ink) 7%, transparent), 10px 18px 36px -14px color-mix(in oklab, var(--color-ink) 32%, transparent);
  --tracking-display: -0.022em;
}
```
The spacing scale, the type scale, the easings and the durations live in `src/app/tokens.css`.

## Controls
- Primary: cadmium-orange fill (`--color-accent`) with ink text (`--color-accent-ink`) · radius 3px (`--radius-pill`) · height 40px
- Secondary: paper-2 fill with ink border (`--color-rule`) · same radius and height

## Motion
- Character: calm; exponential ease-out; under reduced motion all transitions terminate instantly.

## Surfaces
- Proof sheets: `.sheet` container with 1px rule, 3px radius, top-left diffused drop shadow (`--shadow-sheet`).
- Crop marks: `.crop` architectural registration marks at container corners.

## Exports
`src/app/tokens.css` and `src/app/base.css` in this project.
