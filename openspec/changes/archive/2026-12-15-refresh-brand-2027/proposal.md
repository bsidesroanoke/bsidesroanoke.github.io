## Why

The 2027 brand identity (neon-noir: a midnight highway at the edge of the Blue Ridge, a neon Mill Mountain star over the BSides lockup, a synthwave grid racing to the horizon) now exists as a regenerable asset package (`bsides_2027_logos`). The website still wears the old neutral-gray theme (`#121212`/`#00bcd4`/`#00c853`) and the legacy square logo, so the site and the brand have drifted apart. This change brings the site onto the 2027 brand and, while we're touching the build, folds in the CI/build fixes handed off in the Dec 15 investigation so the next PRs stop tripping on them.

## What Changes

- **Color system**: replace the neutral-gray palette with the brand palette (void `#05050f`, cyan `#22e6ff`, magenta `#ff2d95`, violet `#7a2bff`, hot white `#f2f7ff`, ridge/grid blues). Rename Tailwind tokens to brand names; sweep all components to use them. Enforce "no hardcoded hex outside the token config."
- **Logo swap**: replace the legacy `b-sides-roanoke.svg` with the 2027 lockup. Header uses the mono-white no-grid mark (per brand guidance: white mono on dark, no glow). The redundant "BSides Roanoke" text beside the header logo is removed (the lockup already says it).
- **Favicon + OG image**: swap to the new gradient-star favicons; use the brand banner as the social preview image.
- **Animated hero**: replace the static hero image with a live canvas scene (sky + twinkling starfield + wireframe terrain driving toward the viewer), ported from the brand's self-contained engine. The color lockup floats over the scene with a beat-synced bounce; a control plate (date/venue/CTAs) sits on an opaque void plate below. Honors `prefers-reduced-motion` with a static banner fallback.
- **Glitch → neon flicker**: replace the broken-CRT `glitch-text` animation with a neon-tube flicker that rides the same 91 BPM beat as the hero scene.
- **Schedule color sweep**: the new schedule grid (just merged) built its own raw-Tailwind color world (`slate-*`, `blue-*`, six track hues). Sweep it onto brand tokens. **Track chips collapse to a single violet style** — the six-color `TRACK_COLORS` map is deleted.
- **CI/build fixes** (from CI-NOTES.md): add `postcss-selector-parser: ^6.1.5` npm override to clear the Dependabot failure; bump GitHub Actions majors to silence the Node 20 deprecation warnings. The `git exit 128` warning is watch-only (non-fatal, no action).

## Capabilities

### New Capabilities
- `brand-theme`: the color token system — palette values, token names, the no-hardcoded-hex rule, and the semantic mapping (cyan=primary, violet=secondary/labels, magenta=attention highlighter).
- `brand-logo`: logo and favicon asset selection and placement rules (mono-white header mark, color lockup in hero, gradient-star favicons, banner OG image).
- `hero-scene`: the animated canvas hero — composition, the lockup+control-plate contract, the front fade, reduced-motion fallback, and off-screen pause.
- `ci-build-fixes`: the build/CI hygiene items (postcss override, Actions version bumps) required to keep CI green.

### Modified Capabilities
<!-- No existing specs in openspec/specs/; prior capabilities live only in archived changes. No spec-level requirement changes to existing specs. -->

## Impact

- **Config**: `tailwind.config.js`, `src/styles/global.css` (token rename + palette), `package.json` (overrides), `.github/workflows/astro-deploy.yml` (Actions bumps).
- **Components**: `Header.astro`, `Footer.astro`, `BlogPost.astro`, `BlogPostUi.astro`, `EventsUi.astro`, `FeaturedSpeakers.astro`, `FeaturedTalks.astro`, `Schedule.astro`, `ImprovedSchedule/ImprovedSchedule.tsx` (color sweep + track-chip simplification).
- **Pages**: `index.astro` (hero), `Layout.astro` (favicon/OG), plus any page using `accent-*` tokens.
- **Assets**: new logo SVGs, favicon set, banner PNG copied from the brand package; legacy `b-sides-roanoke.svg` / `bsides_logo_square.png` retired.
- **Dependencies**: `postcss-selector-parser` forced to `^6.1.5` via npm overrides (compatible with the existing tailwind/postcss-nested 6.1.x tree).
- **Build/CI**: GitHub Actions workflow action-major bumps; no deploy-behavior change.
