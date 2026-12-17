## Why

The 2027 brand package specifies a typographic identity (Montserrat for titles/headers, Inter for body text) that the site does not currently render: the only `font-family` declarations in the codebase reference an "Inter" that is never loaded, and that rule is itself overridden by Tailwind's `font-sans` utility on `<body>`. The result is that the entire site — including the new 2027 brand theme — renders in the visitor's system sans-serif. We want the 2027+ brand theme to carry the intended typefaces while leaving every pre-2027 (legacy) event visually untouched.

## What Changes

- Introduce two web-font families to the brand theme only: **Montserrat** (display) and **Inter** (body), self-hosted via Fontsource variable packages.
- Establish per-theme CSS custom properties (`--font-body`, `--font-display`) as the single source of truth for typography, mirroring the existing per-theme color-token pattern.
- Apply, under `.theme-brand` only:
  - `h1` (document titles) → Montserrat 700
  - `h2` (section headers) → Montserrat 600
  - `h3` (sub-section headers) → Montserrat 600
  - body text → Inter 400
  - inline callouts (`<strong>`/`<b>`) → Inter 700
  - the HTML brand wordmark (`.brand-wordmark`) → Montserrat 700
- Freeze the legacy theme: `.theme-legacy` references neither new family, so legacy pages render the existing system-sans stack and never download the new font binaries.
- Neutralize the two `font-sans` utilities that currently pin the system stack (Layout `<body>` and the ImprovedSchedule island root) so the brand theme's body font is inherited correctly.
- Make the `BlogPostUi` scoped `.prose-invert` heading rule theme-aware so loading Inter does not leak Inter into legacy blog posts.
- Font sizes are unchanged throughout; only family and weight change. (The brand guide's "11pt" is its Google-Docs context, not a CSS directive.)
- The SVG logo mark (`logo_nogrid_color.svg`) is already Montserrat per the brand owner and requires no change; it is not touched by this work.

## Capabilities

### New Capabilities
- (none)

### Modified Capabilities
- `brand-theme`: adds a typography dimension — brand-only Montserrat/Inter role-and-weight mapping, a per-theme font-token source of truth, and an explicit legacy typography freeze. Existing color requirements are unchanged.

## Impact

- **Dependencies**: add `@fontsource-variable/inter` and `@fontsource-variable/montserrat` (self-hosted; no third-party runtime request).
- **Styles**: `src/styles/global.css` (font tokens + `.theme-brand` typography rules).
- **Layout**: `src/layouts/Layout.astro` (body class handling).
- **Components**: `src/components/BlogPostUi.astro` (scoped heading rule made theme-aware), `src/components/ImprovedSchedule/ImprovedSchedule.tsx` (drop `font-sans`), `src/components/Header.astro` (wordmark font).
- **No content/schema changes**; no change to legacy event rendering.
- **Build/runtime**: font binaries bundled as same-origin assets; legacy pages issue zero font requests.
