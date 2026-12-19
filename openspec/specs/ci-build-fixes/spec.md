# ci-build-fixes Specification

## Purpose
TBD - created by archiving change refresh-brand-2027. Update Purpose after archive.
## Requirements
### Requirement: postcss-selector-parser security override
The system SHALL force `postcss-selector-parser` to `^6.1.5` via an npm `overrides` entry in `package.json`, clearing the moderate advisory GHSA-rj75-hqrm-r3gf without downgrading `@tailwindcss/typography`.

#### Scenario: Override present
- **WHEN** `package.json` is inspected
- **THEN** `overrides` contains `"postcss-selector-parser": "^6.1.5"` alongside the existing overrides

#### Scenario: Install and build succeed
- **WHEN** `npm install && npm run build` is run
- **THEN** the install resolves `postcss-selector-parser` to `>=6.1.5` and the build completes successfully

### Requirement: GitHub Actions version bumps
The deploy workflow SHALL use action majors that declare Node 24 support to silence the Node 20 deprecation warnings: `actions/checkout@v5`, `actions/setup-node@v5`, `actions/upload-pages-artifact@v4`, `actions/deploy-pages@v5`.

#### Scenario: Actions bumped
- **WHEN** the deploy workflow file is inspected
- **THEN** the four actions above are pinned to the listed majors

#### Scenario: Deploy still succeeds
- **WHEN** the workflow runs on a push to main
- **THEN** the build and deploy complete with no Node 20 deprecation warnings

### Requirement: git exit 128 left unmodified
The system SHALL NOT change checkout depth or git safe-directory configuration in response to the non-fatal `git exit 128` warning, which is watch-only.

#### Scenario: No speculative git config changes
- **WHEN** the workflow is updated for this change
- **THEN** no `fetch-depth` or `safe.directory` modifications are introduced for the exit-128 warning

