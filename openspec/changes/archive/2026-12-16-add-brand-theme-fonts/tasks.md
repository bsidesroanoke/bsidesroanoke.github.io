## 1. Dependencies

- [x] 1.1 Add `@fontsource-variable/inter` and `@fontsource-variable/montserrat` to `package.json` dependencies and install
- [x] 1.2 Confirm the exact emitted variable family names (`Inter Variable`, `Montserrat Variable`) for use in the font tokens

## 2. Font tokens (global.css)

- [x] 2.1 Import both Fontsource variable packages in `src/styles/global.css`
- [x] 2.2 Add `--font-body` (Inter-led) and `--font-display` (Montserrat-led) to the `:root, .theme-brand` block
- [x] 2.3 Confirm `.theme-legacy` defines neither `--font-body` nor `--font-display` (legacy freeze)

## 3. Brand typography rules (global.css)

- [x] 3.1 Add `body.theme-brand { font-family: var(--font-body); }`
- [x] 3.2 Add `.theme-brand h1 { font-family: var(--font-display); font-weight: 700; }`
- [x] 3.3 Add `.theme-brand h2 { font-family: var(--font-display); font-weight: 600; }`
- [x] 3.4 Add `.theme-brand h3 { font-family: var(--font-display); font-weight: 600; }`
- [x] 3.5 Add brand body/callout rule: `.theme-brand strong, .theme-brand b { font-weight: 700; }` (body weight 400 inherited from `body.theme-brand`)
- [x] 3.6 Remove the now-dead `body { font-family: 'Inter', sans-serif; }` rule (superseded by the token system)

## 4. Override-surface fixes

- [x] 4.1 Remove `font-family: 'Inter', sans-serif;` from the `.prose-invert` heading rule in `src/components/BlogPostUi.astro` (keep colors) so Inter does not leak into legacy
- [x] 4.2 Remove `font-sans` from the ImprovedSchedule root `<div>` in `src/components/ImprovedSchedule/ImprovedSchedule.tsx` so the island inherits the body font
- [x] 4.3 Set the HTML brand wordmark (`.brand-wordmark`) to `font-family: var(--font-display)` (Montserrat 700)

## 5. Verify on brand theme

- [x] 5.1 Homepage (2027): h1 = Montserrat 700, h2 = Montserrat 600, h3 = Montserrat 600 (CDP-verified)
- [x] 5.2 Homepage: body text = Inter 400; body-text `<strong>` = Inter 700 (CDP-verified)
- [x] 5.3 Header wordmark renders Montserrat 700 (CDP-verified)
- [x] 5.4 Font files load from same origin; zero external font CDN requests (CDP-verified)
- [x] 5.5 No `!important` used; blog h1 with `font-extrabold` computes to 700 — theme rule won

## 6. Verify legacy freeze

- [x] 6.1 2026 event page: headings and body render the system-sans stack with original weights (CDP-verified)
- [x] 6.2 2026 event page: zero requests for Inter/Montserrat font files (CDP-verified)
- [x] 6.3 2026-dated blog post: h1 is Montserrat, not forced Inter (landmine fix confirmed)
- [x] 6.4 Grep confirms Inter/Montserrat only in the `@import` + `.theme-brand` token block; nothing reachable by `.theme-legacy`

## 7. Size & regression guard

- [x] 7.1 Computed `font-size` unchanged (h1 60px / h2 24px / body 16px on both themes; no size utilities touched)
- [x] 7.2 `npm run build` passes (67 pages); fonts bundled same-origin to `dist/_astro/`, no external CDN
