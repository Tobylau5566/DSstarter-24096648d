# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/zrqq2F92iVtCoxKzj4b8Pm/testing-Airbnb-UI-Kit--Community-
- Mood words: Clean, warm, inviting

### Token intent

- Main action: Use the primary color for the search button, "Reserve" button and active tab/chip states.
- Text: Dark text for headings and body, lighter text for secondary information (dates, small labels).
- Notes from the documents: Colors and fonts come from the Figma file through the kit's tokens. Corner radius: 12px on cards, 24px on step boxes, 8px on buttons, fully round on chips and search bar.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Button | Search button, "Reserve", "Next", "Show more", "사진 모두 보기", "공유하기", "저장", "Change" | Story 1, 3, 4; FR-002, FR-005, FR-008 |
| Card | Stay cards, reservation cards, summary card, step boxes, bedroom cards, highlights | Story 2, 3, 4, 5; FR-003 |
| Tabs | Service tabs (All, Homes, Hotels, Experience, Services), inspiration tabs | Story 2, 6; FR-009 |
| Tag | Filter chips (Hotels, Motel, Guesthouse, Resort) | Story 2; FR-009 |
| Link | "Become a Host", footer links, "Full policy", "Price breakdown", "Show original", "리스팅 신고하기", inspiration place links | Story 3, 4 |
| Search | Home page search bar ("Where" field) | Story 1; FR-002 |
| Icon | Globe, share, heart, flag, info, leaf, diamond | Stories 1–4 |
| IconButton | Globe button, menu button, heart toggle, back button | Stories 2, 3, 4; FR-004 |
| TextInput | "Where" search field | Story 1 |
| RadioButton | Payment choices in Step 1 | Story 4; FR-007 |
| Text | All headings, body text, labels | Stories 1–6 |
| Badge | Reservation status "CANCELED" | Story 5 |
| StructuredList | Price lines in reservation card and summary card | Stories 3, 4 |
| Notification | "Rare find!" notice box on Booking page | Story 4 |
| Tile | Guest favourite box, translation notice, highlight rows | Story 3 |
| Dropdown | "GUESTS" selector on Listing Detail | Story 3 |
| DatePicker | "CHECK-IN" and "CHECKOUT" fields on Listing Detail | Story 3 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | Showing a search bar, my reservations and stays in Seoul | Story 1, 2, 5, 6; FR-001, FR-002, FR-009 |
| ListingDetail | /listing | Listing Detail | Showing one stay with its photos, details, bedrooms and price | Story 3; FR-001, FR-004, FR-005 |
| BookingConfirmation | /booking | Booking Confirmation | Showing the steps to confirm and pay, next to a summary of the stay and its price | Story 4; FR-001, FR-006, FR-007, FR-008 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Icon (logo), Link, IconButton ×2 | Link: "Become a Host" |
| Hero | Text, Tabs, Search (TextInput + DatePicker ×2 + Dropdown), Button | Title: "Start Your Trip with Airbnb". Tabs: "All", "Homes", "Hotels", "Experience", "Services". Search fields: "Where" / "Search destinations", "Check-in" / "Add dates", "Check-out" / "Add dates", "Who" / "Add guests". Search button: round icon button. |
| Your reservations | Card ×4, Badge, Text | Card title: "Your reservation". Status: "CANCELED". Stay name: "tiny house, tiny farm". Code label: "Reservation code:" code: "XMPQKAPZ6D". Row scrolls horizontally. |
| Stay in Seoul | Text, Tag ×4, Card ×12, IconButton (heart) | Title: "Stay in Seoul". Chips: "Hotels", "Motel", "Guesthouse", "Resort". Card data: Groveland, California · Yosemite National Park · Oct 23 - 28 · $289 night · rating 4.91. |
| Inspiration | Text, Tabs, Link ×17, Button | Title: "Inspiration for future getaways". Tabs: "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments". Places: Washington · Apartment rentals, West Palm Beach · Cottage rentals, Savannah · Villa rentals, Manhattan · Vacation rentals, Kansas City · Apartment rentals, Destin · House rentals, Amsterdam · Cabin rentals, St. Petersburg · Vacation rentals, Las Vegas · House rentals, Cartagena · Villa rentals, Milan · Condo rentals, Pocono Mountains · Monthly Rentals, Sacramento · Apartment rentals, Jersey City · House rentals, Broken Bow · Cottage rentals, Osaka · House rentals, Sarasota · House rentals. Button: "Show more". |
| Footer | Link (columns), Text, IconButton ×3 | Columns: "Support" (Help Center, Get help with a safety issue, AirCover, Travel insurance, Anti-discrimination, Disability support, Cancellation options, Report neighborhood concern), "Hosting" (Airbnb your home, Airbnb your hotel, Airbnb your experience, Airbnb your service, AirCover for Hosts, Earnings Protection, Hosting resources, Community Center, Hosting responsibly, Airbnb-friendly apartments, Join a free hosting class, Find a co‑host, Refer a host), "Airbnb" (2026 Summer Release, Newsroom, Careers, Investors, Gift cards, Airbnb.org emergency stays). Bottom: "© 2026 Airbnb, Inc.", "Privacy", "Terms", "Your Privacy Choices", "English (US)", "₩ KRW". |

#### ListingDetail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Icon (logo), Search (pill), Link, IconButton ×2 | Search pill: "Anywhere", "Any week", "Add guests". Link: "Become a Host". |
| Title row | Text, Button ×2 | Title: "서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길". Buttons: "공유하기" (share icon), "저장" (heart icon). |
| Photos | images ×5, Button | Button: "사진 모두 보기". Layout: 1 big left, 4 small right (2×2). |
| Summary | Text | Title: "Entire home in Gangneung-si, South Korea". Subtitle: "4 guests · 2 bedrooms · 2 beds · 2 bathrooms". |
| Guest favourite | Tile, Text | "Guest favourite" between two leaf pictures. Text: "One of the most loved homes on Airbnb, according to guests". Rating: "4.98" with 5 stars. "487" "Reviews". |
| Highlights | Tile ×5 | Rows: "Top 10% of homes" · "This home is highly ranked based on ratings, reviews and reliability.", "Near Anmok Beach" · "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing.", "Roomy home with a full kitchen" · "A roomy private home with a full kitchen gives your group space to cook and settle in.", "Guests praise the cleanliness" · "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home.", "Hosted by Sarah" · "Superhost · 6 years hosting". Line: "Learn more about summaries" with info icon. |
| Translation notice | Tile | "Some info has been automatically translated." Link: "Show original". |
| About this place | Text, Button | Text: "This is' stay 2572 ', located on the way to Anmok Coffee Street." / "We will try to provide a complete 'rest' for our guests." / "Stay 2572 provides a 40-pyeong space used by the host as a private house." / "(This is for 4 people)". Button: "Show more". |
| Where you'll sleep | Card ×2, Text | Title: "Where you'll sleep". Cards: "Bedroom 1" · "1 queen bed", "Bedroom 2" · "1 queen bed". |
| Reservation card | Card, Text, Button, StructuredList, Link | Old price: "$500" (crossed out). Price: "$440" "night". Rating: "4.99", "337 reviews". Labels: "CHECK-IN" "2/6/2023", "CHECKOUT" "2/11/2023", "GUESTS" "1 guest". Button: "Reserve". Small text: "You won't be charged yet". Price lines: "500 x 5 nights · $2,500", "Long stay discount · -$300", "Cleaning fee · $200", "Service fee · $0". Total: "Total before taxes" "$2,400". Link: "리스팅 신고하기" (flag icon). |
| Inspiration | (same as Home) | (same as Home) |
| Footer | (same as Home) | (same as Home) |

#### BookingConfirmation (/booking)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Icon (logo), Link, IconButton ×2 | Link: "Become a Host". |
| Title row | IconButton (back), Text | Title: "Confirm and pay". |
| Step 1 box | Card, RadioButton ×3, Button, Link | Title: "1. Choose when to pay". Choices: "Pay £340.91 now" / "Pay £0 now" · "£340.91 charged on 13 Jan 2027. No extra fees." "More info" / "Pay in 3 payments with Klarna" · "3 payments of £113.63 each (0% APR). 18+, T&C apply" "More info". Button: "Next". |
| Step 2 box | Card | Title: "2. Add a payment method". |
| Step 3 box | Card | Title: "3. Review your reservation". |
| Summary card | Card, Text, Button ×2, Link ×2 | Stay name: "STAY 2572". Rating: "4.98 (487)". Label: "Guest favourite". "Free cancellation" "Cancel before 21 January for a full refund." Link: "Full policy". "Dates" "22–24 Jan 2027" Button: "Change". "Guests" "1 adult" Button: "Change". "Price details". "Total" Link: "GBP". Link: "Price breakdown". Price lines: "2 nights x £170.46 · £340.91", "Total · £340.91". |
| Notice box | Notification | "Rare find! This place is usually booked" with diamond picture. |
| Inspiration | (same as Home) | (same as Home) |
| Footer | (same as Home) | (same as Home) |

### Data and actions

- Home search: demo — filters the 12 stay cards by matching the typed word against the place name. Shows "No stays found." when nothing matches.
- Stay card hearts: demo — toggle full/empty on click, not persisted.
- Listing Detail heart ("저장"): demo — toggle full/empty on click, not persisted.
- Tabs and chips: demo — update selected state on click, content does not change.
- Booking Step 1 radio buttons: demo — one selection at a time, no choice selected on load.
- Booking "Next" button: demo — shows "Thanks! This is a demo. No payment was made."
- Navigation: logo → /, "Reserve" → /booking, back button → /listing.
- All other buttons and links: display only, no action.
