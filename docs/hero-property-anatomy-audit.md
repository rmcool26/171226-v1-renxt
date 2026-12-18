# Renxt homepage hero — approved Option 02 audit and correction

**Date:** 18 December 2026  
**Scope:** Homepage hero only; no other homepage section or route is in scope.  
**Reference:** The earlier approved 2×2 hero concept boards, option **02 — The Property Anatomy**.  
**Implementation branch:** \`stage\`.  
**Audit method:** Side-by-side reference review, supplied full-page screenshot, current desktop/mobile Playwright captures, source review and a new production-build Chromium audit.

## 1. What Option 02 actually specifies

The approved concept is a contextual, information-first hero. Its key composition is:
- Light cream canvas, existing Renxt green identity and restrained editorial typography.
- Small eyebrow: “Go beyond the listing”.
- Headline: “See the property. Understand the investment.”
- Supporting copy: “A structured view of the asset, your investment interest and the key documents — all in one place.”
- Primary CTA: “Explore properties”; secondary CTA: “How it works”.
- A large exploded/isometric architectural model at centre-right: landscaped upper layer, recognisable building mass, translucent investment-interest plane and lower architectural/document plan.
- Three side annotations with leader points: The property / Asset & location; Your interest / Investment structure; The documents / Terms, approvals & more.
- Responsive mobile hierarchy: proposition and actions first, then the model, then the three readable anatomy entries.

The reference is a design direction, not permission to invent a real Renxt listing, property identity, investment terms, approvals or return data.

## 2. Strict comparison — before correction

| Area | Approved option 02 | Previous implementation | Finding |
| --- | --- | --- | --- |
| Main visual | Exploded layered architectural object with visible depth and separate planes | Flat outline-style SVG building | **High — primary concept not carried through** |
| Composition | Building is the centre of attention; labels sit beside it as annotations | Three large selector cards overlap the building | **High — visual hierarchy and relationship changed** |
| Treatment | Airy ivory canvas; illustration floats without a dashboard-like frame | Dense gridded dossier panel, heavy border/header/footer | **High — unapproved visual chrome** |
| Copy | “Go beyond the listing” and a short structured-view explanation | “Property investment marketplace” plus longer explanatory copy | **Medium — approved content drift** |
| Labels | “The property”, “Your interest”, “The documents” with concise descriptors | “Investment interest”, “Terms & documents” with expanded descriptions | **Medium — terminology and copy drift** |
| CTA hierarchy | Two clear hero actions | Added transaction verification link and a decorative proofline | **Medium — extra elements dilute approved composition** |
| Mobile | Readable stacked visual and three list entries | Three narrow side-by-side tiles; descriptions hidden | **High — key explanatory detail is lost on mobile** |
| Responsive | Keep the exploded model prominent and annotations legible | Illustration shrinks into a framed panel with tiny controls | **High — composition loses intent at compact desktop/mobile widths** |
| Factual integrity | An illustrative visual, not a claim about a live asset | Illustration caption already disclaimed live listing status | **Pass with improvement required** |
| Basic QA | State/theme/canvas, selection, reduced motion and limited width coverage | 16/16 state combinations passed; five widths checked | **Partial — baseline tests did not catch visual fidelity or dense-width awkwardness** |

## 3. Corrections applied

The hero now restores the option 02 hierarchy: editorial copy and two actions on the left, an exploded/isometric building stack on the right, and three separate annotation controls beside the illustration. The composition no longer uses the boxed “property dossier” frame or large overlay cards.

The three anatomy controls use the approved labels and descriptors. They remain real buttons with keyboard support and \`aria-pressed\`; selection highlights its corresponding model layer/hotspot. The property model is explicitly labelled illustrative.

Mobile moves to a single-column layout. The model retains prominence, and the three entries become full-width readable rows with descriptions instead of compressed tiles.

The public hero no longer adds a third verification action or the three-part decorative proofline. Transaction verification remains available in the site navigation.

## 4. Scope protection

Only the homepage hero component, its scoped CSS, the hero browser-QA script, this audit report, the implementation notes and the project handoff summary are changed. The sections after the hero, public routes, navigation, brand tokens and backend boundaries remain untouched.

## 5. Verification requirements

The new Chromium suite covers:
- 4 interface states × 2 themes × 2 review canvases.
- The exact approved headline and eyebrow.
- Illustration presence, accessible title/description and expected dimensions.
- Three native anatomy controls, selected-state synchronization and minimum 44px hit areas.
- Responsive overflow and control dimensions at 14 widths from 320px to 1920px.
- Reduced-motion behavior.
- Computed contrast for the main heading, supporting copy and primary action.
- Runtime browser errors and desktop/mobile screenshot capture.

GitHub CI results, exact run IDs, measured viewport values and screenshots are appended after the workflow completes. A green build alone is not a visual sign-off.



## 7. Verification record and residual fidelity note

**Verified checkpoint:** source commit `520b69dff7e96f8071a42476327df8a3b216a59b`.
- Frontend CI run [50336086804](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50336086804) completed successfully (install, lint, production build, TypeScript).
- Chromium run [50336086696](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50336086696) completed successfully.
- 16/16 hero cases passed (4 states × 2 themes × 2 canvases); 0 failures and 0 browser errors.
- 14/14 viewport widths passed with no horizontal overflow: 320, 360, 375, 390, 414, 480, 680, 768, 900, 1000, 1024, 1280, 1440 and 1920px.
- Layer interaction and reduced-motion checks passed.
- Computed contrast ratios (WCAG normal-text target 4.5:1): light heading 14.0:1, body 5.48:1, CTA 9.74:1; dark heading 15.87:1, body 9.07:1, CTA 11.35:1.
- Artifact/screenshots: [run 50336086696](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50336086696/artifacts/17243613573).

**Subsequent responsive refinement:** after the verified checkpoint, the hero breakpoints were adjusted to 960px and 640px; mobile CTAs remain in one row where they fit and stack below 360px; desktop anatomy annotations were changed to three compact bordered callouts while mobile retains simple rows. The browser script now checks 18 exact viewport widths, the two breakpoint edges, CTA direction and the simulated mobile-canvas grid. These later refinements are present on the current `stage` branch, but the last expanded run has not been independently confirmed in this close-out record. Do not treat the 18-width matrix as passed until its run concludes successfully.

**Residual visual difference:** the central property model is a bespoke, self-contained isometric vector illustration with separated roof/building/interest/plan layers. It preserves Option 02's exploded composition and interaction, but is more schematic than the softly rendered 3D concept-board artwork. It is explicitly illustrative, not a live Renxt asset. If pixel-level material realism is required, the remaining design task is to use an approved, final-quality 3D render asset—not a fabricated live property photograph.

**Scope:** no homepage section below the hero, navigation, route or backend integration was intentionally changed. Await user approval before starting another section or promoting to production.
