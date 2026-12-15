# Design: announce-bsides-2027-cfp

## Context

The site is content-driven: Astro content collections (`events`, `cfp`, `blogs`) drive UI rendering with no per-year code changes. Components gate their CTAs on collection contents:

- `src/pages/index.astro:19` — homepage hero renders only when the latest event's `date` matches `YYYY-MM-DD` (a bare year like `"2027"` suppresses it).
- `src/pages/index.astro:27-39` — homepage "Call for Papers" button requires a `cfp` entry whose slug matches the latest event and whose `closeDate + 1 day` is in the future.
- `src/components/Header.astro:43-44` — header CFP pill button shows when `hasCfp` and registration is not open.
- `src/pages/venue/[slug].astro:11` — `/venue/<year>` pages are generated only for events with non-empty `venue_parking`.
- `src/components/BlogList.astro:7` — blog list sorts by `pubDate` descending.

2026 and 2027 share the same venue (Virginia Western Community College), so venue/parking content can be carried over verbatim.

## Goals / Non-Goals

**Goals:**
- Announce BSides Roanoke 2027 (June 4, 2027, VWCC) and the open CFP (closes January 31, 2027) in an engaging blog post consistent with prior announcements.
- Make the site's own CTAs truthful: hero section, venue page, and CFP buttons all activate for 2027.

**Non-Goals:**
- Ticket registration (zeffy link, `register` field stays empty).
- 2027 speakers, talks, or schedule content.
- Fixing pre-existing quirks: the hardcoded 2026 zeffy URLs in `Header.astro` and the `hasRegistration` gate on the inline header CFP link (Header.astro:37). Neither is triggered by this change (2027 has no `register` value; the pill button at Header.astro:43 covers CFP visibility).

## Decisions

1. **Blog post links the Google Form directly** (`https://forms.gle/MuqJbvo5fyqs1hh28`), matching every prior CFP announcement post (2022, 2025). Alternative — linking `/cfp/2027` — rejected: prior style is direct-to-form, and the post should work even for readers who never touch the site nav.
2. **Copy `venue_parking` verbatim from `events/2026.md`** into `events/2027.md`. The text is year-agnostic (parking guidance, campus map links, bus route). Alternative — rewriting — rejected: no year-specific references exist to update, and the venue is identical.
3. **`date: "2027-06-04"`** (full ISO date, not bare year). This flips `isFullDate` true and activates the homepage hero with the date badge. June 4, 2027 is a Friday, consistent with prior years.
4. **`closeDate: "2027-01-31"`** in `cfp/2027.md`. The homepage logic (`index.astro:31-34`) adds one day before comparing, so the CFP button remains visible through the end of January 31 — matching "accepting submissions until end of January."
5. **Blog frontmatter follows the established convention**: `author: "BSides Roanoke Team"`, `tags: ["bsidesroa2027"]`, `cover: "../../../public/b-sides-roanoke.svg"`, `pubDate: "2026-12-14"`. Filename `2026-12-14-2027-announce-cfp.md` follows the recent `YYYY-MM-DD-slug` pattern.
6. **Rewrite `events/2027.md` body** to drop the "coming soon" placeholder and mirror the 2026 announcement copy (RISE partnership, community framing), keeping the RISE meetup paragraph.

## Risks / Trade-offs

- [Stale 2026 details copied into 2027 venue text] → Reviewed: the 2026 `venue_parking` block contains no year-specific references; safe to copy as-is.
- [Header inline CFP nav link (Header.astro:37) won't show because it requires `hasRegistration`] → Accepted; the prominent pill button (Header.astro:43-44) renders instead. Fixing the gate is a separate concern.
- [CFP window is short (~7 weeks)] → Content decision owned by the team, not a code risk; deadline is stated clearly in post and CFP page.
- [Blog post and CFP page could drift if the form link changes] → Single source of truth is the form URL; both places get the same value in this change.
