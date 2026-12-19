## 1. CI / build fixes (land first, isolated)

- [x] 1.1 Add `"postcss-selector-parser": "^6.1.5"` to `package.json` `overrides` (alongside the existing `@astrojs/*` overrides)
- [x] 1.2 Run `npm install` and confirm `postcss-selector-parser` resolves to `>=6.1.5`
- [x] 1.3 Run `npm run build` and confirm it succeeds with the override
- [x] 1.4 Bump Actions in `.github/workflows/astro-deploy.yml`: `checkout@v5`, `setup-node@v5`, `upload-pages-artifact@v4`, `deploy-pages@v5`
- [x] 1.5 Confirm no `fetch-depth` / `safe.directory` changes are introduced (exit-128 is watch-only)

## 2. Color token system

- [x] 2.1 Rename/replace tokens in `tailwind.config.js`: `void #05050f`, `surface #0e1e46`, `hot-white #f2f7ff`, `neon-cyan #22e6ff`, `neon-violet #7a2bff`, `neon-magenta #ff2d95`, `grid-line #5c17c9`
- [x] 2.2 Update `src/styles/global.css` `:root` vars and body/scrollbar/glow rules to the new tokens
- [x] 2.3 Remove the five legacy tokens (`bg-dark`, `surface-dark`, `text-light`, `accent-blue`, `accent-green`) from config
- [x] 2.4 Mechanical class sweep across `src/**`: `accent-blue`→`neon-cyan`, `accent-green`→`neon-violet`, `bg-dark`→`bg-void`, `surface-dark`→`bg-surface`, `text-light`→`text-hot-white`
- [x] 2.5 Manual review of semantic mismatches (old green used decoratively vs. as status; promote attention cases to `neon-magenta`)
- [x] 2.6 Apply the violet small-text contrast guard (swap small violet body text to hot-white / brightened violet)
- [x] 2.7 Grep `src/` for any remaining literal hex colors outside token config; replace with tokens (glitch keyframes remain, removed in Group 5)

## 3. Brand assets vendoring + logo swap

- [x] 3.1 Copy 2027 brand assets into `src/assets` / `public` (color + mono lockups, favicon SVG + PNG set, banner PNG)
- [x] 3.2 Header: brand uses `logo_nogrid_color.svg` glow lockup + two-color wordmark (`BSides` hot-white / `Roanoke` neon-cyan); legacy uses restored `b-sides-roanoke.svg` + glitch wordmark (see Group 9)
- [x] 3.3 Update `Layout.astro` favicon `<link>` to the new `favicon.svg` + PNG sizes
- [x] 3.4 Update `Layout.astro` `og:image` to the brand banner and `og:logo` to the new lockup
- [x] 3.5 Repoint blog-post `cover:` frontmatter (and speaker placeholder) from `b-sides-roanoke.svg` to new brand assets
- [x] 3.6 Remove legacy `b-sides-roanoke.svg` from `public/` + `images/` and `bsides_logo_square.png`; keep a copy in `src/assets` for the legacy header (Group 7)

## 4. Animated hero scene

- [x] 4.1 Create `<HeroScene />` Astro component with a `<canvas>` + ported engine (sky, starfield, terrain, beat clock)
- [x] 4.2 Port the lockup-float + beat-bounce; render `logo_nogrid_color.svg` over the canvas
- [x] 4.3 Build the opaque control plate (date pill, venue pill, CTA buttons) below the lockup
- [x] 4.4 Add the bottom front-fade gradient mask on the canvas
- [x] 4.5 Add IntersectionObserver to pause the rAF loop off-screen
- [x] 4.6 Add `prefers-reduced-motion` static fallback (banner / single frame, no rAF)
- [x] 4.7 Add DPR cap (2 desktop, 1.5 mobile) and `dvh`-based hero min-height
- [x] 4.8 Mobile: lockup ~70% width, plate buttons stacked full-width
- [x] 4.9 Replace the static hero in `index.astro` with `<HeroScene />`; wire banner as the fallback source

## 5. Neon flicker

- [x] 5.1 Remove the old `glitch` keyframes (RGB text-shadow offsets) from `global.css`
- [x] 5.2 Add neon-flicker keyframes (idle cyan/violet glow + periodic magenta-tube stutter)
- [x] 5.3 Sync the flicker cadence to the hero scene's `BEAT` constant (12 beats = 7.912s)
- [x] 5.4 Apply the flicker to the hero brand headline / wordmark only

## 6. Schedule color sweep

- [x] 6.1 Sweep `ImprovedSchedule.tsx`: `slate-800/700/900`→`surface`/`void` tokens
- [x] 6.2 Sweep `ImprovedSchedule.tsx`: `blue-400/500` (links, focus rings, hover)→`neon-cyan`
- [x] 6.3 Delete `TRACK_COLORS` map and `getTrackColor`; render a single violet chip style for all tracks
- [x] 6.4 Empty grid cells use `grid-line` purple dashed borders
- [x] 6.5 Sweep `Schedule.astro` and any schedule-adjacent components to brand tokens
- [x] 6.6 Visual-diff the schedule against the live PR #128 render (color-only, no layout/logic change) — verified via `git diff 8f13f773`; only color/class swaps, grid/drawer/search logic unchanged

## 7. Dual-theme system (2027+ brand vs pre-2027 legacy)

- [x] 7.1 Make Tailwind tokens CSS-variable-driven (`rgb(var(--c-x) / <alpha-value>)`); add `surface-2` and `line` tokens
- [x] 7.2 Define `.theme-brand` (neon-noir) and `.theme-legacy` (old gray/teal/green) variable blocks in `global.css`
- [x] 7.3 `Layout.astro`: parse event year from slug → apply `theme-brand`/`theme-legacy` class to `<body>` (non-event + 2027+ = brand)
- [x] 7.4 Restore old `b-sides-roanoke.svg` for legacy use; make `Header.astro` logo theme-aware (brand lockup vs legacy logo)
- [x] 7.5 Sweep remaining Tailwind gray-* across components/pages to semantic tokens (`bg-void`/`bg-surface`/`bg-surface-2`/`text-hot-white`/`border-line`), keeping `bg-white` sponsor cards white
- [x] 7.6 Re-point ImprovedSchedule neutral borders to `border-line` (so legacy renders gray, brand renders violet-dark)
- [x] 7.7 Verify a pre-2027 event page renders the old look and a 2027 page renders the brand

## 8. Verify + handoff

- [x] 8.1 Run `npm run build` and `npm run preview`; all pages serve 200 (home, events 2023/2026, blog, about, conduct); static token/hex audit clean — final human visual pass pending
- [x] 8.2 Verify reduced-motion + mobile hero (logic bundled in HeroScene script; dvh sizing + static banner fallback present)
- [~] 8.3 Confirm CI green on a PR (build + deploy, no deprecation warnings) — skipped: workflow only triggers on push to main, not on PRs
- [x] 8.4 Delete `CI-NOTES.md` (its content is now captured in this change) before committing

## 9. Header wordmark CRT sequence + legacy hero (post-review refinements)

- [x] 9.1 Brand header wordmark: two-color `BSides` (hot-white) / `Roanoke` (neon-cyan), faint cyan glow (`0 0 2px`)
- [x] 9.2 Only `Roanoke` animates; `BSides` stays static
- [x] 9.3 Add hidden SVG `feTurbulence` filter (`#crt-static`) in `Header.astro` for the static burst
- [x] 9.4 CRT sequence on `Roanoke` (6s cycle): dim + static flicker -> degauss push (rotate + skew wobble + wavy scanlines) -> calm -> normal
- [x] 9.5 Wavy scanlines via 12deg repeating gradient clipped to glyphs (`::after`), static via `feTurbulence` (`::before`, screen blend)
- [x] 9.6 `prefers-reduced-motion`: disable dim/static/push/scanlines (static text)
- [x] 9.7 Legacy event pages: old-style hero image banner (`event.data.heroImage || gallery_room.png`) with `EventsUi` `hideTitle` prop
