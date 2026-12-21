# Renxt — Full-page homepage design direction review

**Date:** 21 December 2026  
**Branch:** `design/renxt-investor-platform-system`  
**Status:** Three concepts prepared; awaiting user selection.  
**Prototype hub:** `/design-prototypes/`

## Purpose

The previous Investor Discovery Desk implementation was rejected because it did not feel sufficiently credible for a high-consideration investment platform and appeared generic/AI-generated. This review replaces that implementation direction with three complete, responsive homepage concepts.

All three concepts use the same locked Renxt design foundation and the same factual constraints. They differ in product strategy and information hierarchy, not superficial colour changes.

## Shared design system

- Existing Renxt logo and Stage 04 brand identity.
- Inter / Inter Display only.
- Pine `#244B40`, Ink `#172723`, Paper `#F5F3EC`, Chalk `#FCFBF7`, Sage `#D9E3DA`, muted green `#596C63`, Clay `#82442F`, border `#D7DED6`.
- 12-column desktop grid, 1240px content max, 4px spacing base, restrained 3–8px corners, thin dividers and minimal shadows.
- Financial product interface conventions: clear labels, source/date metadata, tabular numerals, document indexes, risk and status language.
- Mobile-first responsive breakpoints and reduced-motion support.

Source stylesheet: `public/design-prototypes/renxt-system.css`.

## Concept 01 — Investor Ledger

**URL:** `/design-prototypes/01-investor-ledger.html`

**Strategic idea:** Present Renxt as a disciplined investment service with structured information and accountable records.

**Experience:** Marketplace information model → investor checklist → ownership/title record flow → investment lifecycle table → governance and disclosures → risk notice.

**Strengths**
- Strongest institutional and financial-services character.
- Clear, scannable information architecture for costs, title, valuation and investor rights.
- Makes governance and operational accountability part of the core page.

**Trade-offs**
- More formal and less emotionally property-led.
- Needs careful editorial imagery and real asset evidence deeper in the marketplace to avoid feeling like a policy portal.

**Best when:** Investor confidence, record clarity and governance are the highest homepage priorities.

## Concept 02 — Property Dossier

**URL:** `/design-prototypes/02-property-dossier.html`

**Strategic idea:** Treat each investment as a property dossier, not a promotional listing card.

**Experience:** Property-led opening → asset and title information → ownership model explanation → evidence index → lifecycle timeline → responsible entities and policies → risk.

**Strengths**
- Makes the underlying property tangible and central.
- Strongest editorial quality and property-document relationship.
- Shows how evidence should sit beside the claims it supports.

**Trade-offs**
- Marketplace discovery/filtering is less prominent.
- Requires high-quality, authentic property photography and reliable document data to sustain the experience.

**Best when:** Renxt wants to differentiate through asset transparency and property research quality.

## Concept 03 — Market Desk

**URL:** `/design-prototypes/03-market-desk.html`

**Strategic idea:** Make the homepage feel like the entry point to an investor research workspace.

**Experience:** Search-led introduction → visible filters → structured opportunity records → research dimensions → investor workflow → trust centre → risk.

**Strengths**
- Most immediately useful for repeat discovery and comparison.
- Strong marketplace orientation; avoids the feel of a conventional corporate landing page.
- Creates a natural bridge to the property detail and investor workspace.

**Trade-offs**
- Requires structured live inventory and consistent listing metadata.
- Can feel sparse before the marketplace has enough approved properties.
- Needs careful mobile simplification of filters and data rows.

**Best when:** Renxt's marketplace will have a meaningful supply of approved properties at launch.

## Current recommendation

**Recommended starting point: Concept 01 (Investor Ledger), with selective property-led storytelling from Concept 02.**

Reason: Renxt is asking visitors to assess a high-value investment. The homepage should establish the quality of information, legal/ownership clarity and accountability before encouraging exploration. Concept 01 is the strongest trust architecture; Concept 02 provides the necessary property context and editorial character. Concept 03 is compelling as the dedicated `/properties` marketplace experience, even if it is not the final homepage.

This is a design recommendation, not a selection on the user's behalf.

## Prototype limitations and publication controls

- Property photography is illustrative and explicitly labelled; it does not depict a Renxt listing.
- No invented prices, yields, returns, performance, investor counts, testimonials, property names or live inventory are used.
- Search and navigation are demonstrations only. No backend, payment, KYC, token issuance, custody or transaction verification is connected.
- PRYPCO Mint is used as the reference for the user-confirmed product model and disclosure architecture. The exact Renxt legal relationship and use of provider/entity names must be mapped to executed agreements and counsel-approved public wording.
- The prototype is not an offer, solicitation, or legal disclosure.

## Next step

User reviews all three complete prototypes and selects one direction or a hybrid. Refine that selection and obtain final design approval. Then design the property detail page before implementing the approved public design system in Next.js.


## 21 December 2026 — User critique and refined direction (not approved)

### User feedback
The user selected a hybrid: Investor Ledger as the structural base, Property Dossier storytelling, and Market Desk discovery patterns. The user specifically liked Market Desk's 01 / Explore section, but rejected all three prior concepts as basic, conventional and lacking creative thought. The prior concepts are rejected as a homepage visual direction and must not be implemented.

### Reference research inspected
- One Page Love: https://onepagelove.com/ — curated websites, sections and typefaces; emphasizes giving design agents actual website references.
- Minimal Gallery AI: https://minimal.gallery/tag/ai/ — current AI-tagged product, design and experimental sites.
- Minimal Gallery Finance: https://minimal.gallery/tag/finance/ — finance examples including Old Tom Capital.
- Minimal Gallery Real Estate: https://minimal.gallery/tag/real-estate/ — property and architecture examples.
- Awwwards AI Powered Web Projects: https://www.awwwards.com/awwwards/collections/ai-powered-web-projects/ — 15 projects; many are experimental interactions, not direct finance UX references.
- Framer AI Gallery: https://www.framer.com/community/gallery/categories/ai/ — product pages and product-demonstration patterns, including Petra Labs.
- Framer RealFrame: https://www.framer.com/marketplace/templates/realframe/ — editorial property-investment presentation.
- Seven52 Equity case study: https://seven52.agency/case-studies/equity-real-estate — investor-oriented property discovery and information architecture.

Useful principles: demonstrate the product interface rather than only describing it; make discovery expose meaningful filters and research metadata; use architectural photography, plans and annotations to explain property; build financial trust through sources, dates, roles, terms, evidence and risk information; use motion to connect filters, images, dossier tabs and evidence, not as decoration.

### Proposed direction: Renxt Investment Atlas
Status: design proposal for refinement and final approval only. Not approved and not implemented.

The homepage should feel like an investment research instrument with the visual character of an architectural publication. Market Desk's Explore canvas becomes the primary homepage experience.

Page architecture:
1. Asymmetric editorial masthead with a large approved architectural image, slim vertical section index, clear investor proposition and one primary action. Avoid a centered headline with paired buttons.
2. 01 / Explore: expansive research canvas, not a card grid. Compact filter rail for property type, location, status and available evidence; large active property image/architectural view; persistent dossier panel with Asset, Ownership, Terms and Documents tabs. Image annotations reveal asset facts only when supported by real listing data. Empty/illustrative states are explicit until live approved inventory exists.
3. 02 / Read the asset: full-width editorial property story with architectural image, floorplan/elevation/diagram and marginal annotations. Claims sit beside source/date labels and evidence links.
4. 03 / Understand ownership: one precise diagram separating property, registered ownership record and tokenised record. Use only counsel-approved Renxt terminology.
5. 04 / Follow the investment: lifecycle rail showing actual stages and responsible parties; avoid a generic three-card process.
6. 05 / Inspect accountability: structured responsibility register with links to disclosures. No partner logo strip or implied endorsement.
7. 06 / Read before deciding: fees, risks, restrictions, income/distribution basis and exit conditions as an editorial disclosure index, not a generic FAQ grid.
8. Closing: restrained architectural image and one route back to the marketplace. Owner/agent path remains secondary.

Visual signature:
- Retain approved Pine/Ink/Paper/Chalk/Sage palette and Inter family during refinement.
- Create distinction through scale, weight, line length, labels and composition rather than an unapproved typeface.
- Architectural grid, section numbers, fine measurement lines, document annotations, cropped photography, offset panels and a consistent left-edge index.
- Flat tactile surfaces, thin rules and restrained corners. No glassmorphism, glow, purple/blue gradients, generic 3D or floating blobs.
- Use authentic licensed property imagery supplied/approved by Renxt. Until then, label all visual stand-ins and never imply they are active listings.
- Mobile becomes a focused search-and-dossier flow, not a compressed desktop sidebar.

Anti-slop audit of the previous concepts:
- High: repeated section heading + explanatory paragraph + cards/table composition; too close to a generic landing-page template.
- High: generic property imagery and repeated rectangular listing panels; no recognisable Renxt-specific visual language.
- High: provider table used as a generic trust section instead of an inspectable accountability experience.
- High: weak relationship between homepage storytelling and the property discovery product.
- Medium: section numbers/eyebrows used decoratively rather than as meaningful information architecture.
- High: exploratory generated images contained unsupported provider relationships, sample financial metrics and implied legal claims. Those images are rejected and not approved for use.

Design-system conflict: AGENTS section 30(E) asks for a distinctive headline font test, while section 31.2 locks Inter as the sole type family. This refinement preserves the later explicit Inter lock and explores typography through hierarchy and composition only.

Approval boundary: this is a written design proposal only. No application code, production component, route, backend or integration is changed. The user must approve the refined visual design before implementation.
