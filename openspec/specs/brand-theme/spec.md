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

