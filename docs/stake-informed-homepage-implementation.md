# Renxt — Stake-informed public homepage implementation

**Date:** 22 December 2026  
**Branch:** `feature-gpt`  
**Status:** Implemented on the public homepage; preview deployment pending.

## Reference review

The current Stake homepage and property page were inspected on 22 December 2026:
- https://getstake.com/
- https://getstake.com/properties
- https://help.getstake.com/en/articles/8232594-how-does-it-work
- https://getstake.com/legal/key-risks/funds

Observed design and information-architecture patterns adapted for Renxt:
1. Compact, product-led navigation with direct access to property discovery and account entry.
2. A clear investor proposition followed by a large property-led visual composition.
3. A concise four-stage journey placed early in the page.
4. Property discovery as a major page section rather than an isolated CTA.
5. Supporting product education, terms and risk communication.
6. A prominent trust/disclosure section, FAQs, secondary owner route and closing CTA.

This is an original Renxt design informed by those patterns. Stake's logo, text, property cards, app screens, metrics, testimonials, claims, exact artwork and proprietary components were not copied.

## Renxt-specific design decisions

The approved Renxt Property Anatomy direction and Territory A design system remain in force:
- Pine `#244B40`, Ink `#172723`, Paper `#F5F3EC`, Chalk, Sage, limited Clay `#82442F`.
- Existing Renxt wordmark and Inter typography.
- Property-first editorial storytelling and clear separation between the physical property and the contractual interest.

Homepage sequence:
1. Proposition-led hero with architectural photography and a non-data information panel.
2. Browse → Review → Understand → Decide journey.
3. Property discovery with an honest empty state.
4. Physical property versus contractual interest explanation.
5. Property facts, contractual terms and risks review framework.
6. Publication-review limits and investor responsibility.
7. FAQs.
8. Secondary owner/agent pathway.
9. Closing investor CTA and existing complete footer.

## Factual safeguards

- No approved property opportunities were present in the available project context. The marketplace therefore says: “No approved property opportunities are currently published.” No fictitious listing cards, addresses, prices, returns, yield, occupancy or valuations were created.
- No unsupported regulatory status, custody, title ownership, investor rights, distributions, fees, liquidity, exit or protection claims were introduced.
- Renxt publication approval is explicitly distinguished from legal verification, title guarantee, investment recommendation or suitability.
- The contractual instrument is not described as direct property ownership. A token label alone is not presented as proof of ownership.
- Financial terms and exit conditions are framed as matters to inspect in the relevant documents, not as current Renxt product promises.
- The homepage hero and supporting photos are illustrative editorial architecture, not Renxt property listings.

## Asset sourcing

The three local architectural images were downloaded from Unsplash on 22 December 2026 under the Unsplash License:
- Hero / Dubai residential street: https://unsplash.com/photos/a-city-street-with-tall-buildings-and-palm-trees-DsCHv9hLAQA (photographer Kate Trysh).
- Property discovery / residential facade: https://unsplash.com/photos/modern-apartment-building-with-glass-balconies-FPSVXh28BOI.
- Property anatomy / residential courtyard: https://unsplash.com/photos/an-elegant-courtyard-with-decorative-arches-and-columns-mMsqYXAh9jA (photographer Kristina Tochilko).

Local assets are stored in `public/images/`; source photos are not represented as Renxt inventory. Source page descriptions identify the images as free under the Unsplash License. This record is attribution and sourcing context, not a legal clearance opinion.

## Files changed

- `src/components/renxt-homepage.tsx` — complete homepage composition.
- `src/components/site-header.tsx` — navigation aligned to the investor-first public journey.
- `src/app/(public)/page.tsx` — homepage metadata.
- `src/app/globals.css` — responsive Stake-informed Renxt homepage styling.
- `public/images/dubai-residential-street.jpg`
- `public/images/residential-facade.jpg`
- `public/images/residential-courtyard.jpg`

Other public routes and workspace portals were not redesigned in this change. Existing page routes remain intact.

## Validation

- TypeScript: passed.
- Targeted ESLint for the three changed TSX files: passed.
- Production build: passed; homepage is statically prerendered.
- Chromium production server smoke test at 1440px and 390px: passed.
- All three local architecture images loaded successfully in both viewport sizes.
- No browser JavaScript errors.
- No horizontal overflow at 390px.
- No empty or hash-only anchor destinations detected in the homepage DOM.
- The full repository lint command still reports four pre-existing unescaped-apostrophe errors in unrelated routes (`contact`, `how-it-works`, `investment-model`, `list-your-property`) and one unused import warning in `properties/page.tsx`. These unrelated files were not changed.
- Full-page screenshot image inspection and accessibility-tree/axe audit were not completed in this pass; do not claim those checks.
- No package dependency was added.

## Release boundary

The work is committed to `feature-gpt` only. No changes to `stage`, `main` or `live`; no production deployment. Static frontend presentation is complete for the homepage, while live inventory, authentication, document services and investment execution remain disconnected as recorded in the project claims register.
