## Context

The current schedule (`src/components/ImprovedSchedule/ImprovedSchedule.tsx`) renders talks as a flat, vertically-stacked list of cards with room/track dropdown filters and a centered lightbox modal. With parallel rooms this is hard to read: you can't see what's happening in each room at the same time.

Relevant current state:
- Talks (`src/content/talks/*.md`) carry `room` as a free-text string, plus `startTime`/`endTime` (ISO with offset for 2026), `track`, and `speakers` (slugs).
- Venue/parking info lives per-event on the `events` collection (`venue_parking`), rendered at `/venue/<event>`.
- There is **no** `rooms` collection; room location data does not exist anywhere.
- `Schedule.astro` already builds a speaker map and passes talks into the React island via `client:load`.
- 2026 data: single day (2026-06-05), two parallel rooms (Auditorium, DefSec) plus Café for lunch, uniform ~45-min slots. Opening/keynote/closing are Auditorium-only; lunch is Café-only.

Constraints: must work on mobile; must not require editing existing talk files; visual floor-plan artwork is unavailable.

## Goals / Non-Goals

**Goals:**
- Render a time×room grid (rooms as columns, time as rows) that makes concurrent sessions obvious.
- Click a talk → drawer with abstract + speaker card + room card.
- Click a room header → event venue/parking page.
- Provide room brief-location via a new `rooms` collection, joined by normalized room name, with talk files unchanged.
- Drawer is URL-synced (`#talk=<slug>`) and back-button-safe; full-width on mobile.
- Validate locally against the 2026 schedule.

**Non-Goals:**
- Visual floor-plan map / room hotspots (v2; this change only guarantees stable room ids).
- Speaker/time conflict hints (scheduling is a human process).
- Changes to talk/speaker content authoring.
- Multi-day grid behavior (2026 is single-day; design notes the generalization but does not require it).

## Decisions

### 1. Grid = CSS Grid with time-slot rows and room columns
Build rows from the sorted set of unique start times; columns from the sorted set of rooms. Each cell holds the talk for that (time, room) or renders empty. Single-room slots (keynote, lunch) leave other columns empty without collapsing — empty cells are still laid out, preserving column alignment.

- **Why slot-rows over minute-absolute positioning:** 2026 slots are uniform, so a discrete row per slot is simple and readable. Minute-absolute positioning (mapping each minute to a pixel offset, talks spanning rows) is more general but far more complex; deferred until unequal durations actually appear. If needed later, talks can switch to `grid-row: <startSlot> / span <n>` keyed by duration.
- **Alternative considered:** flexbox columns of per-room lists — rejected because rows wouldn't align across rooms for concurrent sessions.

### 2. Drawer over lightbox
Replace the centered lightbox with a slide-in drawer (right side on desktop, full-width on mobile).

- **Why:** the grid is a *planning* surface; a centered lightbox hides the grid and breaks the "compare this slot to the next" task. A drawer keeps the grid visible on desktop and is functionally equivalent to a full-screen detail on mobile, so it is never worse.
- **Alternatives considered:** lightbox (the prior approach, which had problems), bottom sheet (native feel but extra gesture code — possible later), native `<popover>` (no URL state), dedicated talk page (loses grid context on mobile).

### 3. Drawer URL sync + history handling
On open: `history.pushState` with `#talk=<slug>`. On close via the close control: call `history.back()` so the close and the open stay consistent in the stack. A `popstate` listener closes the drawer when the hash is removed. On initial load, if `#talk=<slug>` is present, open that talk's drawer.

- **Why:** makes talks shareable and ensures the Android/hardware back button closes the drawer instead of leaving the page — the failure mode that hurt the prior lightbox.
- **Trade-off:** must guard against double-push and against `history.back()` when the drawer was opened via initial-load hash (in that case close in place rather than going back further).

### 4. `rooms` content collection + normalize-at-render
Add a `rooms` collection (`src/content/rooms/*.md`) with `name`, `briefLocation`, optional `mapLink`. At render, normalize the talk's `room` string to a room slug (lowercase, trim, strip diacritics via NFD, non-alphanumerics → `-`) and look it up. Talks keep `room: "DefSec"` unchanged.

- **Why a collection:** idiomatic for this repo (everything else is a collection), editable by content authors, and the natural future home for map hotspot ids.
- **Alternatives considered:** event-frontmatter map (re-typed per year), component constant (not author-editable).
- **Normalization note:** `Café` must normalize to `cafe` (strip the accent) so the join is robust to diacritics/casing.

### 5. Enrich the speaker map in `Schedule.astro`
Extend the existing speaker map to carry `photo`, `title`, `company`, `pronouns` (and keep `name`/`slug`) so the drawer's speaker card can render without extra client-side lookups. Pass richer speaker objects into the component.

### 6. Mobile strategy: single-room view with a room dropdown
At phone width the multi-room grid is collapsed. Instead the user picks one room from a dropdown and sees that room's talks as a vertical, time-ordered list. The full time×room grid is shown only at desktop widths. Both layouts are rendered and toggled with CSS breakpoints (`hidden md:block` / `md:hidden`), so there is no JS media-query hydration mismatch; the room selector is React state that defaults to the first room and re-points itself if the current selection is filtered out.

- **Why over horizontal scroll:** a horizontally-scrolling multi-room grid was tried first and read poorly on a phone — columns were cramped and the time axis scrolled out of context. Viewing one room at a time keeps each talk full-width and legible.
- **Alternative considered:** sticky-time-column + horizontal-scroll grid (the first attempt, rejected on mobile legibility); room tabs (a dropdown was preferred for compactness with 3+ rooms).

### 7. Keep the React island for the drawer
The grid layout is mostly static, but the drawer (open/close, focus trap, history sync) needs interactivity. Keeping grid + drawer in the existing React component avoids a second coordination surface. A pure-Astro `<dialog>` grid remains a possible future optimization but is not required here.

## Risks / Trade-offs

- **Room-name normalization collisions** (e.g. `Café` vs `Cafe`, `Main Hall` vs `Main-Hall`) → normalize with NFD + diacritic stripping; the `rooms` collection is the single source of truth; log a build-time warning for any talk `room` string that doesn't resolve to a room entry so gaps surface early.
- **Unequal talk durations break the uniform-row assumption** → acceptable for 2026 (uniform); design documents the `grid-row span` generalization for when durations vary.
- **History/back-button edge cases** (double push, back when opened via initial hash) → guard the popstate handler and branch close behavior on how the drawer was opened.
- **Missing speaker photos** → render a graceful fallback (initials/placeholder) so the speaker card never shows a broken image.
- **Accessibility** → drawer needs focus trap, `Esc` to close, `aria-modal`/`role="dialog"`, and focus return to the originating cell.
- **Existing filters (room/track/search)** → the grid makes the room filter largely redundant; keeping search/track is optional and should not block the grid. Decide during implementation whether to retain, relocate, or drop them.

## Migration Plan

- Additive: new `rooms` collection + content files; `Schedule.astro` and `ImprovedSchedule.tsx` updated in place. No talk/speaker content migration.
- Rollback: revert the component and schema changes; the `rooms` collection is unused by other pages and can remain harmlessly.

## Open Questions

- Exact `briefLocation` strings for the 2026 rooms (content team to supply real building/floor text).
- Whether to retain the existing room/track/search filters alongside the grid, or drop them.
- Whether to graduate the mobile drawer to a swipeable bottom sheet in a later pass.
