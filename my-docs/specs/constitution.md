# Constitution

## Project

- Name: Airbnb
- In one sentence: An Airbnb-style accommodation booking site where users search for stays, view listing details, and confirm reservations.

## Audience

- Main users: Travelers looking for stays
- What they want to do: Search for accommodation in Seoul, view stay details with photos and pricing, and book a stay through a confirmation flow.

## Principles

1. Desktop-first design — the pages are designed for 1440px screens only (from: "This page is designed for a computer only (1440px)").
2. Demo interactions — buttons and toggles respond visually but no data is saved after reload (from: "Not saved after the page reloads").
3. No real bookings — the booking page is a demo; no payment is processed (from: "Nothing is really booked or paid, and no card details are asked").
4. Content from documents only — no invented names, prices, or copy (from: kit rules).

## Voice and tone

- Mixed English and Korean for page copy (e.g. "서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길", "Confirm and pay", "공유하기", "저장").
- Friendly, travel-oriented language ("Start Your Trip with Airbnb", "Guest favourite", "Rare find!").

## Look and feel

- Figma file: https://www.figma.com/design/zrqq2F92iVtCoxKzj4b8Pm/testing-Airbnb-UI-Kit--Community-
- Mood words: Clean, warm, inviting
- Notes from the documents: Colors and fonts come from the Figma file. Page margins are 80px or 48px depending on section. Max content width is 1280px. Corner radius values: 12px on cards, 24px on step boxes, 8px on buttons.

## Out of scope

- Host signup and hosting tools (the "Become a Host" link is display-only).
- User accounts and login (no authentication or user profiles).

## Kit rules

These come from the starter kit. Don't change them.

- Build pages from the kit's parts: unchanged starter parts, or parts you changed and checked with `pnpm ds:review`.
- Use only design tokens from Figma. No made-up colors, sizes or fonts.
- Never invent facts. If something is missing, ask.
