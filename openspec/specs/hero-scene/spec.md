# hero-scene Specification

## Purpose
TBD - created by archiving change refresh-brand-2027. Update Purpose after archive.
## Requirements
### Requirement: Animated canvas hero scene
The homepage hero SHALL render a live canvas scene (night sky, twinkling starfield, wireframe terrain driving toward the viewer) ported from the brand's self-contained engine, contained within the hero section (not fixed behind the full page).

#### Scenario: Scene renders on homepage
- **WHEN** the homepage loads with motion enabled
- **THEN** the hero displays the animated canvas scene with the color lockup floating over it

#### Scenario: Scene is hero-contained
- **WHEN** the user scrolls down the homepage
- **THEN** the canvas scrolls with the hero and does not remain fixed behind the rest of the page content

### Requirement: Lockup and control plate contract
The hero SHALL place exactly one object directly on the live scene — the color lockup. All other hero content (date, venue, CTA buttons) SHALL sit on an opaque control plate.

#### Scenario: Only the lockup floats on the scene
- **WHEN** the hero renders
- **THEN** no text-sized element other than the lockup is positioned directly over the moving canvas

#### Scenario: Control plate is opaque
- **WHEN** the date/venue/CTA controls render
- **THEN** they sit on an opaque void plate (≈90% void with a cyan edge), not translucent over the moving grid

### Requirement: Front fade
The hero canvas SHALL fade its near (bottom) edge into the page background via a gradient mask so the grid dissolves rather than hard-cutting at the hero boundary.

#### Scenario: Bottom edge fades
- **WHEN** the hero scene renders
- **THEN** the bottom of the canvas is masked with a gradient to transparent, blending the near grid lines into the page background

### Requirement: Reduced-motion static fallback
When the user prefers reduced motion, the system SHALL NOT run the animation loop and SHALL display a static image (the brand banner or a single rendered frame) in the hero.

#### Scenario: Reduced motion honored
- **WHEN** `prefers-reduced-motion: reduce` is set
- **THEN** no `requestAnimationFrame` loop runs and a static brand image is shown in the hero

### Requirement: Off-screen animation pause
The system SHALL pause the hero animation loop when the hero scrolls out of the viewport, resuming when it re-enters.

#### Scenario: Loop pauses off-screen
- **WHEN** the hero is scrolled out of view
- **THEN** the animation loop stops consuming frames until the hero re-enters the viewport

### Requirement: Mobile hero scaling
The hero SHALL scale for phone viewports using `dvh`-based sizing, with the lockup scaled down and the control plate buttons stacked full-width.

#### Scenario: Phone viewport
- **WHEN** the homepage renders at phone width
- **THEN** the hero height uses `dvh`, the lockup is scaled to roughly 70% width, and the plate buttons stack full-width

### Requirement: Neon flicker replaces glitch
The system SHALL replace the broken-CRT `glitch-text` animation with a neon-tube flicker (idle dual-tube glow with a periodic short stutter) whose cadence rides the hero scene's beat clock.

#### Scenario: Flicker on brand headline
- **WHEN** the hero brand headline renders with motion enabled
- **THEN** it shows a steady cyan/violet neon glow with a brief periodic magenta-tube stutter, not the old RGB-offset glitch

#### Scenario: Old glitch animation removed
- **WHEN** the global styles are inspected
- **THEN** the old `glitch` keyframes (RGB text-shadow offsets) are no longer present

