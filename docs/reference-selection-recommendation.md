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

---

## 8. Fresh reference review and design-lead decision — 22 December 2026

**Trigger:** The user requested a candid comparison of the Xapo-inspired implementation, a fresh review of AGENTS.md Section 30, and one decisive website recommendation for stakeholder design approval.

### 8.1 Verdict on the previous Xapo adaptation

The deployed Renxt homepage is **not a replica of Xapo Bank** and should not be presented as one. The Vercel preview HTML was fetched directly and confirms:
- The hero contains an explicitly reserved photography area saying approved Renxt property photography will appear there.
- Property discovery is a no-approved-opportunities empty state.
- The main content is a compact in-page index, contractual-interest explanation, three review rows, four owner-to-investor workflow stages, a secondary owner pathway and a closing CTA.
- It does not reproduce Xapo's full narrative sequence of product stories, membership/service benefits, security narrative, institutional proof, membership conversion, testimonials, editorial content, support/newsletter and extensive footer.

Xapo's English homepage is a useful premium-finance art-direction reference: compact product navigation, proposition-led visual hero, distinct product stories, service/security content, proof, testimonials, editorial/support content and a detailed footer. It is not the best primary product benchmark for Renxt because it is a private bank, not a property-investment marketplace.

A rendered side-by-side browser screenshot comparison was not possible in the available environment. This review is based on the live reference page extraction and the deployed Renxt HTML response; it is not pixel-level screenshot QA.

### 8.2 Single primary website recommendation

**Recommend Stake as the single primary public website benchmark for the next Renxt homepage design proposal: https://getstake.com/**

Use the Stake Properties page as the closest reference for marketplace and property-detail structure: https://getstake.com/properties

Why this is the best single reference:
- Its central user is an investor evaluating real-estate opportunities, matching Renxt's primary audience.
- It leads with property investment rather than a general corporate story.
- It connects the investor lifecycle across browse, invest, earn and sell.
- It gives property imagery and property opportunities a prominent role.
- It provides dedicated sections for investment mechanics, discovery, property/fund categories, investor evidence, trust and risk.
- Its content hierarchy is more relevant to Renxt than a bank homepage or a generic AI landing-page gallery.

**Borrow:** investor-question order, property-led discovery, visual priority of the asset, a clear lifecycle explanation, property-level information architecture, and a visible route to trust/risk information.

**Do not borrow:** Stake's brand, green identity, copy, SPV/share model, DFSA/CMA status, investment returns, minimums, fees, holding periods, exit windows, property management, testimonials, user counts or operating claims. Stake's own terms describe investment through shares in a property-owning company; its risk material says investors do not directly own the property. Renxt's contractual token rights are not confirmed. Stake is a UX reference, not evidence of Renxt's legal or commercial model.

### 8.3 Supporting references and their exact jobs

1. **Xapo Bank — premium art direction only:** https://www.xapobank.com/en  
   Retain its disciplined premium-finance presentation as an art-direction influence: confident hero composition, purposeful visual alternation, considered negative space, bespoke imagery, clear content pacing and a substantial footer. Do not make Xapo the page-structure benchmark or translate its banking, membership, protection, credentials, testimonials or financial claims into Renxt content.

2. **PRYPCO Mint — required product/category research reference:** https://prypco.com/mint  
   Use its tokenisation education, buy/earn/sell explanation, property-level journey and document expectations as research inputs. The current public page also promotes gold, specific returns, DLD relationships, token ownership, marketplace trading and other product/legal claims. None of these should be presented as Renxt facts. Its help article describes the level of property detail and documents it makes available (listing price, valuation, token price/count, brochure, valuation report, whitepaper, investment memorandum and projections); these are PRYPCO-specific and must not be copied as a claim that Renxt already supplies them.

3. **SmartCrowd — fee and risk information design:** https://www.smartcrowd.ae/smartcrowd-investment-fees-and-costs/ and https://www.smartcrowd.ae/key-risks/  
   Study how it separates fees by investment stage and groups risk disclosures into readable topics such as variable income, valuation, liquidity, conflicts and legal interests. Do not reuse its rates, SPV/client-money model, DFSA statements or any other commercial/legal claims.

4. **One Page Love:** https://onepagelove.com/  
   Use as a craft source for purposeful section composition and typography, not as the product benchmark.

5. **Minimal Gallery AI:** https://minimal.gallery/tag/ai/  
   Use selectively for contemporary layout and presentation ideas. Prefer relevant finance/real-estate examples; reject visual novelty that does not clarify an investment decision.

6. **Awwwards AI-powered projects:** https://www.awwwards.com/awwwards/collections/ai-powered-web-projects/  
   Treat as experimental interaction/craft inspiration. The collection is not a marketplace or investment UX reference; do not use it to justify unnecessary animation or spectacle.

7. **Framer AI gallery:** https://www.framer.com/community/gallery/categories/ai/  
   Use for product explanation and demonstration patterns where an actual interface helps explain a capability. Avoid generic SaaS hero/card templates.

### 8.4 Homepage page plan before design

Each section has one investor question and one job. This is the proposed full-page sequence for the next visual proposal, not permission to implement:

| Order | Section | Investor question | Design and content direction |
|---|---|---|---|
| 1 | Investor proposition / hero | What is Renxt and what can I explore? | Asymmetric, property-led editorial hero. Use an approved Renxt asset if available; otherwise use a fully composed brand/editorial visual that does not pretend to be a live listing. One primary investor action. |
| 2 | Property discovery | What opportunities can I review now? | Treat discovery as a real marketplace surface. Only approved live listings may appear. If inventory is unavailable, build a designed pre-launch state with a clear next step—not empty card skeletons or “add property here” placeholders. |
| 3 | Property anatomy | What facts tell me what this asset is? | An editorial asset dossier: location, physical facts, condition/tenancy and valuation only where approved, with source/evidence labels. No fictional sample property or metrics. |
| 4 | Contractual interest | What does the token legally and economically represent? | Separate asset, contractual instrument, parties, rights and limitations. Publish only confirmed wording; do not imply direct title ownership. |
| 5 | Documents and due diligence | What evidence can I inspect? | A purposeful document/evidence layout with clear document names and status only when those documents exist and are approved. Do not create fake document downloads. |
| 6 | Fees, distributions and exit | What can I pay, receive and when can I exit? | A clear lifecycle cost/risk explanation. Exact amounts, frequency, holding period, transferability and exit terms remain withheld until approved. |
| 7 | Risk and limitations | What could go wrong? | Prominent, plain-language risk hierarchy; no generic “secure/safe/protected” claims or risk minimisation. |
| 8 | Renxt's confirmed process | What happens between submission and investor review? | Compact process narrative: submission, Renxt publication review, approved publication, investor assessment. Investor journey remains primary; owner submission is not the homepage's lead story. |
| 9 | Operator and support | Who is responsible and how do I get help? | Show only verified company identity, responsible parties, contact channels and evidence. No invented badges, licences, partner logos or metrics. |
| 10 | Learn / FAQs | Where can I resolve remaining questions? | Curated educational content and a short, useful FAQ only where answers are approved. Avoid filler and duplicated sections. |
| 11 | Closing investor action | What should I do next? | A single route to the marketplace or a relevant education page; do not repeat the same CTA in multiple decorative bands. |
| 12 | Footer | Where are the legal and company details? | Complete, well-structured navigation and legal destinations. Legal documents must be approved before production publication. |

### 8.5 Section 30 anti-slop audit of the current preview

| Location | Issue and why it weakens the page | Severity | Replacement |
|---|---|---|---|
| Hero visual | A labelled reserved-image frame is visibly unfinished and makes the page look like a wireframe. | Critical | A fully art-directed, rights-cleared architectural visual or an original editorial composition. Never imply it is an available property. |
| Hero copy | “Property investment, with the details in view” is broad and could fit many investment brands; the visual does not make Renxt's asset/contractual-interest distinction memorable. | High | Make the asset and the specific investor task the organising idea; test precise headline options in visual design. |
| In-page index | The four-number index adds navigation chrome without advancing the investor decision. | Medium | Remove it or replace it with a meaningful investor-context element. |
| Property discovery | The empty state is factually honest but has little visual or editorial value as a showcase section. | High | Design a complete pre-launch marketplace state with a strong explanation of publication review and a clear path to learn how opportunities are assessed. No fake property cards. |
| Contractual-interest panel | The three numbered rows are a generic repeated list and remain abstract. | High | Use a distinct asset-versus-contractual-interest diagram, with parties/rights/limitations only when approved. |
| Evidence rows | Three near-identical text rows create repetitive card/list rhythm and do not demonstrate a real document experience. | High | Show a differentiated evidence hierarchy and source/status treatment using only real approved material. |
| Process section | The four steps begin with owner submission and over-weight supply-side operations on an investor-first homepage. | High | Lead with investor discovery and review; keep owner submission as a secondary pathway. |
| Owner section | Appropriate as a secondary route, but its current presentation competes visually with the primary narrative. | Medium | Keep it concise and subordinate in the page hierarchy. |
| Closing CTA | Repeats the same Properties action without adding a new reason or decision. | Medium | Use one decisive final action and avoid repetitive CTA bands. |
| Footer | Too sparse to support the depth of a premium investment marketplace. | Medium | Organise investor learning, marketplace, company/support and legal destinations. Populate only verified routes and documents. |

### 8.6 Design-system recommendation

- Keep the approved Renxt Territory A identity: Pine #244B40, Ink #172723, Paper #F5F3EC, limited Clay #82442F, and the existing Sage token. No palette change is proposed.
- Keep Inter for body copy. Use Inter Display for the current approved display role. In the next three visual options, test one more distinctive headline face as a design exploration only; do not adopt a new font until separately approved.
- Break the generic centered-hero / two-buttons / three-cards template with an asymmetric, asset-led editorial hero followed by a more information-dense property dossier and a contrasting evidence/risk layout.
- Real assets required for a truly property-led execution: approved Renxt property photography, approved property facts, official/approved valuation and due-diligence documents, approved contractual terms, verified operator identity and support details. Existing competitor images, screenshots and generated/stock imagery are not Renxt production assets.
- No new gradient, glassmorphism, floating 3D, decorative blob, logo strip, fake dashboard, testimonial, stat or animation is recommended.

### 8.7 Static completeness versus production readiness

The next implementation can be a complete, static front-end with finished sections, routes, imagery and responsive states; it must not contain editorial placeholders such as “add banner image here”, skeleton property cards, dead controls or fake form success. However, a static build cannot make live investment operations production-ready. Approved property inventory, contractual rights, fee/distribution/exit terms, counsel-approved legal documents, company credentials, support details and any real transaction/onboarding integrations must be supplied and verified. Until then, the public site must use polished, truthful pre-launch states rather than invented content.

### 8.8 Skills and external design resources checked

- Project-local better-layout: page hierarchy, asymmetric composition, responsive structure and content growth.
- Project-local better-typography: hierarchy, type roles, readable measures and mobile wrapping.
- Project-local better-writing: investor vocabulary, specific copy and honest empty states.
- Project-local variant: three genuinely different visual directions on a named axis, not color-only variants.
- Project-local interface-review: critique the current implementation and its rendered surface; a full browser screenshot review remains unavailable.
- Project-local viewport-audit and better-accessibility: required for the implementation/QA stage, not claimed as completed here.
- Transitions.dev, Libraries.dev/Border Beam, Stageshow, Taste Skill and AI for UI remain optional technique references. No new library, package, border effect or animation is justified for the current research stage.
- One Page Love, Minimal Gallery AI, Awwwards AI projects and Framer AI gallery were checked as Section 30 inspiration inputs. None supersedes Stake as the relevant marketplace benchmark.

### 8.9 Decision and approval gate

**Design-lead recommendation:** Stake is the single primary site to use as the next Renxt homepage benchmark. Retain Xapo only as a premium art-direction reference. Use PRYPCO Mint for product/category education and SmartCrowd for fee/risk presentation.

This recommendation supersedes Xapo as the primary reference for the next homepage proposal, but it is not final visual approval. Next authorised stage: produce three materially different, high-fidelity desktop and mobile homepage directions, using a new structural axis per Section 30, with accurate Renxt copy and no invented listings or claims. Recommend one direction with trade-offs, show the three visual proposals, and stop for explicit final design approval before implementation. No application source, routes, styles, dependencies or deployment are changed by this research update.


---

## 9. Second-pass design-lead validation — 22 December 2026

This second pass re-opened the live official sites and rechecked the exact Section 30 requirements and local skill procedures. It strengthens the prior recommendation rather than treating the earlier answer as evidence.

### 9.1 Final benchmark decision (scope clarified)

**Primary website / UX reference: Stake — https://getstake.com/**  
**Primary Renxt product-category and business-model research reference: PRYPCO Mint — https://prypco.com/mint**

These are two different jobs. The distinction is deliberate and mandatory:
- Stake is the better overall website benchmark for the investor-facing property marketplace and its public information architecture.
- PRYPCO Mint remains the primary product/category reference required by `agent.md`. It is the closest tokenized-property comparator and must be used to understand the category, investor journey and expected due-diligence content.
- Neither competitor's legal/commercial structure is evidence of Renxt's rights. Renxt's contractual token model and exact rights remain subject to approved Renxt legal documents.

### 9.2 Official-site comparison

| Candidate | What its live site does well | Fit for Renxt | What prevents it being the sole template |
|---|---|---|---|
| **Stake** — https://getstake.com/ | Investor-led navigation; clear property proposition; lifecycle storytelling; asset and fund product pathways; investment journey; property discovery; exit education; trust and risk content; dedicated properties page. | **Best overall web UX / IA benchmark.** Its public website is organised around the questions and tasks of a real-estate investor. | UAE property offering uses investor shares in a property-owning SPV, with its own regulated operator, wallet, fee, investment period and exit-window rules. Never transplant these mechanics, proof claims or numerical metrics. |
| **PRYPCO Mint** — https://prypco.com/mint | Closest tokenized-property category comparator; explains buy/earn/sell, tokenised real estate, due diligence, investment process and property documents. Its help centre describes listing price, valuation, token price/count, brochure, valuation report, whitepaper, investment memorandum and financial projections. | **Best product education and category reference.** Required by `agent.md` for product/business/legal-commercial research. | The current public page combines real estate with gold, headline minimums/returns, VARA/DLD statements, blockchain and secondary-market messaging. Its terms describe direct fractional property ownership and its own custody, client money, fees and exit terms. None may be stated as Renxt facts. |
| **SmartCrowd** — https://www.smartcrowd.ae/ | Detailed public investment structure, fee, exit and risk destinations; property-level case studies; a strong way to surface limitations. | Supporting benchmark for fee/risk communication and information disclosure. | Uses an SPV/shareholder structure and its own DFSA permissions, fee schedule, investor outcomes and exit mechanisms. Its homepage is more claim- and metric-heavy than the desired Renxt direction. |
| **Xapo Bank** — https://www.xapobank.com/en | Distinctive premium-finance art direction, proposition-led hero, product stories, considered visual pacing, institutional proof, membership benefits, security and support narrative. | Art-direction reference only. Useful for visual confidence and editorial composition. | It is a private bank for Bitcoin holders, not a property marketplace. Banking membership, custody, security, capital/liquidity ratios, credentials, products and testimonials are irrelevant to Renxt. |
| **Groww / Zerodha Kite** | Investor-oriented product navigation, financial research and information density. | Supporting interface references for investor-first navigation and research hierarchy, as directed by AGENTS.md Section 29. | App/workspace products, not public property marketplace homepage templates. |
| **99acres** | Property discovery, search and filtering conventions. | Supporting search/discovery reference, as directed by AGENTS.md Section 29. | Conventional property portal, not an investment product or tokenised asset explanation. |

Evidence checked on 22 December 2026:
- Stake homepage and property experience: https://getstake.com/ and https://getstake.com/properties
- Stake legal and model disclosures: https://getstake.com/legal/terms-of-use, https://getstake.com/legal/key-risks/properties, and Stake's current Terms & Conditions PDF (19 October 2026). These describe investment through investor shares in a prescribed company/SPV that owns the property, and disclose investment period and exit limitations.
- PRYPCO Mint live page and current help/terms: https://prypco.com/mint, https://prypco.com/mint/terms-and-conditions, https://help.prypco.com/mint/en/articles/13627737-how-to-invest-in-tokenized-real-estate-on-prypco-mint, and https://help.prypco.com/mint/en/articles/13396281-what-is-a-property-token-and-how-does-it-work. These describe PRYPCO-specific direct fractional ownership, token, custody, DLD, fee and onboarding details.
- SmartCrowd homepage and risk content: https://www.smartcrowd.ae/ and https://www.smartcrowd.ae/key-risks/
- Xapo Bank homepage: https://www.xapobank.com/en

### 9.3 Why Stake wins the website benchmark

The decision is not based on its visual style alone. Its page structure gives the investor a more complete public journey:
1. Identify the real-estate investment proposition.
2. Explore the investment product and asset opportunities.
3. Understand the invest/earn/sell lifecycle.
4. Inspect property and fund offerings.
5. Understand the exit journey.
6. Review trust, regulation, ownership structure and risk information.
7. Continue to the relevant investor action.

That sequence is closer to Renxt's investor-first purpose than Xapo's private-banking narrative or SmartCrowd's claim-heavy marketing. PRYPCO Mint remains closer on the tokenized-property category itself and is the required source for product research; its legal model differs from Renxt's recorded contractual token approach.

### 9.4 Section 30 inspiration sources: what to borrow and reject

| Source | Useful principle | Renxt translation | Reject |
|---|---|---|---|
| One Page Love — https://onepagelove.com/ | Curated page composition, section rhythm and type references. | Study individual section craft and hierarchy. | Copying a template or using generic startup landing-page patterns. |
| Minimal Gallery AI — https://minimal.gallery/tag/ai/ | Searchable categories include Finance, Real Estate, Architecture and AI; useful for visual exploration. | Inspect only finance/real-estate/architecture examples with relevant content density and user tasks. | Selecting a visual because it is trendy or tagged AI. |
| Awwwards AI projects — https://www.awwwards.com/awwwards/collections/ai-powered-web-projects/ | Experimental interaction and craft. | Consider only restrained motion where it clarifies a real property/investor task. | Cursor spectacle, WebGL/3D or interaction that hides information. |
| Framer AI gallery — https://www.framer.com/community/gallery/categories/ai/ | Product demonstration and showing what a product actually does. | Use a real, accurate property dossier or offering walkthrough if the underlying capability exists. | Generic SaaS hero, fake dashboards and invented interface features. |

### 9.5 Section 30 skill/resource audit

The exact Section 30 resource list and the installed project-local skill catalogue were checked. The active task is reference research and full-page planning, not animation or implementation. The following were used as decision procedures:
- `variant`: use one primary axis per option set; require three materially different solutions, not three colour treatments. Its local instruction requires real product-shaped content and browser review of each option.
- `better-layout`: use distinct information groupings, clear reading order, strong alignment and responsive compositions; avoid repeating the same three-card structure.
- `better-typography`: retain Inter body; test a distinctive headline face in concepts as AGENTS.md Section 30 requires; do not change the approved type identity before approval.
- `better-writing`: specific investor language, one vocabulary, verb-led CTAs and empty states that orient the visitor without inventing facts.
- `better-interface`: apply its quality floor to all design options; no option may trade away accessibility, responsive clarity or usable hierarchy.
- `better-colors`: retain existing approved semantic tokens and measure contrast in the implementation stage; no palette replacement without approval.
- `better-accessibility`: keyboard, semantics, focus, screen-reader names, zoom and reduced motion are release requirements.
- `better-motion`: do not add animation for decoration; any future motion must have a user purpose and reduced-motion treatment.
- `interface-review`: use for change-scoped implementation reviews, not as a substitute for reviewing a design reference.
- `break`, `state-machine` and `viewport-audit`: use after design approval when real components and states exist. They were not run in this research-only stage.

External resources checked:
- Transitions.dev: https://github.com/Jakubantalik/transitions.dev — useful CSS transition references, including card resize and skeleton reveal. No effect is justified at the research stage.
- Libraries.dev: https://libraries.dev/ — a library/effect index; border beam is not a default recommendation and has no clear investor task here.
- Stageshow: https://github.com/benjitaylor/skills — useful for a realistic product UI still/demo. Use only if an accurate Renxt interface can be shown without fabricating features or records.
- Taste Skill: https://www.tasteskill.dev/ — design research/asset selection and rendered review resource; use for reference curation, not as an excuse to add stock imagery.
- Jakub Krehel skills: https://github.com/jakubkrehel/skills — the project's installed local skills are the operative implementation guidance; especially variant, better-layout, better-typography, better-writing, better-interface, accessibility and viewport-audit.
- AI for UI: https://aiforui.dev/skills — animation vocabulary, design engineering and Apple-style interaction references. Use only where purposeful and compatible with accessibility/performance.

No external skill pack, library, package or dependency is installed by this research. No decorative border beam, faux dashboard or animation is proposed.

### 9.6 Whole-page plan before design

This is the recommended homepage content plan. Each section has one job and one investor question. The page must be designed as a coherent whole before building any section.

| Order | Section | One visitor question | Design requirement |
|---|---|---|---|
| 1 | Investor proposition | What is Renxt and what can I explore? | Distinctive asymmetric hero; investor-first; property/asset-led visual, but do not pretend an editorial image is an available investment. One primary action. |
| 2 | Property discovery | What opportunities can I review? | A fully designed marketplace preview. If no approved inventory exists, use a deliberate pre-launch state with an explanation and next step—not empty listing skeletons or fake cards. |
| 3 | Property anatomy | What exactly is the underlying asset? | Editorial property dossier: asset image, location and verified physical facts; separate sourced facts from estimates. |
| 4 | Contractual interest | What does the token represent? | A clear original diagram separating property, contractual instrument, parties and investor rights/limitations. Publish only counsel-approved facts. |
| 5 | Due diligence | What can I inspect before deciding? | A document-led evidence layout. Only real, approved documents and accurate statuses. |
| 6 | Fees and cash-flow terms | What might I pay or receive, and when? | Lifecycle presentation of fees, distributions and assumptions only when supplied/approved. No projected returns invented. |
| 7 | Exit, transfer and liquidity | Can I exit, transfer or sell? | Explain actual restrictions and uncertainty. If unresolved, make the information gap visible in stakeholder review and do not imply liquidity. |
| 8 | Risks and limitations | What could go wrong? | Prominent plain-language risk architecture, not a tiny footer disclaimer. |
| 9 | Investor process | What happens if I decide to proceed? | Explain only confirmed steps; separate public discovery from unimplemented onboarding, payment and investment execution. |
| 10 | Operator and support | Who operates this and where can I get help? | Verified identity, real contact route and responsibilities only. |
| 11 | Learn and FAQs | Where can I understand unfamiliar terms? | Short, curated education that resolves genuine questions; avoid repetitive filler FAQ blocks. |
| 12 | Closing investor action | What is the next appropriate action? | One clear action aligned with the actual supported route. |
| 13 | Footer | Where are company, investor and legal resources? | Full navigation and verified legal/support destinations; no dead links or fake policy pages. |
| Secondary route | Owner/agent property submission | I have a property to submit—where do I go? | Visible but subordinate; do not compete with investor CTA or hero. |

### 9.7 Section 30 anti-slop audit of the current Renxt preview

| Location | Finding | Severity | Required replacement |
|---|---|---|---|
| Hero | Empty/labelled reserved photography frame reads as unfinished wireframe. | Critical | A finished, rights-cleared editorial architectural composition or approved property photo. Never imply it is an available investment. |
| Hero copy | Broad proposition does not sharply explain the investor's next task. | High | A precise investor-facing proposition, written only from verified Renxt facts. |
| In-page four-item index | Adds decorative navigation chrome without helping a decision. | Medium | Remove unless the page's real length and user research justify it. |
| Discovery | An empty state is honest but under-designed and not stakeholder-ready. | High | Complete pre-launch marketplace presentation; no fabricated property cards. |
| Contractual interest | Repeated numbered text rows are abstract and visually generic. | High | A bespoke, clearly labelled legal/economic relationship diagram; mark unknown rights as withheld in design notes, not invented copy. |
| Evidence | Similar repeated rows do not demonstrate a useful evidence experience. | High | Differentiated document categories, source and status treatment grounded in real documents. |
| Process | Owner submission is over-weighted before the investor journey. | High | Investor-first process, with owner submission as secondary route. |
| Owner CTA | Competes too strongly with the investor conversion path. | Medium | Smaller secondary pathway. |
| Closing CTA | Repeats the hero action without a distinct reason. | Medium | One final, contextually useful action. |
| Footer | Does not yet convey the depth of a considered investment marketplace. | Medium | Complete investor, company, support and legal groups using existing verified routes. |

### 9.8 Identity and asset direction

- Preserve Territory A: Pine #244B40, Ink #172723, Paper #F5F3EC, Sage and limited Clay #82442F.
- Keep Inter for body. Keep the approved body/display system intact while testing one more distinctive headline typeface only in the visual concepts. Font and palette changes require approval.
- Make the page recognisable as Renxt without the logo through property-specific information design, contractual clarity, evidence hierarchy, investor-first language and the established palette.
- A property-first visual requires real, rights-cleared architectural/property photography. No competitor screenshots, competitor logos, unlicensed images, generated property photos or false listings in the production direction.
- Do not create fake metrics, investor stories, partner logos, regulatory badges, yield tiles, prices, token prices, minimums, legal rights, fees, liquidity promises or document downloads.
- A static showcase can be fully composed with an honest pre-launch marketplace. It must not contain instructions to “add property card here”, empty hero media boxes, skeletons, dead controls or fake success states. Actual live investment execution remains separate from static frontend completeness.

### 9.9 Approval and next step

**Final design-lead recommendation:** Stake is the single primary website/UX reference for the next Renxt homepage design. PRYPCO Mint remains the mandatory primary product/category and business-model research reference. Xapo Bank is retained for premium art direction only. SmartCrowd is retained for fees/risk information design.

Next step is to develop three materially different full-homepage design directions, with desktop and mobile compositions, using a single primary structural axis per option set. Each concept must have accurate Renxt copy, real asset strategy, complete page coverage, trade-offs and a senior recommendation. The concepts must be shown as reviewable images before implementation. The owner selects one, then receives a refined design for final approval. Only after that second approval may implementation begin.

This update is research/documentation only. No source code, styles, routes, dependencies, branch protection or deployment is changed.


---

## 10. Three homepage design directions — 22 December 2026

The user approved the reference strategy and asked to proceed with three materially different homepage concepts before implementation. These are design proposals only. No application code, routes, styles, assets or deployment are changed.

### 10.1 Shared factual/content rules across all options

- Hero proposition may say Renxt is a platform to explore and evaluate real-estate opportunities through a contractual investment model. It must not say investors own property, own SPV shares, receive guaranteed income, have an assured exit or can trade tokens unless approved Renxt documents confirm those facts.
- Property discovery has no approved live inventory in the current project context. Show a deliberate pre-launch state: “No approved opportunities are currently published.” Follow with a useful explanation and optional notification/contact route only if the route is actually implemented. Do not create sample properties, cards, addresses, prices, yields, statuses or photos.
- Do not show a simulated investor account, wallet, transaction, distribution or portfolio.
- “How Renxt works” should describe only the confirmed public journey: explore published information; review property and contractual documents; understand fees, risks and terms; contact Renxt / follow the supported next step. Do not show investment execution, KYC, payment, allocation, income or exit as available product features.
- Contractual-interest explanation must be a visual relationship diagram with the contractual instrument clearly distinguished from the physical property. Exact parties, rights, obligations, custody, distributions and exit/transfer are not public claims until counsel-approved source material is provided.
- Generated concept-board architecture visuals are illustrative direction studies only, not production assets and not actual Renxt opportunities. The image-generation output can render inaccurate text; the exact copy and factual rules in this section take precedence over any incidental text visible inside the concept imagery. Final stakeholder comps must use corrected copy and no fictitious listing cards.

### 10.2 Option 01 — The Property Anatomy (recommended)

**Structural axis:** asset-first editorial dossier. The property is the narrative anchor, while the contractual instrument, documents and risks are explained around it. This combines Stake's property-led task hierarchy with Xapo's restrained editorial pacing and Renxt's contractual clarity.

**Desktop composition**
- Compact ivory navigation with Properties, How it works, Learn, For owners; one pine primary action.
- Asymmetric hero: precise proposition on left; a single large architectural editorial image on right, captioned as illustrative editorial photography rather than a listed property.
- Full-width Pine pre-launch discovery band immediately after the hero: no approved opportunities published; short explanation; clear next step, no fake cards.
- Property anatomy section with a strong split image/text composition and a two-part explanation: physical property facts (when a real opportunity exists) versus contractual interest.
- A distinctive horizontal relationship diagram: Property / Contractual instrument / Investor, with no unverified rights or implied title transfer.
- Document and evidence section with a real-world document taxonomy, but no fake file rows, status labels or download actions. Use category-level explanation until actual approved documents exist.
- Separate fees/distribution, exit/transfer and risk modules with visible “terms are defined in the relevant offering documents” only if legally approved; otherwise state that these details are not yet published and avoid suggesting a live offer.
- Investor review process, operator/support, curated learning/FAQs, one closing action and complete footer.
- Owner/agent pathway is a smaller secondary editorial strip, not a competing conversion band.

**Mobile composition**
- Keep headline and one primary CTA before the hero image.
- Place the no-opportunities state directly after the hero, before longer explanations.
- Convert the anatomy diagram into a vertically stacked, clearly labelled sequence with connector lines.
- Use full-width document/risk modules and accordion only where content genuinely needs disclosure.
- Avoid horizontal scrolling, tiny tables or decorative side rails.

**Accurate sample hero copy**
- Eyebrow: “RENXT · REAL ESTATE”
- Headline: “Understand the property. Understand the terms.”
- Supporting line: “Explore real-estate opportunities with clear property information and a transparent view of the contractual interest.”
- Primary CTA: “Explore properties”
- Secondary text link: “How Renxt works”

**Why I recommend it:** It is specific to Renxt rather than a generic investment landing page. It creates a memorable visual system around the two questions an investor must answer: what is the asset, and what exactly is the contractual interest? It supports future live property data without inventing it today.

**Risks/trade-offs:** It requires excellent architectural imagery and precise diagrams. If the photography is generic or the contract explanation is vague, the page will feel like a property brochure. The design must keep evidence and risk prominent.

### 10.3 Option 02 — The Investor Journey

**Structural axis:** process-led narrative. The homepage follows an investor's questions in a clear sequence rather than centring the property image or marketplace.

**Desktop composition**
- Deep Pine/Ink hero with a bold editorial headline and a simple typographic journey line, paired with one architectural crop rather than a large hero card.
- A horizontal “Explore → Review → Understand → Decide” sequence that describes the supported public information journey, not a promise that Renxt executes investment, payments or returns.
- Alternating light/dark editorial sections: what is published; what a contractual interest means; which documents matter; how fees/risks/exit are disclosed.
- A central “Before you decide” evidence/risk panel with the strongest contrast on the page.
- A pre-launch availability module presented as a clear status and next step, not a blank marketplace.
- Investor support and FAQs, secondary owner route and a quiet footer.

**Mobile composition**
- Journey sequence becomes a vertical stepper with short descriptions.
- Each question becomes a distinct editorial chapter with a persistent but unobtrusive “Explore properties” action.
- The evidence/risk panel remains before the final CTA, not buried near the footer.

**Accurate sample hero copy**
- Eyebrow: “A CLEARER WAY TO EVALUATE”
- Headline: “A property decision deserves more than a headline.”
- Supporting line: “Review the asset information, contractual terms, documents and risks before deciding whether an opportunity is right for you.”
- Primary CTA: “Explore properties”
- Secondary text link: “Understand the process”

**Why choose it:** Best for explaining a new category to first-time investors and reducing conceptual uncertainty. Strongest educational narrative.

**Risks/trade-offs:** More process-led than property-led. Can feel like a corporate explainer or generic financial-services site if it lacks distinctive asset storytelling. Avoid progress bars, fake dashboard UI and invented investment lifecycle steps.

### 10.4 Option 03 — The Discovery Desk

**Structural axis:** marketplace-first information architecture. Discovery and research are the primary experience; the homepage feels like the entrance to a property research environment.

**Desktop composition**
- Bright, restrained header and a wide split hero with proposition plus a property-search/research motif. Do not render nonfunctional search or fake filters.
- Immediately below, a deliberate “No approved opportunities currently published” discovery state with explanation and route to learn how opportunities are reviewed.
- A strong “What to review” research framework: asset details, contractual interest, documents, fees and risks. This uses structured editorial rows/panels rather than listing cards.
- A document-led evidence navigator and a clear distinction between property facts, contractual terms and risk factors.
- A compact how-it-works and investor FAQ section; secondary owner submission and complete footer.

**Mobile composition**
- Hero collapses to a single column; discovery state remains above educational content.
- Research categories become large stacked navigation rows; no multi-column data tables.
- Filters/search are omitted until a real inventory and functioning query exist.

**Accurate sample hero copy**
- Eyebrow: “PROPERTY RESEARCH, MADE CLEAR”
- Headline: “Explore opportunities with the detail to make an informed decision.”
- Supporting line: “Renxt brings property information and contractual terms into one place, so you can review what matters before taking the next step.”
- Primary CTA: “Explore properties”
- Secondary text link: “What to review”

**Why choose it:** Best if Renxt's near-term strategic priority is a searchable inventory and repeat property research.

**Risks/trade-offs:** Without approved live inventory, it risks feeling empty. It can look like a conventional property portal and under-explain the contractual model. Do not display fabricated search filters, counts or property cards.

### 10.5 Comparative design-lead score

Scores are qualitative design judgement, not user-research metrics.

| Criterion | 01 Property Anatomy | 02 Investor Journey | 03 Discovery Desk |
|---|---:|---:|---:|
| Distinctive Renxt identity | 5/5 | 4/5 | 3/5 |
| Property-first marketplace fit | 5/5 | 3/5 | 5/5 |
| Contractual model clarity | 5/5 | 5/5 | 4/5 |
| Pre-launch credibility without inventory | 4/5 | 5/5 | 2/5 |
| Premium editorial potential | 5/5 | 4/5 | 3/5 |
| Scalability when real inventory arrives | 5/5 | 4/5 | 5/5 |
| Overall recommendation | **29/30** | 25/30 | 22/30 |

### 10.6 Design-lead recommendation

**Recommend Option 01 — The Property Anatomy.**

It has the strongest fit between Renxt's business, investor questions and desired premium visual quality. It can borrow the property-led UX discipline from Stake and the visual restraint of Xapo without copying either site. It also gives Renxt a distinctive visual asset that competitors cannot own: the clear separation between the physical property, the contractual interest and the evidence an investor reviews.

Option 02 is the strongest alternative if stakeholder feedback says category education is more important than property discovery. Option 03 should be chosen only when real, approved property inventory and functioning discovery controls are available.

### 10.7 Approval gate

These are concept directions, not final approved UI. Stakeholder should select one direction. The selected direction must then be refined into a corrected full-page desktop/mobile design with exact Renxt copy, approved/rights-cleared production assets, verified navigation and footer links, and all relevant responsive states. Wait for explicit final visual approval before implementing. No application code or production deployment is authorised by approval of the overall plan alone.


---

## 11. Refined Option 01 — The Property Anatomy — 22 December 2026

The user selected and approved the design-lead recommendation (Option 01) and instructed that the selected design be followed without reinterpretation. This section records the refined full-page design proposal and the final visual-approval gate. No application implementation is authorised yet.

### 11.1 Design lock
- Selected direction: **01 — The Property Anatomy**.
- Do not switch to Option 02 or 03, combine their structures, or introduce a new visual direction.
- Preserve the asset-first editorial composition: asymmetric hero, deliberate pre-launch discovery band, property/contractual-interest distinction, evidence, financial terms, exit limitations, risk, investor process, support, secondary owner route and complete footer.
- Preserve Renxt Territory A: Paper #F5F3EC, Pine #244B40, Ink #172723, Sage and limited Clay #82442F. Keep Inter for body text; the serif display treatment in the concept is a proposal, not a font-system change. Any actual headline-font change still needs explicit approval.
- The selected concept is the sole basis for the next refinement. Do not add new hero variants or alternate design approaches.

### 11.2 Desktop full-page composition
1. Compact ivory header: Renxt wordmark, Properties, How it works, Learn, For owners, and one primary Explore properties action.
2. Split hero: exact headline “Understand the property. Understand the terms.”; accurate supporting copy; one filled primary CTA and a quiet secondary link; architectural editorial image on the right.
3. Full-width Pine discovery state immediately below hero: “No approved opportunities are currently published.” Explain that property information and contractual terms are shown when an opportunity is approved. No listing cards, fake search/filter controls or notification signup unless implemented.
4. Property anatomy: image-led physical asset introduction and explicit distinction between the property and contractual instrument.
5. Relationship diagram: Property → Contractual instrument → Investor. The diagram describes conceptual separation only; it must not imply title transfer, direct ownership, custody, fixed rights or an established legal relationship not confirmed in Renxt documents.
6. Evidence section: three differentiated categories—property information, contractual terms, risk information. Category labels only; do not show fake files, dates, approval badges or downloads.
7. Financial terms: fees and any distribution terms are reviewed in the relevant offering documents. Do not imply distributions are available or guaranteed.
8. Exit/transfer: state that availability and restrictions must be confirmed in the relevant contractual documents. Do not promise liquidity, transfer or a resale facility.
9. Risk panel: “Every investment involves risk.” Keep it visually prominent and direct visitors to actual risk disclosures when available.
10. Investor review process: Explore published information → Review the property → Read the contractual terms → Make an informed decision. Do not show investment execution or post-investment account functions.
11. Support and secondary owner/agent submission pathways.
12. Complete footer: Explore, Understand, Company, Support and Legal groups, linking only to verified routes.

### 11.3 Mobile composition
- One-column responsive reflow; no miniature desktop columns.
- Header becomes wordmark plus an accessible menu control.
- Headline and primary action precede the architectural hero image.
- Discovery state remains directly after the hero.
- Property and contractual instrument become two vertically stacked, clearly labelled panels.
- Evidence categories become three full-width stacked rows.
- Financial terms, exit limitations and risk each receive separate full-width sections; no horizontal scrolling or compressed tables.
- Investor steps become a vertical numbered sequence.
- Support is followed by a quieter owner/agent pathway.
- Footer stacks into readable link groups.
- Tap targets, focus, keyboard navigation, screen-reader labels, contrast and 200% zoom must be checked during implementation QA; the visual comp is not evidence of accessibility compliance.

### 11.4 Approved copy for the refined proposal

**Hero**
- Eyebrow: RENXT · REAL ESTATE
- Heading: Understand the property. Understand the terms.
- Body: Explore real-estate opportunities with clear property information and a transparent view of the contractual interest.
- Primary action: Explore properties
- Secondary action: How Renxt works

**Discovery**
- Heading: No approved opportunities are currently published.
- Body: Property information and contractual terms will be presented when an opportunity has completed review.
- No secondary action is required if the destination or notification mechanism is not implemented.

**Property anatomy**
- Heading: Start with the property.
- Body: Understand the physical asset separately from the contractual interest connected to it.
- Labels: The property; The contractual interest.

**Evidence**
- Heading: Know what you are reviewing.
- Categories: Property information; Contractual terms; Risk information.

**Financial terms**
- Heading: Understand the financial terms.
- Body: Applicable fees and any distribution terms must be reviewed in the relevant offering documents.

**Exit**
- Heading: Understand the limits before you decide.
- Body: Availability, restrictions and any transfer or exit conditions must be confirmed in the relevant contractual documents.

**Risk**
- Heading: Every investment involves risk.
- Body: Review the relevant risk information before deciding whether an opportunity is right for you.

**Process**
- Explore published information.
- Review the property.
- Read the contractual terms.
- Make an informed decision.

**Support and owner pathway**
- Investor support: Questions before you decide? Get help understanding how Renxt works and what to review.
- Secondary pathway: Have a property to submit? For property owners and agents.

### 11.5 Asset and copy safeguards
- Desktop concept uses architectural editorial imagery to communicate visual tone only. It is not an actual Renxt property listing, approved client asset or licensed production photograph.
- Mobile concept uses a crop from the same generated concept image to preserve visual continuity; this crop is also illustrative and must not be used as a production listing image.
- Generated image text can contain inaccuracies. The exact approved-copy block in Section 11.4 is authoritative; incidental generated text that implies income, ownership, investor protection, regulatory approval, rights, fees, returns, exit or live functionality is rejected.
- No actual property cards are shown because no approved live inventory was provided.
- The final production website needs approved, rights-cleared architectural photography or approved property photography. Do not ship generated imagery as real assets.

### 11.6 Anti-slop review of this refinement
- Retained: split hero because it gives the property image and investor proposition equal editorial weight; the dark discovery band because it makes the current pre-launch state immediately clear; the anatomy diagram because it clarifies a product-specific distinction; the separated risk/exit sections because they answer material investor questions.
- Removed: fabricated property cards, property names, location tags, prices, yields, metrics, partner marks, testimonial blocks, investor dashboards, fake document rows and nonfunctional filters.
- Avoided: generic three-card benefits, purple/blue gradients, blobs, glassmorphism, floating 3D, decorative logo strips, meaningless motion, emoji and repeated CTA bands.
- Mobile is a genuine reflow rather than a scaled desktop screenshot.

### 11.7 Skill/resource application
- `better-layout`: mobile reflow and section grouping; preserve one-column reading order and clear spacing between groups.
- `better-typography`: headline/body hierarchy, legible mobile measures and consistent type roles; retain current body font.
- `better-writing`: exact factual copy, clear pre-launch empty state and consistent vocabulary.
- `better-accessibility`: specify keyboard, focus, semantics, contrast, screen-reader and zoom checks for implementation.
- `variant`: not used to create new alternatives in this refinement; the selected direction is locked and must not be reinterpreted.
- `interface-review`: not run because no code change exists to review.
- Transitions.dev: no transition pattern adopted; motion does not improve this static design proposal.
- Libraries.dev / border beam: not adopted; it would add decoration without a product purpose.
- Stageshow: not used; there is no verified live product UI to demonstrate.
- Taste Skill: concept asset curation only; no stock imagery adopted.
- AI for UI: no animation or Apple-style interaction pattern added because the selected editorial direction is intentionally restrained.
- No new package, library or dependency was added.

### 11.8 Approval gate and next step
The selected direction is refined, but the user has not yet approved the refined final visual composition. Present the desktop and mobile proposal for review and wait. Do not implement, change the font system, source production photography, change the palette, or deploy until explicit final visual approval. After final approval, implement only this locked direction and perform the desktop/tablet/mobile, interaction, accessibility and build QA described in AGENTS.md Section 28.
