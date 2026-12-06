# Design system

## Color tokens

Baseline values from the supplied design source. Use CSS custom properties and scoped studio theme; avoid globally changing the dark studio values.

| Token | Value | Purpose |
| --- | --- | --- |
| background / primary-foreground | `#F1F1ED` | Paper/content |
| foreground / primary | `#1E2124` | Main text and dark controls |
| muted / accent | `#E1E0DA` | Subtle surface |
| secondary | `#D2D1CB` | Secondary surface |
| muted-foreground | `#5E6368` | Secondary text |
| border | `#B8B9B2` | Editorial rules |
| copper | `#8B5E3C` | Restrained accent |
| studio background | `#1A1C1F` | Model column |
| studio surface | `#24272B` | Raised studio UI |
| studio foreground | `#D8D9D2` | Studio text and active controls |
| studio muted text | `#9A9C96` | Technical text |
| studio accent surface | `#2C3035` | Studio hover |
| studio border | `#3A3E43` | Studio rules |
| model paper | `#121316` | Scene background |
| model concrete | `#A3A49E` | Concrete |
| model steel | `#2E3237` | Structural steel |
| model glass | `#5E6368` | Glass |
| model soil / light soil | `#3A3530` / `#4A453F` | Ground layers |

Retain source button radius 2/3/4px, 42px studio grid, finer 16px blueprint grid, and restrained lines. Validate contrast in both themes; change inaccessible combinations only with a recorded rationale.

## Typography

Space Grotesk (headings/display), Inter (body), IBM Plex Mono (technical labels). Use available licensed fonts with fallback and verify loading; do not copy font files without permission. Desktop hero baseline 72px, 86px at >=1500px, 60px at <=1100px, 56px at <=760px, 48px at <=380px. Keep line wrapping and section hierarchy. Actual mobile legibility has priority over rigid pixel matching.

## Layout

Page max width 1800px; desktop narrative 50/50 columns, header 96px, studio sticky below header with viewport-based height. Gallery/contact are outside narrative. At <=760px, header 76px; content is single-column and the studio stays sticky beneath header until Gallery. At <=380px, source hides the portrait to avoid overlap; preserve portrait access on narrow screens by validating a non-overlapping alternative before release. Compact canvas baseline 19svh plus controls, expanded 46svh plus controls, minimized bar only. Use safe anchor offsets accounting for the sticky studio; do not obscure focused headings. Check landscape and dynamic browser chrome.

## Components

Wordmark, header/index, skip link, chapter label, editorial CTA, experience timeline, model mode controls, mobile display controls, technical annotation, photo slot, gallery filter, lightbox and contact actions. Use semantic HTML, visible focus and descriptive accessible names. Document additional tokens only when implemented.
