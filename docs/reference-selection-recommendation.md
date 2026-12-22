# Renxt — Public Website Reference Selection Recommendation

**Date:** 22 December 2026  
**Branch:** `feature-gpt`  
**Status:** Research recommendation only — not a design approval, not an implementation brief, and not permission to change the approved brand system.  
**Prepared for:** Stakeholder discussion.

## Executive decision

**Recommend Stake as the primary UX reference for Renxt's property marketplace and property-detail journey. Do not copy Stake's entire homepage or brand system.**

Use three references for three distinct jobs:

1. **Stake — primary marketplace reference.** Study the property-first discovery surface, listing information hierarchy, investment lifecycle, and the way fees and exit constraints connect to the property journey.
2. **PRYPCO Mint — primary token/product-explanation reference.** Study how property-level terms, token/ownership concepts, documents and legal disclosures are explained. This is the required product/legal research reference under `agent.md`, but its legal model is not evidence of Renxt's model.
3. **SmartCrowd — supporting fees and risk reference.** Study how costs, risk and the lifecycle are separated into readable, findable explanations. Its legal and commercial model is not transferable.

This is a reference stack, not a proposal to combine three brands. Stake should be the one visible website that stakeholders can open as the main UX benchmark. PRYPCO Mint and SmartCrowd are supporting research references for specific information problems.

## Why Stake is the strongest single reference

The live Stake Properties page is the closest public-facing analogue to Renxt's investor marketplace: it makes property discovery a first-class destination and presents a recognisable browse → invest → earn → sell lifecycle. Its property marketplace and detail journey are more relevant than a generic fintech landing page or an AI showcase.

Useful patterns to inspect:
- A real property is the centre of the discovery experience, rather than a generic abstract product illustration.
- The user can understand the sequence from discovery to later lifecycle stages.
- Property details, fees and risk information have dedicated destinations and can be linked to the point of decision.
- The site distinguishes investment lifecycle and exit constraints rather than treating a property card as the whole decision.

**Important limitation:** Stake's fractional-property product gives investors shares in an SPV that owns the property; its own risk disclosure says investors do not directly own the property. Renxt's contractual/token model is not confirmed. Stake is therefore a UX and information-architecture reference only. Never transfer Stake's SPV/share terminology, DFSA status, returns, minimums, fee rates, holding periods, exit windows, custody, property management or investor claims to Renxt.

## What the Claude approval note gets right

The attached note is directionally strong in four areas:
- Make the property and its investment facts the main subject, not a generic headline plus feature-card template.
- Put fees and the mechanics of the investment journey where users can find them before making a decision.
- Explain downside, income, resale and valuation risks plainly.
- Do not manufacture trust: company identity, licence, custody and ownership claims appear only when Renxt can substantiate them.

Its proposed homepage sequence — property, money movement, costs, risks, operator and short FAQs — is a useful stakeholder discussion outline, but it is not yet a safe final Renxt homepage specification. In particular, Renxt must not present one "open property" or show a price, minimum, fee, lock-in or CTA until an actual approved offer and those terms exist. If there is no approved inventory, show an honest empty/pre-launch state, not a fabricated showcase.

The note's recognition test ("would the page still feel like Renxt without the logo?") is useful. The answer should come from Renxt's own information hierarchy, contractual clarity, editorial restraint and evidence treatment — not from copying Stake's distinctive visual identity.

## What I would approve — and what I would not

### Approve as the research direction
- Stake as the main marketplace/property-detail UX reference.
- PRYPCO Mint for token-specific education and legal disclosure research.
- SmartCrowd for the presentation of fees, costs, risk and investment lifecycle.
- A property-led, evidence-first, decision-supporting page hierarchy.

### Do not approve as-is
- None of the earlier three concepts should be treated as stakeholder-ready on the evidence in the Claude note: the note identifies missing authentic property photography, missing operator/company proof, weak property-first hierarchy, made-up listings, overly pitch-like dark panels, and missing mobile/full-page coverage. This is consistent with the user's rejection history and the current clean-room rule.
- Do not replicate Stake's exact homepage. It includes promotional averages, projections, testimonials, app pushes and operating claims that are Stake-specific and inappropriate for Renxt without equivalent verified evidence.
- Do not copy the Claude note's single-property hero literally until Renxt has one real, approved offer with approved data and photography.
- Do not replace the approved Territory A brand system with Schibsted Grotesk / Inter or a new palette without a separate brand approval. The approved system is Inter / Inter Display, Pine `#244B40` as the primary action, Ink `#172723`, Paper `#F5F3EC`, and Clay `#82442F` as a limited accent. Clay is already in the palette, but the brand guidelines assign primary actions to Pine; changing the primary CTA to Clay is a brand-system change, not an automatic improvement.

## Recommended Renxt design translation

| Page / task | Reference to study | Renxt translation |
|---|---|---|
| Home | Stake property-led discovery; Renxt's approved Property Anatomy direction | Lead with the actual property/offer only when real and approved. Keep the approved Property Anatomy concept unless stakeholders explicitly approve a replacement. With no inventory, use an honest no-listings state. |
| Properties | Stake marketplace | Use property-first discovery, restrained filters and comparable listing facts. Only show statuses, values and metrics backed by approved data. |
| Property detail | Stake property page + PRYPCO Mint document visibility | Separate the underlying asset, contractual interest, offer terms, evidence, fees, risks and next action. No invest CTA while instrument/rights/terms are unresolved. |
| Investment model | PRYPCO Mint explanation patterns | Explain Renxt's actual instrument only after legal/product approval. Never use another provider's token or title language as Renxt's. |
| Trust / risk | Stake and SmartCrowd risk disclosures | State what Renxt checks, what it does not check, sources/dates and known limitations. Do not claim licences, custody, title assurance or safeguards without proof. |
| Fees | Stake and SmartCrowd fee pages | Show entry, ongoing, property/third-party and exit cost categories only when Renxt's own schedule is approved. No competitor rates. |
| How it works | Stake lifecycle, constrained by Renxt's confirmed public workflow | Explain submission → Renxt review → approved publication → investor review. Do not imply that investment execution, earnings or resale are already operating. |

## Visual system recommendation

Retain the approved Renxt identity:
- **Typography:** Inter Display for display/headlines and Inter for body and numbers. The Claude note's Schibsted Grotesk suggestion is a possible future exploration, not an approved change.
- **Colour:** Pine / Ink / Paper / Chalk with Sage and Clay used sparingly. Pine remains the primary action colour; Clay is an accent.
- **Composition:** editorial, property-led and asymmetrical where it improves reading; use clear alignment and restrained dividers instead of repeated three-card grids.
- **Photography:** actual, approved property photography with a documentary/editorial treatment. Until supplied and rights-cleared, retain the image frame with a labelled non-production placeholder.
- **Data:** readable tabular numbers; every financial figure carries its unit, definition, source, date and classification.
- **Mobile:** design a deliberate stacked reading order; never treat desktop screenshot reduction as mobile design.

The existing V1.0 wireframe board remains the approved visual baseline until a new design is explicitly selected and finally approved. This research does not revoke the previously approved Property Anatomy / Property Discovery decisions.

## Section 30 research and skills check

| Source / skill | What was checked | Recommendation for Renxt |
|---|---|---|
| One Page Love | Design inspiration directory | Use selectively for editorial composition and typography; no AI showcase is a stronger product reference than Stake. |
| Minimal Gallery AI | Current AI-site gallery | Useful for visual craft and layout ideas, but most entries are not investment marketplaces. Do not let gallery trends set the product hierarchy. |
| Awwwards AI-powered projects | Inspiration collection referenced in AGENTS.md | Treat as interaction/craft inspiration only; experimental AI effects do not solve Renxt's trust and due-diligence needs. |
| Framer AI gallery | AI template and product-story patterns | Useful for clear product explanation; templates are not a substitute for a real property/investment information architecture. |
| `variant` local skill | Read | Appropriate when exploring one active component along a declared axis; do not build a variant harness for a reference-selection decision. |
| `better-layout` local skill | Read | Apply clear grouping, aligned edges, one primary action per view, and responsive structure. |
| `better-typography` local skill | Read | Preserve readable financial numerals, type scale, line length and deliberate wrapping. |
| `better-writing` local skill | Read | Use concrete customer language, name actions and recovery paths, and avoid generic claims. |
| `interface-review` / `better-interface` local skills | Read | Use for change-scoped and rendered interface review once there is an actual implementation to inspect. |
| Taste Skill | Reviewed public documentation | Its browser checks at desktop/tablet/mobile widths are relevant to QA. Do not install it or its dependencies during this research/cleanup stage. It requires a browser runtime; confirm tool availability before relying on it. |
| AI for UI skills | Reviewed current catalogue and Apple Design page | UI Research, Design Engineering, Prototyping and restrained motion principles are useful later. No new skill/package installation is authorised. |
| Transitions.dev | Reviewed card-resize and motion library documentation | Card resize/skeleton transitions are optional interaction tools only where a real state change benefits. Not needed for static reference selection. |
| Libraries.dev / Border Beam | Reviewed documentation | Border Beam is explicitly not recommended for static emphasis or many repeated listing rows. It adds decoration without improving investor comprehension; do not use on Renxt listing cards. |
| Stageshow | Not adopted | No product UI demo needs to be showcased in this research deliverable. Revisit only if a real product-screen story is approved. |

## Branch and project integrity

- Current working branch: `feature-gpt`, HEAD `b5bdb187c91a014ce592659e8a1dc642cf728118`.
- Compared with `stage`: `feature-gpt` is **67 commits ahead and 0 commits behind**; its merge base is the current `stage` HEAD `36659f5c6858cc097c64fc68b8ec07a014ed5005`. There is no branch drift requiring a merge or rebase.
- Other branches present: `design/renxt-investor-platform-system`, `feat/investor-discovery-homepage`, `feature/homepage-investor-trust-refresh`, plus protected working branches `stage`, `main` and `live`. Their existence does not alter the active branch. They have not been merged, deleted or modified.
- Keep work on `feature-gpt`. Do not merge, delete, reset, rebase or switch branches without an explicit instruction.
- No code, route, style, package or deployment changes are part of this research recommendation.

## Evidence and limitations

Public pages and documentation reviewed on 22 December 2026:
- Stake Properties marketplace: https://getstake.com/properties
- Stake key risks: https://getstake.com/legal/key-risks/properties
- Stake fee schedule: https://help.getstake.com/en/articles/6768318-what-are-stake-s-fees
- PRYPCO Mint terms: https://prypco.com/mint/terms-and-conditions
- PRYPCO Mint investor help: https://help.prypco.com/mint/en/articles/13627737-how-to-invest-in-tokenized-real-estate-on-prypco-mint
- SmartCrowd investment structure: https://www.smartcrowd.ae/smartcrowd-investments-structure/
- SmartCrowd fees: https://www.smartcrowd.ae/smartcrowd-investment-fees-and-costs/
- SmartCrowd key risks: https://www.smartcrowd.ae/key-risks/
- Minimal Gallery AI: https://minimal.gallery/tag/ai/
- Taste Skill: https://www.tasteskill.dev/
- AI for UI: https://aiforui.dev/skills
- Transitions.dev: https://transitions.dev/
- Libraries.dev: https://libraries.dev/

Research was based on public pages/searchable content, not a formal legal comparison or a complete manual screenshot audit of every responsive state. Competitor claims remain their own claims. Stake's public pages contain repeated content and promotional metrics; use only the observed information architecture and not its unsupported-for-Renxt content.

## Approval requested

Approve or reject the following as a single reference strategy before a new visual exploration is commissioned:

**Stake is the primary UX reference for Renxt's marketplace and property detail; PRYPCO Mint is the token/legal explanation reference; SmartCrowd is the fees/risk reference. The approved Renxt brand system and previously approved Property Anatomy direction remain intact unless separately changed.**

Once this reference strategy is approved, the next design task should be a new homepage exploration: three materially different, property-led compositions for the same Renxt facts and empty-inventory reality, shown at desktop and mobile, with one recommended direction. No implementation before the final visual approval.
