## 1. Rooms data layer

- [x] 1.1 Add a `rooms` collection to `src/content.config.ts` with `name` (string), `briefLocation` (string, optional), and `mapLink` (string, optional)
- [x] 1.2 Create `src/content/rooms/auditorium.md`, `defsec.md`, and `cafe.md` for the 2026 rooms with placeholder `briefLocation` text (content team to replace with real building/floor text)
- [x] 1.3 Add a room-name normalization helper (lowercase, trim, NFD + strip diacritics, non-alphanumerics → `-`) so `Café` → `cafe`, `DefSec` → `defsec`

## 2. Data plumbing (Schedule.astro)

- [x] 2.1 Load the `rooms` collection and build a map keyed by normalized room slug
- [x] 2.2 Extend the existing speaker map to carry `photo`, `title`, `company`, and `pronouns` alongside `name`/`slug`
- [x] 2.3 Pass the room map and enriched speaker objects into the schedule component as props
- [x] 2.4 Remove the dead `talk.data.timeSlotEnd` reference (field is not in the schema and unused)

## 3. Grid rendering

- [x] 3.1 Derive the ordered set of unique time-slot rows and the ordered set of room columns from the talks
- [x] 3.2 Render a CSS Grid with room columns and time-slot rows; place each talk in its (time, room) cell
- [x] 3.3 Render empty cells for rooms with no talk in a given time slot, keeping columns aligned (keynote/lunch/closing cases)
- [x] 3.4 Render a visible, clickable room header for each room column

## 4. Talk drawer + cards

- [x] 4.1 Replace the centered lightbox with a slide-in drawer (right side on desktop, full-width on mobile)
- [x] 4.2 Render the talk title, time range, and abstract in the drawer
- [x] 4.3 Render a speaker card per speaker: photo (with graceful fallback), name, pronouns, title, company, and a link to the speaker profile
- [x] 4.4 Render a room card: room name + brief location (omit gracefully if absent) + a link to the event's `/venue/<event>` page
- [x] 4.5 Add a close control and `Esc`-to-close, with focus trap and focus return to the originating cell

## 5. URL sync + history

- [x] 5.1 On drawer open, `history.pushState` with `#talk=<slug>`
- [x] 5.2 On close via the close control, call `history.back()` to keep the stack consistent
- [x] 5.3 Add a `popstate` listener that closes the drawer when the hash is removed
- [x] 5.4 On initial load, open the drawer if `#talk=<slug>` is present (and close in place rather than going back further)

## 6. Mobile

- [x] 6.1 Wrap the grid in a horizontally-scrollable container with the time column sticky on the left so the page itself does not scroll horizontally at 375px
- [x] 6.2 Make the drawer full-width at phone-width viewports
- [x] 6.3 Verify tap targets and text legibility at 375px

## 7. Room header → venue

- [x] 7.1 Wire each room column header to navigate to the event's venue/parking page (`/venue/<eventSlug>`)

## 8. Local testing against 2026

- [x] 8.1 Run the dev server and view the 2026 event schedule
- [x] 8.2 Verify concurrent Auditorium/DefSec sessions line up in the same row and single-room slots (keynote, lunch, closing) render with empty cells
- [x] 8.3 Verify clicking a talk opens the drawer with correct speaker card, room card, and abstract
- [x] 8.4 Verify clicking a room header goes to the venue page
- [x] 8.5 Verify the drawer URL is shareable and the back button closes the drawer (desktop + mobile emulation)

## 9. Cleanup

- [x] 9.1 Decide on the existing room/track/search filters (retain, relocate, or drop) and remove dead code accordingly
- [x] 9.2 Run lint and typecheck; fix any issues introduced
