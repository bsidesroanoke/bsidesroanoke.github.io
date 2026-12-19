## Context

Today the site's typography is effectively unset. The only `font-family` declarations (`src/styles/global.css:38`, `src/components/BlogPostUi.astro:40`) name an "Inter" that is never loaded (no `@font-face`, no link, no font files), and the `global.css` rule is itself overridden by Tailwind's `font-sans` utility on `<body>`. Net effect: every page renders in the visitor's system sans-serif.

The theme system already provides the seam we need. `src/layouts/Layout.astro:31` computes `themeClass = eventYear >= 2027 ? 'theme-brand' : 'theme-legacy'` and applies it to `<body>`. The latest event is 2027, so the homepage renders `theme-brand` today; 2023/2024/2026 render `theme-legacy`. The brand theme already drives its color palette through per-theme CSS custom properties (`--c-*`), giving us a proven pattern to mirror for fonts.

Constraints:
- Pre-2027 (legacy) pages must look exactly as they do now.
- Font sizes must not change; only family and weight.
- The SVG logo mark is already Montserrat per the brand owner and is not touched.
- The dev environment is a no-AVX QEMU VM (unrelated to this change, but relevant to how the change is verified locally — see Migration).

## Goals / Non-Goals

**Goals:**
- Brand theme renders Montserrat (display) + Inter (body) with the role/weight mapping in the spec.
- A single source of truth for typography (per-theme CSS custom properties).
- Legacy pages are visually frozen and issue zero font downloads.
- No `!important`; win the cascade by specificity.
- Same-origin font delivery (no third-party runtime request).

**Non-Goals:**
- Changing any font-size.
- Touching the SVG logo mark.
- Re-styling the legacy theme.
- Introducing a Google Fonts CDN dependency.

## Decisions

### D1: Per-theme CSS custom properties as the source of truth
Mirror the existing `--c-*` color pattern with `--font-body` and `--font-display`, but scoped to `.theme-brand` ONLY — deliberately NOT on `:root`.

```
.theme-brand {
  --font-body:    'Inter Variable', ui-sans-serif, system-ui, sans-serif;
  --font-display: 'Montserrat Variable', ui-sans-serif, system-ui, sans-serif;
}
/* .theme-legacy intentionally defines neither */
```

Rationale: colors use `:root` as a global default, but fonts must not. Because custom properties inherit, a `:root` definition would make a `theme-legacy` page *resolve* `--font-display` to Montserrat even though it never renders it — violating the spec's "legacy references no web font" check. Scoping to `.theme-brand` means a legacy page resolves neither token to a web font, and the freeze is airtight. (Discovered during implementation; the original draft showed `:root, .theme-brand`.) Alternative (hardcoding families per rule) rejected — it scatters the identity and makes the freeze fragile.

### D2: Win the cascade with `.theme-brand` element specificity, not `!important`
The theme class on `<body>` gives heading rules the specificity needed to override Tailwind weight utilities already on every heading:

```
.theme-brand h1  = (0,1,1)  >  .font-extrabold = (0,1,0)   ✓
.theme-brand h2  = (0,1,1)  >  .font-bold      = (0,1,0)   ✓
.theme-brand h3  = (0,1,1)  >  .font-semibold  = (0,1,0)   ✓
```

This means the ~30 existing `font-bold`/`font-extrabold`/`font-semibold` classes across pages need no edits. Rationale: avoids a large, error-prone sweep of component markup. Alternative (replace every weight utility with a `font-display`/custom class) rejected as high-churn.

### D3: Body font via `body.theme-brand`, leaving `font-sans` on legacy
The `<body>` carries both the theme class and `font-sans`. We override only for brand:

```
body.theme-brand { font-family: var(--font-body); }   /* (0,1,1) > .font-sans (0,1,0) */
```

Legacy `<body>` keeps `font-sans` and is unchanged. The ImprovedSchedule island root also carries `font-sans`; that class is removed so the island inherits the body font (Inter under brand, system sans under legacy — correct in both). Rationale: minimal, targeted overrides that don't disturb legacy.

### D4: Self-host via Fontsource variable packages
Add `@fontsource-variable/inter` and `@fontsource-variable/montserrat`. One variable file per family covers 400–700. Imported once in `global.css`.

Rationale vs Google Fonts CDN: same-origin (no third-party request per visitor, no privacy surface), works offline, no render-blocking external stylesheet, and the per-theme var system means legacy pages never trigger the font download. Google Fonts was considered and is acceptable, but Fontsource gives the cleaner legacy-freeze and removes a runtime external dependency.

### D5: Make the BlogPostUi scoped heading rule theme-aware
`BlogPostUi.astro` currently forces `'Inter'` on `.prose-invert h1..h6` for all themes. Once Inter is actually loaded, that rule would leak Inter into legacy blog posts, violating the freeze. The `font-family` line is removed from the scoped rule (colors retained); heading typeface is owned by the global `.theme-brand` rules. Rationale: single owner for heading fonts; removes the landmine.

## Risks / Trade-offs

- [Variable-font family-name mismatch] → Fontsource variable packages expose specific family names (e.g. `'Inter Variable'`, `'Montserrat Variable'`); the `--font-*` token lists must use the exact names the packages emit. Verify computed `font-family` in dev before finalizing.
- [Specificity surprise from a deeper Tailwind utility] → if any heading carries a utility with specificity ≥ (0,1,1), the theme rule could lose. Mitigation: the audit found only single-class weight utilities on headings; spot-check computed styles on the highest-risk headings (event title h1, schedule h2).
- [FOUC / swap flash on brand pages] → Fontsource defaults to `font-display: swap`; acceptable. The system-sans fallback chain keeps text visible during load.
- [Legacy regression via an unaccounted `font-sans`/Inter reference] → Mitigation: the audit found exactly two `font-sans` usages and one scoped Inter rule; after the change, grep confirms no remaining `Inter`/`Montserrat` reference reachable by `.theme-legacy`.
- [Bundle size] → two variable fonts add same-origin weight, but only fetched on brand pages; legacy unaffected.

## Migration Plan

1. Add the two Fontsource packages; import in `global.css`.
2. Add `--font-body`/`--font-display` tokens and the `.theme-brand` typography rules; add `body.theme-brand`.
3. Remove `font-sans` from the ImprovedSchedule root; remove the `font-family` line from BlogPostUi's scoped heading rule; set the wordmark font.
4. Verify on a brand page (homepage, 2027 event) and a legacy page (2026 event) per the spec scenarios.
5. Rollback: revert the CSS/component edits and remove the packages; no data or content migration involved.

Note: local verification runs on the no-AVX dev VM. The Astro-compiler WASM workaround applied to get the dev server running is unrelated to this change and must not be conflated with it; this change is pure CSS/component styling.

## Open Questions

- None blocking. (h3 weight fixed at 600 per brand-owner direction; SVG mark confirmed already-Montserrat and out of scope.)
