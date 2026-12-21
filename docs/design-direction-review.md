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
