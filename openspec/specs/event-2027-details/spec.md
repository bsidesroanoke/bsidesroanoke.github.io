# event-2027-details

## Purpose

Ensure the 2027 event entry carries a full date and venue, generates the venue/parking page, and contains no stale placeholder copy.

## Requirements

### Requirement: 2027 event entry carries full date and venue
The `events` collection entry for 2027 SHALL have `date` set to `2027-06-04` and `location` set to `Virginia Western Community College, Roanoke, VA`.

#### Scenario: Homepage hero activates for 2027
- **WHEN** the homepage builds with 2027 as the latest event
- **THEN** the hero section renders (full ISO date passes the `isFullDate` check) showing the event title and a date badge for June 4, 2027

#### Scenario: Hero venue link points to venue page
- **WHEN** a visitor clicks the venue chip in the homepage hero
- **THEN** they navigate to `/venue/2027`

### Requirement: 2027 venue and parking page is generated
The 2027 event entry SHALL include `venue_parking` content carried over from the 2026 event (same venue), causing a `/venue/2027` page to be generated.

#### Scenario: Venue page renders
- **WHEN** a visitor navigates to `/venue/2027`
- **THEN** the page renders with the venue/parking information including address, parking guidance, campus map links, and transit info

#### Scenario: Header venue link resolves
- **WHEN** a visitor clicks "Venue/Parking" in the site header while viewing 2027 content
- **THEN** the link resolves to the existing `/venue/2027` page (no 404)

### Requirement: 2027 event body no longer says "coming soon"
The 2027 event body SHALL replace the placeholder text with announcement copy describing the returning conference.

#### Scenario: No stale placeholder
- **WHEN** a visitor reads the 2027 event content on the homepage or event page
- **THEN** no "date/location/CFP coming soon" placeholder text appears
