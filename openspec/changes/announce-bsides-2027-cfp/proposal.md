# Proposal: announce-bsides-2027-cfp

## Why

BSides Roanoke 2027 is confirmed for **June 4, 2027** at **Virginia Western Community College**, and the Call for Presentations is now open (closing **January 31, 2027**). The community needs an official announcement, and the site's event/CFP machinery currently shows "coming soon" placeholders — announcing via blog without updating the underlying content collections would leave the site contradicting its own announcement.

## What Changes

- New blog post announcing BSides Roanoke 2027 (date, venue) and the open CFP, following the established announcement style (energetic voice, `bsidesroa2027` tag, direct link to the CFP Google Form).
- Update `src/content/events/2027.md` with the confirmed date (`2027-06-04`), venue location, and venue/parking details carried over from the 2026 event (same venue).
- New `src/content/cfp/2027.md` entry with the CFP close date (`2027-01-31`) and submission link (`https://forms.gle/MuqJbvo5fyqs1hh28`), which activates the site-wide "Call for Papers" buttons and the `/cfp/2027` page.

## Capabilities

### New Capabilities

- `blog-announcement-2027`: A published blog post announcing the 2027 conference date, venue, and open CFP, rendered in the standard blog layout and listed newest-first.
- `event-2027-details`: The 2027 event collection entry carries a full ISO date, venue location, and parking information, enabling the homepage hero section and the `/venue/2027` page.
- `cfp-2027`: The 2027 CFP collection entry exposes the close date and submission link, driving the homepage and header "Call for Papers" CTAs and the `/cfp/2027` page until the deadline passes.

### Modified Capabilities

_None — no existing specs; this change introduces content only and does not alter component/template behavior._

## Impact

- **Content files**: `src/content/blogs/2026-12-14-2027-announce-cfp.md` (new), `src/content/events/2027.md` (updated), `src/content/cfp/2027.md` (new).
- **Rendering (no code changes)**: `src/pages/index.astro` hero + CFP button, `src/components/Header.astro` CFP pill, `src/pages/venue/[slug].astro` and `src/pages/cfp/[slug].astro` pages activate automatically from the new/updated content.
- **Out of scope**: ticket registration (zeffy link), 2027 speakers/talks, hardcoded 2026 zeffy URLs in `Header.astro` (pre-existing quirk to address when tickets launch).
