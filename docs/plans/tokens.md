---
kind: tokens
revision: 2
status: approved
source_url: https://www.figma.com/design/jKr9gm0wHbZbDB0F0TG3Fq/Airbnb-UI-Kit--Community---Copy-?node-id=245-3518&m=dev
palette_hash: f925ac1bf5943ad0d1c65c8591f23288b290ee5eab5f77eb8393667ce3711da6
content_hash: 6c733f193dd8f70cab0c8b3f46556e432f952f2ea88270fae6b83594471a0405
open_questions: 0
---
# Color Role Plan — Airbnb UI Kit

Figma file: Airbnb UI Kit (Community)
Imported: 20 colors from node 245:3518

Q: Use this color role mapping for your design system? → A: Yes, use this mapping (AI proposal, chosen in chat)

<!-- token-mappings:start -->
| Role | Primitive | Figma Node | Value | Reason |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | White background — Shade 01 is the base white |
| surface | neutral-01 | 245:3518 | #F7F7F7 | Light gray surface — Neutral 01 for subtle elevation |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | Raised surfaces use pure white for contrast |
| border | neutral-03 | 245:3518 | #DDDDDD | Default border — Neutral 03 is the standard divider |
| border-strong | neutral-05 | 245:3518 | #C2C2C2 | Stronger border for emphasis — Neutral 05 |
| text | shade-02 | 245:3518 | #222222 | Primary text — Shade 02 is the darkest neutral |
| text-secondary | neutral-07 | 245:3518 | #717171 | Secondary text — Neutral 07 for less emphasis |
| text-disabled | neutral-06 | 245:3518 | #B0B0B0 | Disabled text — Neutral 06 for muted state |
| primary | primary-02 | 245:3518 | #FF385C | Airbnb Rausch — the brand's signature red-pink |
| primary-hover | primary-01 | 245:3518 | #F6475F | Hover state — slightly darker variant |
| primary-active | accent-02 | 245:3518 | #D03660 | Active/pressed — deeper accent for feedback |
| on-primary | shade-01 | 245:3518 | #FFFFFF | Text on primary — white for contrast on red |
| danger | error-02 | 245:3518 | #C13515 | Error/danger — Figma's Error 02 red |
| success | discounts | 245:3518 | #008A05 | Success state — Figma's green for discounts/positive |
| warning | accent-01 | 245:3518 | #F6D7DF | Warning — light accent pink (no dedicated warning in Figma) |
| info | link | 245:3518 | #004CC4 | Info/link — Figma's Link blue for informational content |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 14.85:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.56:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 2.17:1 | disabled (exempt) |
| text-disabled | surface | 2.02:1 | disabled (exempt) |
| text-disabled | surface-raised | 2.17:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.18:1 | pass |
| warning | bg | 1.34:1 | warning |
| warning | surface | 1.25:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.23:1 | warning |
| info | bg | 7.42:1 | pass |
| info | surface | 6.92:1 | pass |
<!-- token-contrast:end -->

## Review

- Q: Use this color role mapping for your design system? → A: Yes, use this mapping (AI proposal, chosen in chat)
- Student approved the role assignments as proposed.
