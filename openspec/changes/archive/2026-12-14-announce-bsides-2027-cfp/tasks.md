# Tasks: announce-bsides-2027-cfp

## 1. Event details (events/2027.md)

- [x] 1.1 Update frontmatter: `date: "2027-06-04"`, `location: "Virginia Western Community College, Roanoke, VA"`
- [x] 1.2 Copy `venue_parking` block verbatim from `src/content/events/2026.md` into `src/content/events/2027.md`
- [x] 1.3 Replace the "coming soon" body placeholder with 2027 announcement copy (RISE partnership, community framing), keeping the RISE meetup paragraph

## 2. CFP entry (cfp/2027.md)

- [x] 2.1 Create `src/content/cfp/2027.md` with `title: "Call for Papers: BSides Roanoke 2027"`, `closeDate: "2027-01-31"`, `link: "https://forms.gle/MuqJbvo5fyqs1hh28"`
- [x] 2.2 Write CFP body modeled on `cfp/2026.md` (topic list, first-timer encouragement), with 2027 references

## 3. Blog announcement post

- [x] 3.1 Create `src/content/blogs/2026-12-14-2027-announce-cfp.md` with frontmatter: `pubDate: "2026-12-14"`, `author: "BSides Roanoke Team"`, `tags: ["bsidesroa2027"]`, `cover: "../../../public/b-sides-roanoke.svg"`, `coverAlt: "BSides Roanoke Conference"`
- [x] 3.2 Write engaging body: announce June 4, 2027 at Virginia Western Community College; CFP open until end of January 2027; direct link to https://forms.gle/MuqJbvo5fyqs1hh28; voice consistent with prior CFP announcements (2022/2025 style)

## 4. Verify

- [x] 4.1 Run `npm run build` — content collections validate with no schema errors
- [x] 4.2 Check homepage: hero shows June 4, 2027 date badge and venue chip linking to `/venue/2027`; "Call for Papers" button present
- [x] 4.3 Check `/venue/2027` and `/cfp/2027` render (no 404s)
- [x] 4.4 Check blog list shows the new post at top; post renders with cover image and metadata
