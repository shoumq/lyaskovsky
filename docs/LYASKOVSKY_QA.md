# LYASKOVSKY · QA report

## Responsive results

Tested a local Next.js production build with Playwright in Chromium and WebKit. Used Impeccable’s accessibility and responsive checks and axe-core 4.14.1 with WCAG A/AA rules through 2.2.

| Viewport | Full-page capture | Observed layout |
|---|---|---|
| 1440 × 900 | [Desktop](../artifacts/qa/home-1440.webp) | Full navigation, large hero, split estimate section, multi-column footer. |
| 1024 × 768 | [Laptop / tablet](../artifacts/qa/home-1024.webp) | Compact menu, aligned service rows, single-column fields within the estimate panel. |
| 768 × 1024 | [Tablet](../artifacts/qa/home-768.webp) | Compact menu, readable service and process columns, visible form labels and footer links. |
| 375 × 812 | [Mobile](../artifacts/qa/home-375.webp) | Stacked sections, full-width estimate CTA, reachable form and footer links. |

Inspected each full-page capture for typography, spacing, alignment, and layout from the hero through the footer. The headline and main CTA fit in the first viewport at all four sizes. No horizontal overflow was detected on the homepage, contacts, services, about, software development, AI, or privacy pages at the four widths.

## Accessibility and visual fixes

| Finding | Fix |
|---|---|
| Five service rows exposed a custom accessible name that omitted their visible descriptions. | Use the visible row text as the link name, with the whole row as a single target. |
| Small text in the gold contact band measured 4.2:1. The gold focus outline blended into the background. | The dark label and outline now contrast at 8.64:1. Increased the CTA hit area to at least 44 px and added a hover underline. |
| The compact menu remained open when focus moved to the page. A WebKit touch tap could also trigger blur before activation. | Close the menu on focus transfer to another page control. Escape returns focus to the toggle, and the estimate link remains available to touch input. |
| The form checkbox was 18 × 18 px within a larger label target. | Enlarged the checkbox to 24 × 24 px and retained the clickable label. |
| The service finder labeled a generic container. The architecture replay control included a decorative glyph. | Added group semantics, hid the replay glyph from the accessibility tree, and improved the diagram boundary caption contrast. |

Checked heading hierarchy and landmarks, control names, visible focus, form labels and error associations, reduced-motion scrolling, and target sizes. The estimate CTA moves keyboard focus to its heading, followed by the first field.

Axe reported zero violations in 28 final page and viewport combinations. Twelve combinations returned manual-review items for legacy diagrams and decorative glyphs.

## Functional checks

- Exercised the skip link, desktop and mobile navigation, estimate CTA and anchor, footer privacy link, service routes and deep links, FAQ, service finder with preselection, architecture controls, and delivery steps.
- Verified validation for blank fields, malformed email, short descriptions, and missing consent. Invalid attempts produced no API request. An intercepted HTTP 503 preserved values and exposed retry. An intercepted HTTP 201 with an ID displayed confirmation and moved focus to it.
- Browser runs used local routes, synthetic input, and intercepted lead responses. No external contact request was sent.

## Performance

- The homepage requested no image assets. The two in-use Manrope WOFF2 subsets, Latin and Cyrillic, were served locally and totaled 39.4 kB transferred including headers.
- Disabled automatic prefetch on homepage service rows and selected desktop navigation links. In cold localhost Chromium captures before interaction, desktop JavaScript transfer fell from 171.0 to 148.3 kB. At the three compact widths it fell from 156.5 to 148.3 kB. Service links remained operational.
- No layout-shift or long-task entries were recorded in the initial local captures. These samples reflect localhost conditions.

## Final verification

- Production Playwright journeys passed in Chromium and WebKit at all four widths, for eight browser and viewport combinations.
- Repository Playwright suite passed 29 tests. The mobile-only menu regression was intentionally skipped in the desktop project.
- Typecheck, lint, and production build passed. Typecheck was rerun after the build finished regenerating Next.js route types.

## Remaining limitations

Axe covers the rules and rendered states exercised. Screen-reader testing, physical-device testing, and field Core Web Vitals measurement remain open. Some legacy diagram and decorative glyph checks required manual interpretation. These results do not establish WCAG 2.2 AA conformance. Next.js 16.4.2 reported an existing security advisory, and the production build completed on retry.
