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
