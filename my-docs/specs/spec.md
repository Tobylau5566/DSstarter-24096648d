# Spec: Accommodation Booking Site

## User stories

### Story 1 — Search for stays (Priority: P1)

As a guest, I want to search for stays by destination so that I can find accommodation in a place I want to visit.

Why P1: The Home page centers on a search bar; searching is the primary action.

Acceptance scenarios:

1. Given I am on the Home page, When I type a place in the "Where" field and click the search button, Then only stay cards whose place matches the typed word are shown.
2. Given I am on the Home page, When I type a word that matches no stay, Then "No stays found." is displayed.

### Story 2 — Browse stays on the Home page (Priority: P1)

As a guest, I want to browse stay cards on the Home page so that I can see available accommodation in Seoul.

Why P1: The Home page shows 12 stay cards with photos, prices, ratings and locations.

Acceptance scenarios:

1. Given I am on the Home page, When the page loads, Then 12 stay cards are displayed in 3 rows of 4, each showing a picture, place, area, dates, price per night and rating.
2. Given I am on the Home page, When I click a chip (Hotels, Motel, Guesthouse, Resort), Then that chip becomes selected and the cards remain unchanged.
3. Given I am on the Home page, When I click the heart on a stay card, Then the heart toggles between full and empty.

### Story 3 — View listing details (Priority: P1)

As a guest, I want to view a stay's full details so that I can decide whether to book it.

Why P1: The Listing Detail page shows photos, description, bedrooms, highlights, pricing and reviews.

Acceptance scenarios:

1. Given I am on the Listing Detail page, When the page loads, Then I see 5 photos, the stay title, summary (type, guests, bedrooms, beds, bathrooms), highlights, description, bedroom cards and a reservation card with pricing.
2. Given I am on the Listing Detail page, When I click the heart ("저장") button, Then the heart toggles between full and empty.
3. Given I am on the Listing Detail page, When I click "Reserve", Then I am taken to the Booking Confirmation page (/booking).

### Story 4 — Confirm and pay (Priority: P1)

As a guest, I want to confirm my reservation details so that I can complete a booking.

Why P1: The Booking Confirmation page shows payment choices, a price summary and a demo confirmation.

Acceptance scenarios:

1. Given I am on the Booking Confirmation page, When the page loads, Then I see 3 payment choices, a summary card with stay details and pricing, and a notice box.
2. Given I am on the Booking Confirmation page, When I select a payment choice, Then that choice becomes selected and the others deselect.
3. Given I am on the Booking Confirmation page, When I click "Next" in Step 1, Then "Thanks! This is a demo. No payment was made." is displayed.

### Story 5 — View my reservations (Priority: P2)

As a guest, I want to see my reservations on the Home page so that I can check their status.

Acceptance scenarios:

1. Given I am on the Home page, When the page loads, Then 4 reservation cards are shown in a horizontal row, each with a picture, status, stay name and reservation code.
2. Given I am on the Home page, When the reservation row is wider than the page, Then the row scrolls sideways.

### Story 6 — Browse inspiration (Priority: P2)

As a guest, I want to browse inspiration destinations so that I can discover future getaways.

Acceptance scenarios:

1. Given I am on a page with the Inspiration section, When the page loads, Then 17 place links are displayed in 6 columns under the "Popular" tab.
2. Given I am on a page with the Inspiration section, When I click a tab, Then that tab becomes selected and the list remains unchanged.

## Edge cases

- Search with no matches: show "No stays found." on the Home page.
- Reservation row overflow: the 4th reservation card extends past the right edge; the row scrolls horizontally.

## Functional requirements

- FR-001: The site MUST display 3 pages: Home (/), Listing Detail (/listing), Booking Confirmation (/booking).
- FR-002: Users MUST be able to type a destination in the search bar and filter stay cards.
- FR-003: Stay cards MUST show picture, place, area, dates, price per night and rating.
- FR-004: The heart icon on stay cards and the listing title MUST toggle between full and empty on click (not persisted).
- FR-005: The "Reserve" button on the Listing Detail page MUST navigate to /booking.
- FR-006: The back button on the Booking Confirmation page MUST navigate to /listing.
- FR-007: Payment choices MUST allow only one selection at a time.
- FR-008: The "Next" button in Step 1 MUST display a demo confirmation message.
- FR-009: Service tabs and chips MUST update their selected state on click without changing other content.
- FR-010: The site MUST be designed for 1440px desktop screens.

## Key entities

- Stay: title, type, location, area, dates, price per night, rating, photos, bedrooms, description, highlights.
- Reservation: stay name, status (e.g. CANCELED), reservation code, picture.
- Bedroom: name, bed type, picture.
- Inspiration place: place name, rental type.

## Success criteria

- SC-001: All 3 pages render with the correct sections and copy from the documents.
- SC-002: The search bar filters stay cards by destination and shows "No stays found." when nothing matches.
- SC-003: Navigation works: logo → /, Reserve → /booking, back → /listing.
- SC-004: Interactive elements (hearts, tabs, chips, radio buttons) respond to clicks as described.

## Clarifications

### Session 2026-12-08

- Q: What is the name of this website? → A: Airbnb (chosen in chat)
- Q: Who are the main users of this website? → A: Travelers looking for stays (chosen in chat)
- Q: What three mood words describe the look and feel? → A: Clean, warm, inviting (chosen in chat)
- Q: What features or pages are explicitly out of scope? → A: Both hosting and accounts (chosen in chat)
- Q: The Highlights section on the Listing Detail page shows 'Hosted by (host name)' but the real host name was omitted for privacy. What should we show there? → A: Hosted by Sarah (chosen in chat)
