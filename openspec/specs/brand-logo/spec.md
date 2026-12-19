# brand-logo Specification

## Purpose
TBD - created by archiving change refresh-brand-2027. Update Purpose after archive.
## Requirements
### Requirement: Header uses the mono-white lockup
The site header SHALL display the 2027 no-grid mono-white lockup (`logo_nogrid_mono_white.svg`) and SHALL NOT display the redundant "BSides Roanoke" text beside it.

#### Scenario: Header logo rendered
- **WHEN** any page with the header is rendered
- **THEN** the mono-white no-grid lockup is shown at header height, and no separate "BSides"/"Roanoke" text spans appear beside it

#### Scenario: Mono guidance honored
- **WHEN** the header (a dark surface) renders the logo
- **THEN** the mono-white variant is used (white single-ink, no glow), per brand mono guidance

### Requirement: Hero uses the color lockup
The homepage hero SHALL display the full-color no-grid lockup (`logo_nogrid_color.svg`) floating over the hero scene.

#### Scenario: Color lockup in hero
- **WHEN** the homepage hero renders
- **THEN** the full-color no-grid lockup is shown over the scene (not the mono variant)

### Requirement: Gradient-star favicon
The site SHALL use the 2027 gradient-star favicon (SVG master plus the 16/32/48/96/144 PNG set).

#### Scenario: Favicon links updated
- **WHEN** the document head is rendered
- **THEN** `rel="icon"` points to the new `favicon.svg` and the PNG sizes are available

### Requirement: Brand banner as social preview
The site SHALL use the brand banner as the Open Graph preview image and the new lockup as `og:logo`.

#### Scenario: OG image set
- **WHEN** a page's Open Graph metadata is rendered
- **THEN** `og:image` points to the brand banner and `og:logo` points to the new lockup

### Requirement: Legacy logo assets retired
The system SHALL remove the legacy `b-sides-roanoke.svg` and `bsides_logo_square.png` from the repo, and SHALL repoint any blog-post `cover:` frontmatter that referenced them to a new brand asset.

#### Scenario: Legacy assets gone
- **WHEN** the repo is searched for `b-sides-roanoke.svg` and `bsides_logo_square.png`
- **THEN** neither file exists in `public/` or `src/assets/`

#### Scenario: Blog covers repointed
- **WHEN** a blog post's `cover:` frontmatter is rendered
- **THEN** it references a 2027 brand asset, not the legacy logo

