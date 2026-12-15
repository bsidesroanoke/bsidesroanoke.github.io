# blog-announcement-2027

## Purpose

Announce BSides Roanoke 2027 and the open Call for Presentations through a blog post that follows the site's established announcement conventions for metadata, content coverage, and voice.

## Requirements

### Requirement: 2027 announcement blog post exists with standard metadata
The system SHALL include a blog post in `src/content/blogs/` announcing BSides Roanoke 2027, with frontmatter containing `title`, `pubDate` of `2026-12-14`, `author` of `BSides Roanoke Team`, `tags` including `bsidesroa2027`, and the standard BSides cover image.

#### Scenario: Post renders in blog layout
- **WHEN** the site builds and a visitor opens the post's URL
- **THEN** the post renders in the standard blog layout with title, date, author, and cover image

#### Scenario: Post appears newest-first
- **WHEN** a visitor views the blog list
- **THEN** the 2027 announcement appears above all posts with earlier `pubDate` values

### Requirement: Announcement covers conference details and CFP
The blog post body SHALL state the conference date (June 4, 2027), the venue (Virginia Western Community College), that the Call for Presentations is open, the submission deadline (end of January 2027), and a direct link to `https://forms.gle/MuqJbvo5fyqs1hh28`.

#### Scenario: Reader learns date and venue
- **WHEN** a visitor reads the announcement
- **THEN** the text clearly states June 4, 2027 at Virginia Western Community College

#### Scenario: Reader can submit a talk
- **WHEN** a visitor clicks the CFP link in the announcement
- **THEN** the link resolves to the CFP Google Form at https://forms.gle/MuqJbvo5fyqs1hh28

### Requirement: Announcement matches established voice
The post SHALL follow the established announcement style: energetic, community-focused tone consistent with prior CFP announcement posts.

#### Scenario: Tone consistency
- **WHEN** comparing the announcement to prior CFP posts (2022, 2025)
- **THEN** the voice, structure, and enthusiasm level are consistent with the existing corpus
