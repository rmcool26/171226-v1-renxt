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


## Homepage design exploration — 22 December 2026

The reference strategy was approved by the user. Three materially different, desktop/mobile homepage directions have now been prepared as controlled mockups. They are explorations, not implementation approval.

### Option 01 — The Property Anatomy (recommended)
- Editorial split hero: clear investor-facing headline and supporting explanation on the left; a labelled, non-production architectural image frame on the right.
- A compact evidence navigation row: Property details, Investment terms, Fees and costs, Risks and limitations.
- An explicit no-inventory state and a short decision sequence: Review the asset → Read the terms → Understand the risks → Decide with context.
- Strength: most recognisably Renxt because it centres the asset and the investor's actual questions. It builds directly on the already approved Property Anatomy / Property Discovery direction and has the best balance of brand expression, product specificity and restraint.
- Trade-off: less immediately marketplace-like than Stake; the Properties route must provide the dedicated browsing experience.

### Option 02 — The Investment Journey
- A strong editorial statement paired with a structured decision-path panel.
- Four sequential information stages: The property, Your interest, The costs, The risks.
- A supporting explanation row and a clear unavailable-opportunity state.
- Strength: excellent for comprehension and trust; makes due diligence the organising principle.
- Trade-off: more educational than discoverable; it risks making the homepage feel like a process explainer rather than a property platform.

### Option 03 — The Discovery Desk
- Marketplace-first layout with visible property filters, a refinement rail and a large honest empty-state panel.
- Strength: most direct route into property discovery and closest to a conventional marketplace interaction model.
- Trade-off: the empty state dominates when there is no live inventory, and the filter-first structure can feel generic without a real portfolio. Better suited to the Properties page than the homepage.

### Senior design recommendation
**Recommend Option 01 — The Property Anatomy.** It extends the previously approved design decision instead of resetting it, makes the asset and the investor's interest the defining Renxt idea, and still provides direct access to fees, terms and risk. Option 02's decision-path sequence can be selectively reused below the hero or on the Investment Model / Trust pages. Option 03 should inform the Properties route, not lead the homepage.

### Section 30 anti-slop audit

| Issue / location | Severity | Replacement / decision |
|---|---|---|
| Generic hero CTA pair | Medium | Keep one primary action, “Explore properties”, and one quieter explanatory route only where the layout needs it. |
| Repeated four-item benefits strip | Medium | Option 01 replaces benefit clichés with four decision-relevant evidence destinations. |
| Generic three-card listing grid | High while inventory is absent | Do not render fake listing cards. Use a clear empty state until approved listings exist. |
| Stock/AI property imagery | High | Use a labelled neutral architectural placeholder in concept boards; replace only with approved, rights-cleared Renxt photography. |
| Token, yield, regulated, protected, income or exit claims | Critical | Excluded unless Renxt's legal model, operations and evidence are approved. Do not borrow claims from Stake or PRYPCO Mint. |
| Unclear difference from competitor | High | Anchor the experience in asset facts, the exact investor interest, fees, risks and source documents. |
| Repeated rounded cards / decoration | Medium | Use thin dividers, aligned editorial sections and restrained 3–6 px corners from the brand guidelines. |
| Typography novelty | Low / deferred | Keep Inter for body. A distinctive display face may be tested as a future visual variant only; no font change is approved in this round. |
| Mobile overflow | High | The concept boards were checked and mobile headings/body copy were rewrapped to fit the device frame. Final responsive behaviour still needs implementation QA after approval. |

### Design and skill use
- Project-local `better-layout`: used to define hierarchy, alignment, responsive order and section rhythm.
- `better-typography`: used for readable display/body hierarchy and concise mobile wrapping.
- `better-writing`: used for specific, factual customer language and the explicit unavailable-inventory message.
- `better-interface` and `interface-review`: used for the scoped critique and anti-slop review of the concepts.
- One Page Love and Minimal Gallery: reviewed for editorial composition and restraint, not copied as product references.
- Stake: used for property-first discovery and marketplace journey patterns.
- PRYPCO Mint: used only as a reference for the importance of property-specific documents and terms; no token/legal mechanics transferred.
- SmartCrowd: supporting reference for fee and risk discoverability.
- Transitions.dev, Libraries.dev / Border Beam, Stageshow, Taste Skill and AI for UI were checked at the research stage. No motion, beam, skeleton, demo-showcase or added dependency is justified for these static homepage concepts. No new skills/packages were installed.

### Content and asset constraints
- No Renxt property, property address, price, investment minimum, yield, holding period, status, performance, company credentials, regulatory claims or testimonial is supplied by these concepts.
- The architectural visual is a diagrammatic placeholder, not an actual property photograph.
- No legal instrument, ownership chain, custody arrangement, distribution mechanism, liquidity promise or transaction service is assumed.
- The concepts do not authorise live investment execution or a promise of an operating service.

### Approval gate
Choose one direction or request a refinement. No application code, routes, styles, packages, backend or deployment have been changed. Implementation remains blocked until the user approves the final visual direction.


## Senior design review of the three homepage concepts — 22 December 2026

### Decision
The three concept boards are useful direction studies, but **none is approved as stakeholder-ready artwork**. Their fidelity is too schematic to represent a finished agency-level homepage proposal. Do not treat the user's earlier viewing of the boards as approval.

The primary external UX benchmark remains **Stake** for the public homepage/property-discovery journey. Use **PRYPCO Mint** as the category/product-information reference and **SmartCrowd** for fees and risk information. This recommendation is supported by the existing UAE reference comparison and the fresh review of Stake's public marketplace and risk/fee information, PRYPCO Mint's published investor flow/terms, and SmartCrowd's public risk/fee material on 22 December 2026.

### What the prior boards do and do not prove
- Property Anatomy is the strongest strategic direction because it builds on the previously approved Property Anatomy / Property Discovery decision and makes the asset and investor decision central. However, its current visual execution is a wireframe-like mockup, not a sufficiently art-directed stakeholder design.
- Investment Journey communicates due diligence clearly, but it leans toward an explainer/process page and does not make property discovery feel like the primary product task.
- Discovery Desk gives the clearest marketplace signal, but its filter-first empty state makes the homepage feel like a blank search product when Renxt has no approved live inventory. Retain its marketplace mechanics for /properties, not as the homepage's dominant composition.

### Senior design direction
Develop a **Renxt-specific, Stake-informed Property Anatomy homepage**. Do not reproduce Stake's page, typography, palette, card styling, copy, metrics or commercial claims. Preserve the approved Renxt Territory A identity and Inter / Inter Display, Pine primary actions, Ink/Paper palette and the existing approved Property Anatomy decision.

The homepage should read as a premium editorial investment product, not a generic fintech template:
1. A strong, asymmetric property-led hero with authentic approved architectural photography when supplied. Until then, use a clearly labelled non-production image frame; do not fabricate a listing.
2. A compact, purposeful route into Properties and the evidence investors need to inspect. Do not use a generic benefits strip or decorative feature-card grid.
3. A property/interest explanation that distinguishes the underlying asset from the contractual interest. The precise rights and legal instrument remain unconfirmed, so do not state them as facts.
4. Fees, risks and supporting documents presented as substantive decision information, not buried trust slogans. Actual values/terms remain omitted until approved.
5. A concise investor journey grounded in the known Renxt workflow, with owner/agent listing secondary.
6. A clear no-approved-opportunities state while inventory is unavailable. No invented featured property, price, yield, token minimum or urgency.
7. A deliberate mobile composition with its own hierarchy, not a scaled desktop layout.

### Anti-slop rejection list
- No centred generic hero + two equal buttons + three feature cards + logo strip + FAQ + final CTA template.
- No purple/blue gradient, glass panels, blobs, floating 3D, emoji/sparkle decoration, gratuitous animation or border-beam effects.
- No stock/AI imagery presented as a Renxt asset; no CSS illustration in place of the approved photographic image frame.
- No generic "invest with confidence" or interchangeable fintech claims. Every section must answer an investor question.
- Do not change the approved palette or font system in this round. A display-font experiment may be proposed separately, not silently adopted.

### Page plan before visual refinement
Hero / investor proposition → Property Discovery (honest unavailable state until inventory is approved) → What the investor is evaluating (asset vs contractual interest; carefully caveated) → Evidence, fees and risks → How Renxt's confirmed public workflow works → Transaction ID lookup only if the authoritative service exists, otherwise a clearly gated explanation → Secondary owner/agent route → concise FAQs → closing route to Properties. Review this sequence against the approved full-page baseline before final design; do not add repetitive filler sections.

### Research and skills audit
- Stake Properties and its key-risk/fee material: reviewed for property discovery, lifecycle communication, risk and fee discoverability. Its SPV/share model, fee schedule, returns, holding periods, exit windows and regulatory claims are not Renxt facts.
- PRYPCO Mint investor help and terms: reviewed for the depth of property-level facts, documents and product/legal explanation expected in this category. Its direct ownership, DLD token issuance, custody, VARA permissions, eligibility, payment and minimum-investment details are not Renxt facts.
- SmartCrowd public fee and risk material: reviewed for separating fee stages and surfacing investment risks. Its SPV, DFSA, rates and performance claims are not Renxt facts.
- One Page Love, Minimal Gallery AI, Awwwards AI collection and Framer AI gallery: inspiration sources only. They can inform composition and craft; they are not more relevant product benchmarks than the UAE investment platforms. No AI-gallery example is selected as the site to replicate.
- Project-local better-layout, better-typography, better-writing, variant and interface-review guidance: apply to the next visual refinement. The prior exploration already checked the relevant local layout/typography/writing/interface-review skills.
- Transitions.dev, Libraries.dev/Border Beam, Stageshow, Taste Skill and AI for UI were reviewed in the prior research pass. No added library, animation or dependency is justified for a static homepage concept. No new package or skill installation is authorised.

### Approval status and next step
This is a design-lead recommendation, not final visual approval. The earlier three boards are not stakeholder-ready. Next authorised work is to produce a more art-directed desktop and mobile homepage proposal based on the Property Anatomy direction and Stake's marketplace information hierarchy, retaining Renxt's identity and factual constraints. Present the refined visual for stakeholder review and wait for explicit final approval before implementation.

### Fresh public sources reviewed 22 December 2026
- Stake Properties: https://getstake.com/properties
- Stake key risks: https://getstake.com/legal/key-risks/properties
- Stake fee information: https://help.getstake.com/en/articles/6768318-what-are-stake-s-fees
- PRYPCO Mint investor journey: https://help.prypco.com/mint/en/articles/13627737-how-to-invest-in-tokenized-real-estate-on-prypco-mint
- PRYPCO Mint terms: https://prypco.com/mint/terms-and-conditions
- SmartCrowd key risks: https://www.smartcrowd.ae/key-risks/
- SmartCrowd fee information: https://help-center.smartcrowd.ae/en/articles/7990467-what-are-smartcrowd-fees
- Minimal Gallery AI: https://minimal.gallery/tag/ai/
- Framer AI gallery: https://www.framer.com/community/gallery/categories/ai/
