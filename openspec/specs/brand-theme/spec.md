# brand-theme Specification

## Purpose
TBD - created by archiving change refresh-brand-2027. Update Purpose after archive.
## Requirements
### Requirement: Brand color tokens
The system SHALL define its entire color palette as named Tailwind theme tokens matching the 2027 brand package, with no color literal defined outside the token configuration.

| Token | Hex |
|---|---|
| `void` | `#05050f` |
| `surface` | `#0e1e46` |
| `hot-white` | `#f2f7ff` |
| `neon-cyan` | `#22e6ff` |
| `neon-violet` | `#7a2bff` |
| `neon-magenta` | `#ff2d95` |
| `grid-line` | `#5c17c9` |

#### Scenario: Tokens defined in config
- **WHEN** the Tailwind config is loaded
- **THEN** all seven brand tokens above are present with the exact hex values listed

#### Scenario: No hardcoded hex in components
- **WHEN** any component or page source under `src/` is searched for a literal hex color (excluding the token config and the brand asset files)
- **THEN** no literal hex color is found; all color flows through the named tokens
- **AND** the only accepted exception is the `<HeroScene />` canvas engine's generative scene palette (sky/ridge/grid/star colors sourced verbatim from the brand package), which is brand-only art and not theme-switched UI chrome

### Requirement: Semantic color roles
The system SHALL use each accent color for a consistent semantic role across the site.

- `neon-cyan` = primary interactive (CTAs, links, focus, glow)
- `neon-violet` = secondary chrome and labels (borders, chips, non-urgent accents)
- `neon-magenta` = attention highlighter (CFP OPEN, NEW, urgent callouts only)

#### Scenario: Primary CTA uses cyan
- **WHEN** a primary call-to-action button (Register, View CFP) is rendered
- **THEN** it uses `neon-cyan` as its background/accent

#### Scenario: Attention badge uses magenta
- **WHEN** a "CFP OPEN" or "NEW" attention badge is rendered
- **THEN** it uses `neon-magenta`

#### Scenario: Secondary label uses violet
- **WHEN** a secondary label, border, or track chip is rendered
- **THEN** it uses `neon-violet`

### Requirement: Violet small-text contrast guard
The system SHALL NOT use `neon-violet` for body-size (small) text where it fails WCAG AA contrast against `void`. Small status text SHALL use `hot-white` or a brightened violet (`#9b5cff`).

#### Scenario: Violet reserved for large text and chrome
- **WHEN** violet is applied to text
- **THEN** the text is large-size (heading/chip/large label) or is a border/glow, not small body text

#### Scenario: Small status text is readable
- **WHEN** a small status label is rendered on a void background
- **THEN** it uses hot-white or brightened violet, not the base `neon-violet`

### Requirement: Legacy neutral palette removed
The system SHALL NOT retain the legacy neutral-gray tokens (`bg-dark`, `surface-dark`, `text-light`, `accent-blue`, `accent-green`) in the theme configuration.

#### Scenario: Old tokens absent
- **WHEN** the Tailwind config and global CSS are inspected
- **THEN** none of the five legacy token names are defined, and any leftover usage fails the build as an undefined class

### Requirement: Per-theme font tokens
The system SHALL define its typography as named CSS custom properties scoped per theme, mirroring the existing per-theme color-token pattern. The brand theme (`:root`/`.theme-brand`) SHALL define `--font-body` as Inter and `--font-display` as Montserrat (each with a system fallback chain). The legacy theme (`.theme-legacy`) SHALL NOT reference either web-font family.

#### Scenario: Brand font tokens defined
- **WHEN** the global stylesheet is loaded on a `theme-brand` page
- **THEN** `--font-body` resolves to a family list led by `Inter`
- **AND** `--font-display` resolves to a family list led by `Montserrat`

#### Scenario: Legacy references no web font
- **WHEN** the global stylesheet is loaded on a `theme-legacy` page
- **THEN** neither `Inter` nor `Montserrat` is referenced by the resolved `--font-body`/`--font-display` values

### Requirement: Brand heading typeface and weights
Under `.theme-brand`, the system SHALL render document titles (`h1`) in Montserrat at weight 700, section headers (`h2`) in Montserrat at weight 600, and sub-section headers (`h3`) in Montserrat at weight 600. These rules SHALL win over any Tailwind weight utility (`font-bold`, `font-extrabold`, `font-semibold`) already present on those elements, without using `!important`.

#### Scenario: Document title
- **WHEN** an `h1` is rendered on a `theme-brand` page
- **THEN** its computed `font-family` leads with Montserrat
- **AND** its computed `font-weight` is 700

#### Scenario: Section header
- **WHEN** an `h2` is rendered on a `theme-brand` page
- **THEN** its computed `font-family` leads with Montserrat
- **AND** its computed `font-weight` is 600

#### Scenario: Sub-section header
- **WHEN** an `h3` is rendered on a `theme-brand` page
- **THEN** its computed `font-family` leads with Montserrat
- **AND** its computed `font-weight` is 600

#### Scenario: Tailwind weight utility does not override
- **WHEN** a brand-theme heading also carries a Tailwind weight utility class
- **THEN** the theme rule's weight still wins (no `!important` used)

### Requirement: Brand body and inline-callout typeface
Under `.theme-brand`, the system SHALL render body text in Inter at weight 400 and inline callouts (`<strong>`, `<b>`) in Inter at weight 700.

#### Scenario: Body text
- **WHEN** ordinary paragraph text is rendered on a `theme-brand` page
- **THEN** its computed `font-family` leads with Inter
- **AND** its computed `font-weight` is 400

#### Scenario: Inline callout
- **WHEN** a `<strong>` or `<b>` element is rendered within brand-theme body text
- **THEN** its computed `font-family` leads with Inter
- **AND** its computed `font-weight` is 700

### Requirement: Brand wordmark typeface
Under `.theme-brand`, the system SHALL render the HTML brand wordmark (`.brand-wordmark`) in Montserrat at weight 700.

#### Scenario: Wordmark uses Montserrat
- **WHEN** the site header renders the brand wordmark on a `theme-brand` page
- **THEN** its computed `font-family` leads with Montserrat
- **AND** its computed `font-weight` is 700

### Requirement: Legacy typography freeze
The system SHALL render all pre-2027 (legacy) pages with the existing system-sans stack, visually unchanged from before this work, and SHALL NOT download the Inter or Montserrat font binaries on legacy pages.

#### Scenario: Legacy renders system sans
- **WHEN** a `theme-legacy` page renders headings and body text
- **THEN** the computed `font-family` is the system-sans stack (not Inter or Montserrat)

#### Scenario: No font download on legacy
- **WHEN** a `theme-legacy` page is loaded
- **THEN** no request is made for the Inter or Montserrat font files

### Requirement: Type sizes unchanged
The system SHALL NOT change any font-size as part of this work; only font family and weight are introduced. The brand guide's "11pt" reference is its Google-Docs context and is not applied as a CSS size.

#### Scenario: Sizes preserved
- **WHEN** brand-theme typography is applied
- **THEN** every element's computed `font-size` matches its pre-change value

### Requirement: Self-hosted font delivery
The system SHALL deliver the Inter and Montserrat web fonts as same-origin bundled assets (Fontsource variable packages), with no third-party font request at view time.

#### Scenario: Same-origin fonts
- **WHEN** a `theme-brand` page loads its fonts
- **THEN** the font files are served from the site's own origin
- **AND** no request is made to an external font CDN

