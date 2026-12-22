# Renxt — Public Website Structural Wireframe Blueprint

**Date:** 22 December 2026  
**Branch:** feature-gpt  
**Status:** Structural wireframe specification for review; not a visual design approval or implementation instruction.  
**Scope:** Public investor-facing website only. Owner/agent property submission remains a secondary pathway.  
**Sources:** Approved public sitemap (Section 20), public copy master (Section 15), public content/data requirements (Sections 1–11), approved brand strategy/guidelines, existing homepage hero audit and the user-approved screenshot-derived data clarification.

## 1. Purpose and constraints

This document turns the approved public route plan and content requirements into a low-fidelity page structure. It describes content order, information groups, navigation and essential states without prescribing new visual styling.

- Preserve the approved Renxt identity, Territory A — Clarity before commitment, existing design tokens and editorial character.
- Preserve the already approved homepage hero direction and the approved Property Discovery hybrid / “02 — The Property Anatomy” decision. Do not use the supplied listing-preview screenshot as visual inspiration.
- Investor discovery remains the primary public journey. Property submission is secondary.
- Property and offer are separate data objects. The public UI must not imply a unit/token is direct title ownership.
- Do not display unapproved values, fake inventory, unsupported metrics, stale availability or disconnected actions.
- The blueprint does not authorise code changes. Visual concepts and implementation remain subject to the section-by-section approval gates in root AGENTS.md.

## 2. Global public shell

### Header
1. Renxt primary logo.
2. Primary navigation: Properties; How it works; Investment model; Trust.
3. Utility navigation: FAQs; Contact.
4. Primary action: Explore properties.
5. Secondary owner/agent route: List your property.
6. Sign in only if the account route is part of the approved launch navigation and its destination is working. Do not imply account services are connected if they are not.

### Footer
- Explore: Properties, How it works, Investment model.
- Understand: Trust, FAQs.
- Company: Contact.
- Owners/agents: List your property.
- Legal: Terms, Privacy, Risk Disclosure.
- No mobile-app store badges, portfolio claims or live transaction verification CTA until verified.

### Global content rules
- One H1 per route; clear page purpose and primary action.
- Important financial values always carry currency/unit, definition, source, date and classification.
- Every control has a real destination or an explicit unavailable state.
- Public property information and offer information are visually and semantically distinct.
- Status is always communicated with text, not colour alone.

## 3. Home — /

**Primary job:** Explain Renxt's public proposition and move investors into property discovery.

**Structure**
1. Approved hero — retain the approved “Property Anatomy” direction, headline/CTA hierarchy and illustrative-only visual disclaimer. Primary CTA: Explore properties. Secondary: How it works.
2. Approved Property Discovery hybrid — search/browse entry and property categories backed by available inventory. Add primary/secondary marketplace controls only if secondary-market capability is approved and available.
3. Understand the interest — show the property, contractual interest, financial information and documents as distinct decision topics. Retain the approved Property Anatomy concept.
4. How Renxt works — submission → Renxt review → approved publication → investor review. Do not imply a connected investment execution journey.
5. Transaction ID — show only a non-functional preview notice while authoritative lookup is disconnected; do not accept an ID that appears to verify a record.
6. Choose your route — investor route first; owners/agents second.
7. FAQs — a short selection with link to full FAQ page.
8. Closing CTA — Explore properties; secondary List your property.
9. Footer.

**Home states**
- Inventory available: render approved listing preview(s) only.
- No inventory: explicit empty message; no fabricated sample property.
- Search service unavailable: disable search or show a clear service-unavailable message.
- Transaction lookup disconnected: no functional form or clearly marked preview only.

**Responsive order**
- Hero proposition and actions first.
- Property discovery controls and listings next.
- Information sections become a single readable sequence.
- No essential facts hidden in hover-only interactions.

## 4. Properties — /properties

**Primary job:** Find and compare approved public opportunities.

**Structure**
1. Page title and concise intro.
2. Search by property name/reference or approved location.
3. Filter row/drawer: location, asset type, public offer status, marketplace type only if supported. Amount/unit filters only when terms are comparable and approved.
4. Sort control: recently published (only with reliable timestamps); name A–Z.
5. Results count only when backed by actual result data.
6. Listing results.
7. Pagination or load-more only if the data service supports it.
8. Clear empty/error state and contact/help path.

**Listing item data order**
- Property image (licensed, approved).
- Property title and public reference.
- Location and asset type.
- Short description.
- Marketplace type, only when meaningful and approved.
- Public offer status.
- Unit price and currency only with approved unit definition.
- Total units / available units only when reliable and timestamped.
- Financial performance only as a fully defined measure, not a generic return badge.
- Updated date.
- CTA: View property.

**States**
- Loading; results; no inventory; no filter matches; unavailable/error; closed/withdrawn listing.
- Internal statuses (draft, submitted, under review, changes requested, rejected) never appear publicly.

## 5. Property detail — /properties/[propertySlug]

**Primary job:** Help an investor understand the asset, the offer and the evidence before proceeding.

**Structure**
1. Breadcrumb and property identity: title, reference, location, asset type, publication status, last updated.
2. Property overview: approved facts, licensed gallery and summary.
3. Offer summary panel: marketplace type, offer status, unit label/definition, unit price/currency, total units and available units with timestamp when available.
4. “What this interest represents”: instrument, issuer/obligor, title holder, parties, rights, limitations, register/custody and governing law. If unresolved, show a neutral pending-details state and no invest CTA.
5. Financial terms: target, minimum, fees, costs, distribution policy, holding term and exit/transfer conditions only when approved.
6. Performance/evidence: distinct gross/net yield and historical/projected return sections with calculation basis, period, source, date and status. Suppress unsupported metrics.
7. Valuation and supporting evidence: amount, date, valuer, methodology and report access where approved.
8. Documents: title/type, issuer/author, date, version and public access. No private/KYC/bank/internal records.
9. Risks and limitations: plain-language summary and formal risk disclosure link.
10. Next step: only a working and approved action. Otherwise explain that investment details or next steps are not available yet.
11. Questions/contact.

**Data states**
- Missing contractual facts: suppress the invest action and show pending-details wording.
- Missing unit price/definition: do not show a bare number.
- Stale available-unit feed: suppress availability.
- Missing performance source/methodology: suppress the percentage.
- No public documents: explicit empty state.
- Closed offer: show closed status; do not imply further allocation is available.

## 6. How it works — /how-it-works

**Primary job:** Explain the public listing lifecycle without overstating downstream services.

**Structure**
1. Page intro.
2. Four-step process: property submission; Renxt review; approved publication; investor review.
3. What publication approval means and does not mean.
4. What an investor can inspect on a property detail page.
5. What happens next: conditional explanation only after actual investment journey is approved.
6. Owner/agent secondary CTA.
7. Investor discovery CTA.

## 7. Investment model — /investment-model

**Primary job:** Explain the legal/economic nature of the interest before an investor considers commitment.

**Structure**
1. Neutral page intro.
2. What the interest represents: instrument, parties, issuer/obligor and title holder.
3. What a unit/token records and what it does not represent.
4. How an offering is priced and allocated.
5. Fees and total cost.
6. Income/distribution calculation and timing.
7. Holding period, transfer and exit.
8. Eligibility and risk.
9. Source documents and date.
10. CTA to browse opportunities.

**Pending state:** If the legal instrument and rights are not approved, keep this page as a neutral explainer with a visible “structure details being finalised” statement. Do not use competitor terms as Renxt terms.

## 8. Trust — /trust

**Primary job:** Explain the source and limits of property information and Renxt's publication review.

**Structure**
1. Page intro.
2. What Renxt publication review checks.
3. What it does not confirm.
4. Source and date conventions for property facts and financial measures.
5. Independent reports and document evidence.
6. Transaction record boundaries; public lookup remains conditional.
7. Privacy boundary: what must never be public.
8. Links to risk disclosure and property discovery.

## 9. Supporting public routes

### FAQs
- Categories: Renxt/marketplace; property information; contractual interest; fees/income/risks; eligibility/process; transaction records/privacy; owners/agents; support.
- Answers must match approved source documents and page copy.

### Contact
- Verified monitored channel or connected form only.
- If a form is connected: name, email, subject, optional property reference, message and counsel-approved consent/privacy text.
- Real sending, success and failure states only.

### Legal
- Terms, Privacy and Risk Disclosure use counsel-approved content for the actual entity and jurisdictions.
- No generic pseudo-legal placeholder presented as final legal advice.

### List your property
- Secondary route.
- Explain eligible submitters, required information/documents, review outcomes and limitations.
- Submission CTA only if the intake flow is connected; otherwise route to a verified monitored contact channel.

## 10. Primary public journey and handoff

`Home → Properties → Property detail → Investment model / Trust / Documents / Risks → approved next action`

At every step, the visitor should know:
- Which property is being discussed.
- Which offer is being discussed.
- What one unit represents.
- Which facts are sourced and dated.
- Which terms are approved versus pending.
- Whether the next action is genuinely available.

## 11. Approval and implementation gates

1. Review this structural blueprint for page hierarchy and content completeness.
2. For any new/redesigned section, present three materially different visual directions when required by root AGENTS.md.
3. Recommend one direction with trade-offs; wait for selection.
4. Refine the selected direction; wait for explicit final approval.
5. Implement only the approved section and run the relevant responsive/interaction QA.
6. Do not begin the next section until the current section is approved and complete.

**Current result:** The public website structural blueprint is ready for review. No visual design or code has been changed by this document.


## 12. V1.0 implementation approval — 22 December 2026

The user approved this V1.0 page structure as the public website implementation baseline. The Home thumbnail depicts only the hero; complete the homepage beyond it with the investor-first content sequence in this document. Implement the nine public routes and gated legal routes. Preserve Renxt identity and approved Property Anatomy / Property Discovery decisions where consistent. The Dossier visual direction is rejected. Do not invent listings, terms, figures, services or legal approvals. Frontend implementation is authorised; deployment is not.
