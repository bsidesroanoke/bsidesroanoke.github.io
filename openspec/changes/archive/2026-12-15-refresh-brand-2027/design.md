## Context

The 2027 brand package (`~/src/bsides_2027_logos`, mirrored at github.com/bsidesroanoke/bsides_2027_logos) defines a neon-noir identity: void `#05050f` night sky, a five-point Mill Mountain star in magenta/white/cyan neon over the BSides lockup, a synthwave grid racing to a vanishing point, wireframe Blue Ridge hills. The package ships regenerable SVG/PNG assets (color + mono lockups, gradient-star favicons, a 4:1 banner, a 1080p loop) and a self-contained animated demo site (`assets/website/index.html`) whose canvas engine is ~230 lines of dependency-free vanilla JS (seeded mulberry32 PRNG, canvas 2D, `requestAnimationFrame`, 91 BPM beat clock).

Current site state:
- Tailwind tokens: `bg-dark #121212`, `surface-dark #1e1e1e`, `text-light #e0e0e0`, `accent-blue #00bcd4`, `accent-green #00c853`. ~64 usages across 15 files.
- Header: legacy `b-sides-roanoke.svg` + redundant "BSides Roanoke" text + `glitch-text` (broken-CRT RGB-offset animation).
- Hero (`index.astro`): static `gallery_room.png`/`heroImage` at 30% opacity behind a `bg-gray-900/70` card holding title/date/venue/CTAs.
- Schedule (`ImprovedSchedule.tsx`, just merged via PR #128): built its own raw-Tailwind color world — `slate-800/700/900`, `blue-400/500`, and a six-hue `TRACK_COLORS` map (red/blue/green/purple/blue-300/gray-400). Zero brand tokens.
- CI: Dependabot `postcss-selector-parser` update fails (typography pins exact 6.0.10); Actions emit Node 20 deprecation warnings; a non-fatal `git exit 128` from checkout's shallow-clone cleanup.

Constraints: must work on mobile; must honor reduced-motion; the brand package is regenerable (we vendor its outputs, we don't fork its source); the schedule PR is already deployed so we're sweeping a live component.

## Goals / Non-Goals

**Goals:**
- Put the entire site on the 2027 brand palette via renamed, centralized tokens with a no-hardcoded-hex rule.
- Replace the legacy logo/favicon/OG image with the 2027 lockup, gradient-star favicon, and banner preview.
- Deliver a live animated canvas hero ported from the brand engine, with the lockup floating over it and an opaque control plate for actions.
- Replace the glitch animation with an on-theme neon flicker synced to the hero's beat clock.
- Bring the schedule grid onto brand tokens and collapse track chips to a single violet style.
- Clear the CI/build failures handed off in CI-NOTES.md.

**Non-Goals:**
- Regenerating or modifying the brand package's source (we consume its exported assets).
- Per-event custom hero imagery (the `heroImage` field's role is reduced — see Decision 5).
- Multi-color track coding (explicitly rejected by the stakeholder — single violet chips).
- The `git exit 128` fix (watch-only per CI notes; blind changes risk more noise).
- Changing deploy behavior, routing, or content model.

## Decisions

### 0. Dual theme by event year (added mid-implementation)
**Stakeholder directive:** keep the old look for pre-2027 events; the 2027 brand applies to 2027 and beyond only.

The site's real surfaces are Tailwind default grays (`bg-gray-900`/`800`, `text-gray-*`), not the old custom tokens (which had zero class usages). A single global revalue would restyle historical event pages, which the stakeholder rejected. Resolution: a **semantic-token dual theme** keyed on the event year.

- All Tailwind color tokens become CSS-variable-driven (`rgb(var(--c-x) / <alpha-value>)` so opacity modifiers still work).
- Two theme classes define the variable values:
  - `.theme-brand` (2027+): the neon-noir palette (void `#05050f`, surface `#0e1e46`, cyan/violet/magenta neon).
  - `.theme-legacy` (pre-2027): the old values (gray-900 bg, gray-800 surface, teal `#00bcd4` accent, green `#00c853` secondary, gray-700 borders).
- Components use the semantic tokens uniformly (`bg-void`, `bg-surface`, `text-hot-white`, `text-neon-cyan`, `border-line`, …); the theme class swaps the actual colors. Old event pages render old colors through the same classes.
- **Theme key:** parse the 4-digit year from the page's event slug. `year >= 2027` → brand; earlier → legacy. Non-event pages (about, blog, conduct) and the homepage (latest = 2027) default to brand.
- **Header logo is theme-aware:** brand → new mono-white lockup; legacy → the old `b-sides-roanoke.svg` (retained for this purpose).
- **Hero scene** is homepage-only (always 2027/brand); legacy event pages never render it.
- Added semantic tokens beyond the original eight: `surface-2` (raised inputs/hover) and `line` (neutral border) so the brand's violet-tinted borders and the legacy's gray borders both resolve correctly from one class.

### 1. Token rename to brand names (not value-only swap)
Rename Tailwind tokens to brand names and change values in one pass:

| Old token | New token | Hex | Role |
|---|---|---|---|
| `bg-dark` | `void` | `#05050f` | page background |
| `surface-dark` | `surface` | `#0e1e46` (ridge-near) | cards, panels |
| `text-light` | `hot-white` | `#f2f7ff` | body text |
| `accent-blue` | `neon-cyan` | `#22e6ff` | primary CTA, links, glow |
| `accent-green` | `neon-violet` | `#7a2bff` | secondary chrome, labels |
| (new) | `neon-magenta` | `#ff2d95` | attention highlighter (CFP OPEN, NEW) |
| (new) | `grid-line` | `#5c17c9` | decorative grid / empty-cell borders |

- **Why rename, not just revalue:** `accent-blue: #ff2d95` is a lie that rots the codebase. Brand names are self-documenting and the spec makes the mapping verifiable.
- **Alternative considered:** keep old names, change hex — rejected (dishonest names, future confusion).
- **Mechanical sweep:** the ~64 usages are a scripted find/replace of class names (`accent-blue`→`neon-cyan`, etc.) plus manual review of semantic mismatches (where old green was decorative vs. status).
- **No-hardcoded-hex rule:** after the sweep, no component contains a literal hex color; all color flows through tokens. Verifiable by grep in review.

### 2. Contrast guard on violet
Violet `#7a2bff` on void is ~3.5:1 — passes AA for large text/UI but fails for small body-size links. Spec rule: violet is for large text, borders, chips, and glow only; small status text uses hot-white or a brightened violet (`#9b5cff`). Cyan and magenta both clear AA on void for their roles.

### 3. Logo placement per brand mono guidance
- **Header:** `logo_nogrid_color.svg` glow lockup + a two-color wordmark (`BSides` hot-white / `Roanoke` neon-cyan) with a CRT degauss sequence on "Roanoke" (see Decision 9). Legacy header keeps the old `b-sides-roanoke.svg` + `glitch-text`.
- **Hero:** `logo_nogrid_color.svg` (transparent bg, full neon) floats over the canvas scene.
- **Favicon:** new `favicon.svg` + PNG set (16/32/48/96/144); update `Layout.astro` `<link rel="icon">` and `og:logo`.
- **OG preview:** `banner_1600x400.png` (the static frame of the hero composition) as `og:image`. A 1200×630 OG-optimized variant is regenerated from the brand engine if time allows; the 4:1 banner is acceptable otherwise.
- **Blog covers:** repoint the `cover:` frontmatter from the legacy `b-sides-roanoke.svg` to the new lockup/banner.
- **Retire:** `b-sides-roanoke.svg`, `bsides_logo_square.png` removed from `public/`/`src/assets/`.

### 4. Hero = live canvas scene, hero-contained (not fixed-behind-everything)
Port the brand engine into an Astro component (`<HeroScene />`) with a `<canvas>` + inline script.

- **Composition:** sky + twinkling starfield + wireframe terrain driving toward the viewer; the color lockup floats centered with the beat bounce; a control plate (date pill, venue pill, CTA buttons) sits below on an opaque void plate.
- **Why hero-contained, not fixed full-page:** a fixed full-viewport canvas behind long content hurts perf and readability. Contained keeps the drama in the hero and lets content scroll normally.
- **The front fade:** `mask-image: linear-gradient(to bottom, black 65%, transparent 100%)` on the canvas so near grid lines dissolve into the page background instead of guillotining at the hero edge.
- **The control plate rule:** nothing text-sized floats directly on the live scene (moving grid strobes through translucent glyphs). The scene carries exactly one object — the lockup (which has its own dark outline + glow, readable by design). Everything else sits on an opaque plate (`void` @ ~90% + cyan edge).
- **Mobile:** hero `min-height` in `dvh` (iOS collapsing-toolbar safe); lockup scales to ~70% width at phone width; plate buttons stack full-width. The engine's projection math is resolution-relative so it scales for free; per-frame cost at phone width ≈ 600 line segments (trivial).
- **Perf hygiene:** DPR cap (2 desktop, 1.5 mobile); IntersectionObserver pauses the `requestAnimationFrame` loop when the hero scrolls off-screen.
- **Reduced motion:** `prefers-reduced-motion: reduce` → no rAF loop; render a single static frame or show `banner_1600x400.png` directly. This is also the SSR-safe fallback (canvas is client-only).
- **Alternative considered:** play `loop_1080p.mp4` as hero background — rejected (the canvas is lighter, interactive, beat-syncable, and the video is just a recording of the same engine).

### 5. `heroImage` field reduced, not removed
The events `heroImage` frontmatter becomes vestigial for the homepage hero (the scene replaces it). Keep the field in the schema as the reduced-motion / no-canvas fallback source; if absent, fall back to the brand banner. No content migration.

### 6. Glitch → neon flicker on the same beat
Replace the broken-CRT `glitch` keyframes with a neon-tube flicker:
- Idle: `text-shadow: 0 0 6px neon-cyan, 0 0 18px neon-violet`.
- Buzz: every ~8s for ~300ms, the magenta tube stutters — small (1–2px) jitter + opacity dip, then re-strikes.
- The flicker cadence rides the same `BEAT` constant (91 BPM) as the hero starfield twinkle, so headline and sky pulse as one instrument.
- Applied to the hero headline / brand wordmark only, not body text.

### 7. Schedule sweep + single violet track chip
- `slate-800/700/900` → `surface`/`void` tokens; `blue-400/500` (links, focus rings, hover borders) → `neon-cyan`.
- **Delete `TRACK_COLORS` and `getTrackColor`** (tsx:43-51). Every track chip renders a single violet chip style (violet border/text on a translucent violet fill).
- **Why single-color:** stakeholder explicitly rejected multi-hue track coding ("don't want to get crazy"). It also sidesteps the unsolvable "Red Team wants red, brand has no red" tension and removes a whole class of future mapping decisions.
- Empty grid cells adopt `grid-line` purple dashed borders, tying the schedule into the brand's grid motif.

### 8. CI/build fixes (from CI-NOTES.md)
- **postcss-selector-parser:** add `"postcss-selector-parser": "^6.1.5"` to `package.json` `overrides` (matches the existing overrides pattern). Forces the patched version past `@tailwindcss/typography`'s exact `6.0.10` pin without downgrading typography. Verify with `npm install && npm run build`.
- **Actions bumps:** `actions/checkout@v5`, `actions/setup-node@v5`, `actions/upload-pages-artifact@v4`, `actions/deploy-pages@v5` to silence Node 20 deprecation warnings.
- **git exit 128:** watch-only. No change. (Non-fatal checkout shallow-clone cleanup edge; remedies deferred unless it escalates.)

### 9. Header wordmark CRT degauss sequence (post-review refinement)
**Stakeholder directive:** the brand header should read as a living CRT — "dim and get staticy, then degauss (rotate & wobble, wavy scanlines), calm down, return to normal" — and only "Roanoke" should react.

- **Two-color wordmark:** `BSides` = `hot-white`, `Roanoke` = `neon-cyan`, faint cyan glow (`0 0 2px rgba(34,230,255,.25)`). `BSides` is static; the whole sequence lives on the `Roanoke` span.
- **6s cycle, four phases:**
  1. **Dim + static (50–62%):** the span dims to ~0.4 opacity while an `feTurbulence` static overlay (`::before`, `mix-blend-mode: screen`) jitters in via a stepped opacity burst.
  2. **Degauss push (62–88%):** a decaying `rotate` + `skewX` + `translateX` wobble (−4°→+3°→…→0) like a CRT being demagnetized; wavy scanlines (`::after`, 12° repeating gradient clipped to glyphs) ride the push.
  3. **Calm (88–92%):** wobble and scanlines fade to rest.
  4. **Normal (92–100%):** clean two-color wordmark.
- **Static source:** a hidden `<filter id="crt-static">` (`feTurbulence` fractalNoise → `feColorMatrix` white-speckle) rendered once in `Header.astro`; referenced by the `::before` via `filter: url(#crt-static)`.
- **Scanline wave:** the 12° gradient angle + the parent's oscillating skew make the scanlines read as wavy during the push, not a flat band.
- **Reduced motion:** all four animations disabled; static two-color text.
- **Legacy hero:** pre-2027 event pages render an old-style hero image banner (`event.data.heroImage || gallery_room.png`) with `EventsUi` `hideTitle` so the title isn't duplicated — restoring the pre-brand look the stakeholder wanted preserved.

## Risks / Trade-offs

- **Token rename sweep misses a usage** → a stray old class silently renders old color. Mitigation: the no-hardcoded-hex grep + a visual pass over every page after the sweep; old token names removed from config so any leftover usage fails the build (undefined class).
- **Violet small-text contrast** → accessibility miss. Mitigation: Decision 2's size guard baked into the spec.
- **Canvas engine port bugs** (it was written as a standalone demo, not a component) → hero renders wrong or leaks rAF. Mitigation: IntersectionObserver pause + reduced-motion static fallback; test the port against the demo side-by-side.
- **Mobile hero too tall / eats viewport** → Mitigation: `dvh`-based min-height, lockup scaled down, plate peeks up to signal scrollable content.
- **Schedule sweep regresses a just-deployed component** → Mitigation: color-only changes (no layout/logic edits); visual diff against the live PR #128 render before merge.
- **postcss override breaks typography plugin** → Mitigation: the override targets a patch-compatible range already used elsewhere in the tree; `npm run build` verifies before commit.
- **Actions major bumps change checkout behavior** → Mitigation: bump majors are the documented fix for the deprecation; CI run validates before merge.

## Migration Plan

1. Land CI/build fixes first (postcss override + Actions bumps) as an isolated, low-risk commit so the build is green before the visual work.
2. Rename tokens in `tailwind.config.js` + `global.css`; run the mechanical class sweep; fix semantic mismatches by hand.
3. Vendor new brand assets into `src/assets`/`public`; swap logo/favicon/OG; retire legacy assets.
4. Build `<HeroScene />` + control plate; wire reduced-motion + IntersectionObserver; replace the static hero.
5. Replace glitch keyframes with the neon flicker.
6. Sweep the schedule component to tokens; delete the track-color map.
7. Full visual pass across all pages; run `npm run build` + `npm run preview`; verify CI green.

**Rollback:** each step is independently revertible; the token rename is the only wide-reaching one and is a clean git revert. Brand assets are additive until the legacy ones are removed at the end.

## Open Questions

- Is a 1200×630 OG-optimized banner variant required, or is the 4:1 `banner_1600x400.png` acceptable for social previews?
- Does the big color lockup float in the hero (recommended — the "sign by the highway" moment), or is the scene alone the hero with the event title as the text?
- Exact flicker intensity/jitter values — tune visually once implemented (stakeholder wants to "see it once we dive in").
- Whether the hero scene should also appear on non-home pages (event pages) or remain home-only for v1.
