# cfp-2027

## Purpose

Expose the 2027 Call for Presentations (deadline and submission link) and surface it through date-gated calls to action on the homepage and site header.

## Requirements

### Requirement: 2027 CFP entry exposes deadline and link
The `cfp` collection SHALL include a `2027.md` entry with `closeDate` of `2027-01-31` and `link` of `https://forms.gle/MuqJbvo5fyqs1hh28`.

#### Scenario: CFP page renders for 2027
- **WHEN** a visitor navigates to `/cfp/2027`
- **THEN** the page renders with the CFP title, close date, and a submission link to the Google Form

### Requirement: Homepage CTA reflects CFP open state
While the current date is on or before `2027-01-31`, the homepage SHALL display a "Call for Papers" button linking to `/cfp/2027`; after that date it SHALL not display the button.

#### Scenario: CFP open
- **WHEN** the site builds between announcement and end of day January 31, 2027
- **THEN** the homepage shows the "Call for Papers" button

#### Scenario: CFP closed
- **WHEN** the site builds after January 31, 2027
- **THEN** the homepage does not show the "Call for Papers" button

### Requirement: Header CFP button activates
With a 2027 CFP entry present and registration not yet open, the site header SHALL display a "Call for Papers" pill button linking to `/cfp/2027`.

#### Scenario: Header pill visible
- **WHEN** a visitor loads any page with the 2027 event context
- **THEN** the header shows the "Call for Papers" pill button pointing to `/cfp/2027`
