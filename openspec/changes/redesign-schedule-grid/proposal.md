## Why

Last year's schedule rendered as a flat list of talk cards with dropdown filters, which made it hard to follow when multiple rooms run talks at the same time. Attendees couldn't see at a glance what was happening in each room or how the day lined up. We want a calendar-style grid — rooms as columns, time as rows — that makes parallel sessions obvious and gives attendees quick access to speaker and room/venue information from the schedule itself.

## What Changes

- Replace the flat schedule list with a **time × room grid** (rooms as columns, time slots as rows), so parallel sessions in different rooms are visible side-by-side.
- Clicking a **talk** opens a **drawer** (slide-in panel) showing the talk abstract, a **speaker card** (photo, name, pronouns, title/company, link to full profile), and a **room card** (room name + brief location + link to venue/parking).
- Clicking a **room** (column header) points the attendee to **venue details** for that event (where the room is and how to get there).
- Add a small **`rooms` content collection** (`name`, `briefLocation`, optional `mapLink`) that the schedule joins to talks by normalized room name. **Talk files are not modified** — they keep their existing `room: "..."` string.
- The drawer is **URL-synced** (`#talk=<slug>`) so talks are shareable, and **back-button-safe** on mobile (back closes the drawer rather than leaving the page).
- **Mobile view** is a first-class requirement: the grid must remain usable at phone widths.
- Out of scope for this change: a visual floor-plan map (deferred to v2; stable room ids keep the door open) and speaker/time conflict hints (scheduling is handled by humans).

## Capabilities

### New Capabilities
- `schedule-grid`: The conference schedule presentation — the time×room grid layout, the talk drawer (speaker card + room card + abstract), room-to-venue linking, the `rooms` data collection that backs room metadata, URL sync, and the mobile experience.

### Modified Capabilities
<!-- None. No existing spec covers the schedule; this is a new capability. -->

## Impact

- **Components**: `src/components/ImprovedSchedule/ImprovedSchedule.tsx` (grid + drawer replaces flat list), `src/components/Schedule.astro` (passes room metadata through; drops dead `timeSlotEnd` reference).
- **Content schema**: `src/content.config.ts` gains a `rooms` collection.
- **Content**: new `src/content/rooms/*.md` files for the 2026 rooms (Auditorium, DefSec, Café).
- **Routing/links**: room cards link to the existing `/venue/<event>` page; drawer deep-links via `#talk=<slug>`.
- **Styling**: Tailwind grid + drawer layout with mobile breakpoints.
- **Testing**: validated locally against the existing 2026 schedule data (single day, Auditorium + DefSec parallel tracks + Café lunch).
