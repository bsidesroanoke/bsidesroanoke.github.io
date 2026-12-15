# schedule-grid Specification

## Purpose
TBD - created by archiving change redesign-schedule-grid. Update Purpose after archive.
## Requirements
### Requirement: Schedule renders as a time-by-room grid

The schedule SHALL render talks as a grid where each column represents a room and each row represents a time slot, so that sessions running concurrently in different rooms are visible side-by-side.

#### Scenario: Concurrent sessions shown side-by-side
- **WHEN** two talks share the same start time in different rooms (e.g. Auditorium and DefSec at 10:25)
- **THEN** both talks appear in the same row, each under its own room column

#### Scenario: Time increases down the grid
- **WHEN** the grid renders for a single day
- **THEN** rows are ordered from earliest start time at the top to latest at the bottom

#### Scenario: Room columns are labeled
- **WHEN** the grid renders
- **THEN** each room column has a visible header showing the room name

### Requirement: Single-room time slots render without breaking the grid

When a time slot occupies only one room (e.g. opening comments, keynote, lunch, closing), the grid SHALL render that talk in its room's column and leave the other room cells empty without collapsing or misaligning the grid.

#### Scenario: Keynote occupies one room only
- **WHEN** a 9:30 keynote is scheduled only in the Auditorium
- **THEN** the keynote appears in the Auditorium column and the other room column for that row is empty
- **AND** the columns remain aligned with the rest of the grid

### Requirement: Clicking a talk opens a detail drawer

When a user clicks a talk in the grid, the system SHALL open a slide-in drawer containing the talk's abstract, a speaker card, and a room card. The drawer SHALL NOT cover the entire schedule on desktop.

#### Scenario: Talk click opens drawer
- **WHEN** a user clicks a talk cell in the grid
- **THEN** a drawer opens showing the talk title, abstract, speaker card, and room card

#### Scenario: Drawer does not hide the grid on desktop
- **WHEN** the drawer is open on a desktop-width viewport
- **THEN** the schedule grid remains visible behind the drawer

#### Scenario: Drawer can be closed
- **WHEN** the user activates the drawer's close control
- **THEN** the drawer closes and the schedule returns to normal interaction

### Requirement: Speaker card shows enriched speaker information

The drawer's speaker card SHALL display, for each speaker of the talk, the speaker's photo, name, pronouns, title, and company, plus a link to the speaker's full profile.

#### Scenario: Speaker card content
- **WHEN** a talk with a speaker is opened in the drawer
- **THEN** the speaker card shows the speaker's photo, name, pronouns, title, and company
- **AND** a link to the speaker's full profile page is present

#### Scenario: Multiple speakers
- **WHEN** a talk has more than one speaker
- **THEN** the drawer shows a speaker card for each speaker

### Requirement: Room card shows room name and brief location

The drawer's room card SHALL display the talk's room name and a brief location for that room, plus a link to the event's venue and parking page.

#### Scenario: Room card content
- **WHEN** a talk is opened in the drawer
- **THEN** the room card shows the room name and its brief location
- **AND** a link to the event's venue/parking page is present

#### Scenario: Room with no brief location on file
- **WHEN** a talk's room has no brief location defined
- **THEN** the room card still shows the room name and the venue link, omitting the location line gracefully

### Requirement: Clicking a room points to venue details

When a user clicks a room column header, the system SHALL direct the user to the venue details for that event so they can learn where the room is and how to get there.

#### Scenario: Room header click navigates to venue
- **WHEN** a user clicks a room column header
- **THEN** the user is taken to the event's venue/parking page

### Requirement: Drawer is URL-synced and back-button-safe

Opening a talk in the drawer SHALL update the browser URL with a talk identifier so the open state is shareable, and the browser back button SHALL close the drawer rather than navigate away from the schedule page.

#### Scenario: Opening a talk updates the URL
- **WHEN** a user opens a talk in the drawer
- **THEN** the URL includes a talk identifier (e.g. `#talk=<slug>`)

#### Scenario: Shared link opens the drawer
- **WHEN** a user loads the schedule page with a talk identifier in the URL
- **THEN** the corresponding talk's drawer opens automatically

#### Scenario: Back button closes the drawer
- **WHEN** the drawer is open and the user presses the browser back button
- **THEN** the drawer closes and the user remains on the schedule page

### Requirement: Mobile shows one room at a time via a room selector

At phone-width viewports the schedule SHALL collapse the multi-room grid and present a single room at a time, chosen via a room dropdown, as a vertical list of that room's talks ordered by time. The full time-by-room grid SHALL be shown at desktop widths.

#### Scenario: Room dropdown on mobile
- **WHEN** the schedule is viewed at a phone-width viewport (e.g. 375px)
- **THEN** a room dropdown is shown listing the event's rooms
- **AND** only the selected room's talks are displayed as a vertical list

#### Scenario: Switching rooms on mobile
- **WHEN** the user selects a different room in the dropdown
- **THEN** the list updates to show that room's talks

#### Scenario: Desktop shows the full grid
- **WHEN** the schedule is viewed at a desktop-width viewport
- **THEN** the full time-by-room grid is shown

#### Scenario: Drawer is full-width on mobile
- **WHEN** a talk drawer is opened at a phone-width viewport
- **THEN** the drawer occupies the full viewport width

### Requirement: Room metadata comes from a rooms collection

The system SHALL provide room metadata (name, brief location, optional map link) via a `rooms` content collection, and SHALL associate talks with rooms by normalizing the talk's existing `room` string. Talk content files SHALL NOT require modification to support this.

#### Scenario: Room looked up by normalized name
- **WHEN** a talk declares `room: "DefSec"`
- **THEN** the schedule resolves the room's brief location from the `defsec` entry in the rooms collection

#### Scenario: Talks unchanged
- **WHEN** the rooms collection is introduced
- **THEN** existing talk files keep their `room: "..."` string with no added fields

#### Scenario: Stable room ids for future map
- **WHEN** a room is defined in the rooms collection
- **THEN** it has a stable identifier that a future visual map can reference

