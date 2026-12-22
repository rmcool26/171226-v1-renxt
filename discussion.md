# Renxt — Stakeholder Discussion Register

**Prepared:** 22 December 2026  
**Working branch:** `feature-gpt`  
**Purpose:** Collect unresolved product, legal, commercial, operational and content decisions in one reviewable document. This is a proposal register, not an approved product specification. Once stakeholders approve a decision, update the corresponding Renxt content/data requirements and implementation values rather than rebuilding the page structure.

## How to use this document

- **Competitor benchmark** means a value or behavior publicly described by another platform. It is evidence of that platform's published offer only.
- **Renxt proposal** means a suggested discussion starting point, not a statement of current Renxt terms.
- **Decision required** means the client/stakeholders must select or supply the final Renxt answer.
- Competitor figures below must never be copied into live Renxt pages without explicit stakeholder approval and legal/commercial validation.
- All money examples are AED because the current project launch market is UAE. This does not determine investor eligibility, property jurisdiction or regulatory permissions.
- Replace the proposed values in the data model once approved; retain source/date/version metadata for every approved change.

## 1. Investment structure and token meaning

**Current Renxt project position:** A contractual token model is recorded as the current business-model category. The legal/economic rights represented by a token, issuer, title holder, register/custody arrangement and investor remedies are not yet specified.

| Topic | Competitor reference / observed model | Renxt discussion proposal | Decision required |
|---|---|---|---|
| Investment structure | PRYPCO Mint describes tokenized property ownership with DLD-linked registration/certificates. SmartCrowd describes an SPV holding the property, with investors holding SPV shares. Stake uses its own property investment structure and terms. | Keep Renxt's current contractual-token direction as the working product category, but describe the actual legal instrument in the offering documents only after counsel confirms it. | Confirm the instrument, issuer/obligor, property title holder, investor rights, governing law, enforcement/remedies and whether a token is a legal right, a digital record or both. |
| Token meaning | PRYPCO's token and SmartCrowd's SPV share are different legal constructs. | Suggested data fields: token identifier; underlying legal interest; rights represented; issuer; holder register; transfer restrictions; evidence/document link. | Define one token's legal and economic meaning. |
| Property holding entity | SmartCrowd publicly explains its SPV approach; PRYPCO describes its own title/registration approach. | Do not assume an SPV or direct title. Use an explicit per-offering field. | Identify the legal title holder and any SPV, trustee, custodian or nominee for each property. |
| Record/custody | Competitors describe platform-specific wallets, registers and/or title records. | Keep a source-of-truth field in the product schema; do not call the record blockchain/on-chain unless technically and legally verified. | Confirm register/custodian, record source, update authority and reconciliation process. |

**Suggested neutral public wording while pending:**  
“Review the investment structure and the rights attached to this opportunity in its approved offering documents. Renxt's final structure details will be published when they are approved.”

## 2. Minimum investment and unit pricing

### Public competitor benchmarks (not Renxt terms)

| Platform / product | Published minimum / unit detail | Source |
|---|---:|---|
| PRYPCO Mint marketplace | AED 1,000 minimum investment; token count depends on the selected property's token price. PRYPCO's blog separately says AED 2,000 for a new property offering. | https://help.prypco.com/mint/en/articles/13627745-is-there-a-minimum-number-of-tokens-i-need-to-invest ; https://prypco.com/blogs/real-estate-tokenization-fees-dubai-explained |
| SmartCrowd Buy & Hold | AED 500 minimum. | https://help-center.smartcrowd.ae/en/articles/8479920-how-to-make-your-first-investment-with-smartcrowd |
| SmartCrowd Flip | AED 10,000 minimum. | https://help-center.smartcrowd.ae/en/articles/10147161-is-there-a-minimum-investment-amount-to-invest-in-Flip-properties |
| Stake | Usually from AED 500; its terms say the minimum can vary by property and other factors. | https://cdn.getstake.com/terms-and-conditions.pdf |

### Renxt proposal for stakeholder discussion

- **Option A — AED 500:** Matches the lower public minimum used by SmartCrowd and Stake; broadens entry but increases small-ticket processing and servicing considerations.
- **Option B — AED 1,000:** Matches PRYPCO Mint's marketplace minimum; a simple benchmark for discussion, not a Renxt recommendation based on legal suitability.
- **Option C — Per-offering minimum:** No single platform-wide minimum; set the minimum for each property based on the offer size, unit price, investor eligibility and operating costs.
- **Recommended discussion position:** Prefer **per-offering minimum with a configurable platform floor**. This avoids promising one minimum before the economics and product mechanics are approved.

**Decision required:** Platform-wide floor (if any), per-property minimum, unit/token price, permitted increments, maximum allocation, rounding rules, currency and how the remaining allocation is calculated.

## 3. Fees and costs

### Public competitor benchmarks (not Renxt terms)

| Fee category | PRYPCO Mint (published example) | SmartCrowd Hold | Stake (properties listed after 3 Dec 2025) |
|---|---:|---:|---:|
| Entry/platform/acquisition | PRYPCO fee 2% | Entry fee 1.5% | Acquisition fee 1.5% |
| DLD / property transfer | DLD fee 2% | Depends on property/transaction costs | Transaction costs vary; not charged by Stake as its platform fee |
| Tokenisation | 0.1%, capped at AED 850 | Not a like-for-like separate token fee | Not listed as a separate tokenisation fee |
| KYC / AML | Payment/processing and applicable platform charges vary by payment method | SmartCrowd says no KYC fee on its current fee page | Initial KYC/AML 0.2%; annual KYC/AML 0.1% from Year 2 |
| Annual administration | Ongoing management included in the displayed rental yield per PRYPCO's published explainer | 0.5% annually, charged quarterly pro rata | 0.25% annually for properties listed after 3 Dec 2025 (0.5% for earlier listings) |
| Exit | 1% exit fee described in PRYPCO's current explainer | 2.5% of sale price | 2.5% of final sale price |

Sources:
- PRYPCO fee breakdown: https://help.prypco.com/mint/en/articles/13774809-what-are-the-fees-associated-with-buying-tokens
- PRYPCO fee/lifecycle explainer: https://prypco.com/blogs/real-estate-tokenization-fees-dubai-explained
- SmartCrowd fee schedule: https://help-center.smartcrowd.ae/en/articles/7990467-what-are-smartcrowd-s-fees
- Stake fee schedule: https://help.getstake.com/en/articles/6768318-what-are-stake-s-fees

**Renxt proposal:** Build a fee schedule with separate configurable categories rather than one blended percentage:
1. Entry/platform fee.
2. Property acquisition/registration/transfer costs.
3. Token/record issuance fee, if applicable.
4. KYC/AML charge, if passed through to investors.
5. Annual administration/servicing fee.
6. Property management and operating expenses.
7. Payment processing/bank charges.
8. Exit/transfer/sale fee.
9. Taxes and other third-party charges.
10. Performance/incentive fee, only if applicable and legally approved.

**Recommended presentation:** Show the amount, percentage, calculation base, payer, recipient, timing, whether one-off/recurring/contingent, tax treatment and whether already included in any displayed net figure. Show a worked example for a clearly labelled hypothetical amount only after the formula is approved.

**Decision required:** Which fees apply to Renxt, rate/base, who pays, when charged, whether deducted from distributions, whether tax-inclusive, and whether fees vary by property/product type.

## 4. Income and distribution policy

### Competitor reference
- PRYPCO Mint's public explainer describes monthly rental-income distributions to its wallet, based on ownership share.
- SmartCrowd's public explainer describes monthly distributions for eligible Hold rental income.
- Stake's published property material and terms must be reviewed per product; do not assume a cadence across all offerings.
- Renxt's original client brief says rental yield flows quarterly. That is client-provided draft language, not a verified contractual policy.

Sources:
- https://prypco.com/blogs/real-estate-tokenization-fees-dubai-explained
- https://www.smartcrowd.ae/blog/financial-education/real-estate-crowdfunding-investment-in-dubai-how-does-it-actually-work/

### Renxt discussion options
- **Option A — Monthly:** More frequent reporting/distribution; closer to the published PRYPCO and SmartCrowd Hold examples; may increase processing and reconciliation overhead.
- **Option B — Quarterly:** Consistent with the initial client-provided description; fewer payment cycles; needs explicit contractual support and clear treatment of vacancies, costs and reserves.
- **Option C — Offering-specific:** Cadence is defined in each property's approved documents according to the legal structure and operating model.

**Recommended discussion position:** Offering-specific cadence, with quarterly retained as the current client-brief proposal until stakeholders and counsel decide otherwise. Do not replace quarterly with a competitor's monthly model by default.

**Decision required:** Whether distributions exist; gross/net basis; frequency; calculation; reserves, expenses and deductions; start date; payment method; treatment of vacancies/defaults; tax withholding; actual reporting evidence; and whether distributions are discretionary or contractual.

## 5. Holding period, transfer and exit

### Competitor reference
- PRYPCO's published explainer describes a three-month lock-in before token resale and a 1% exit fee on successful sale.
- SmartCrowd's published fee page describes a 2.5% exit fee; its product structure and transfer process are specific to SmartCrowd.
- Stake's terms describe an investment period and property-sale process; the terms must be read as Stake-specific.

Sources:
- https://prypco.com/blogs/real-estate-tokenization-fees-dubai-explained
- https://help-center.smartcrowd.ae/en/articles/7990467-what-are-smartcrowd-s-fees
- https://cdn.getstake.com/terms-and-conditions.pdf

### Renxt discussion options
- **Option A — Fixed holding term:** Each offering has a stated term and a defined sale/exit process; no promise of early liquidity.
- **Option B — Transfer window:** Transfers may be requested only during defined windows, subject to eligibility, approvals and buyer availability.
- **Option C — Secondary marketplace:** A transfer facility may be offered only if legally permitted, operationally available and supported by a genuine buyer/seller process.

**Recommended discussion position:** Do not promise a secondary market or “sell anytime”. Define a per-offering holding period, transfer rules and exit process; state plainly that an exit may be delayed or unavailable.

**Decision required:** Lock-in, term, early-exit exceptions, sale authority, investor voting, transfer approvals, buyer eligibility, pricing method, fees, settlement and what happens if no buyer or sale is available.

## 6. Investor eligibility and onboarding

**Competitor observations**
- PRYPCO Mint's published help page says its service is currently available to Emirates ID holders only and describes KYC before investment.
- SmartCrowd says eligibility varies by region and requires additional registration details for investment.
- These restrictions are platform-specific, not Renxt rules.

Sources:
- https://help.prypco.com/mint/en/articles/13627737-how-to-invest-in-tokenized-real-estate-on-prypco-mint
- https://help-center.smartcrowd.ae/en/articles/8479781-how-to-create-your-smartcrowd-account

**Renxt proposal:** Keep the public website readable without sign-in. Gate only actions that require eligibility checks or account-specific information. Publish the investor categories and jurisdictions that Renxt counsel approves.

**Decision required:** Retail/professional/institutional categories; age; residency/nationality; permitted jurisdictions; sanctions/AML rules; KYC timing; account approval; and whether non-eligible visitors can browse public offering information.

## 7. Property review and evidence policy

**Competitor observation:** PRYPCO Mint publicly explains a property-selection/vetting process and links to property-level information and supporting reports. Stake and SmartCrowd also present property-level information and offer documents. Each platform's review is its own process.

**Renxt proposal:** Publish a plain-language review scope with four separate labels:
1. Information submitted by owner/agent.
2. Documents received and checked for completeness.
3. Independent third-party reports (name, date, scope).
4. Renxt publication decision.

Avoid one generic “verified” badge. Define exactly what was checked, by whom, when, and what was not checked.

**Decision required:** Mandatory fields/documents by asset type; review checklist; independent checks; reviewer authority; rejection/change rules; expiry/update policy; valuation standard; document-publication permission; and the exact meaning of “approved”.

## 8. Transaction ID and public record

**Competitor pattern:** Public-facing property-investment platforms expose differing account, wallet and transaction histories; this does not establish a shared standard for a public no-login lookup.

**Renxt proposal:** Keep the public lookup disabled until the authoritative source and privacy rules are approved. Proposed public fields only: Transaction ID; public status; related public property/offer; transaction type; timestamp/date; public amount/units only if explicitly approved; last-updated time. Exclude investor identity, contact, KYC, bank/source-of-funds, private account and wallet balances.

**Decision required:** ID format; source of truth; status dictionary; whether external ledger/hash exists; public fields; record retention; privacy/legal approval; error and restricted states; and integration owner.

## 9. Company, legal and support information

**Decision required**
- Exact registered entity name, jurisdiction, registration number and address.
- Which entity operates the marketplace, issues/records the investment, holds title and handles investor communications.
- Applicable UAE permissions/licences and counsel-approved public wording. No competitor licence or regulator badge can be reused.
- Governing law and dispute venue for website terms and each offering.
- Privacy data controller, processors, retention, cross-border transfer and user rights.
- Public support email, phone, business address, hours and monitored owner.
- Official brand spelling/pronunciation and approved company description.

## 10. Data and content values to approve

For every property/offer, approve:
- Property name, asset type, location/community and public address policy.
- Area and unit, configuration, current use/occupancy and condition.
- Owner/agent submission identity disclosure policy.
- Property valuation, currency, valuation date, valuer, basis and report.
- Offer target, unit/token definition, price, minimum, maximum and allocation.
- Fees, taxes, deductions and worked examples.
- Distribution basis, cadence and historical records, if any.
- Holding term, lock-in, transfer and exit terms.
- Risk factors and supporting documents.
- Listing/offer status dictionary and last-updated source.

Every financial field must include value, currency, unit, definition, source, date, calculation basis and approval state. Missing values stay null/unpublished; never use zero as a placeholder.

## 11. Supplied listing preview — inspection limitation

The client supplied this listing-preview URL: http://122.176.104.244:3016/ and clarified that it was built to view properties listed from the backend while backend processes remain under development.

- Attempted to retrieve the URL on 22 December 2026.
- The host/port returned a connection-refused error from the available inspection environment.
- Therefore the preview's actual screens, property fields, responsive behavior and listing states could not be inspected or verified in this pass.
- The user explicitly instructed that this should not block the content stage. This document therefore uses the confirmed Renxt product workflow and competitor patterns only as discussion references.
- Revisit the preview when the server is reachable. Do not claim that the competitor-derived fields or values match the current Renxt preview.

## 12. Competitor source register and evidence limits

All sources below were accessed on 22 December 2026. These are platform-published claims and may change; they are not independently audited and are not Renxt facts.

| Source | What it supports | URL |
|---|---|---|
| PRYPCO Mint — minimum investment | AED 1,000 marketplace minimum and token-price dependency | https://help.prypco.com/mint/en/articles/13627745-is-there-a-minimum-number-of-tokens-i-need-to-invest |
| PRYPCO Mint — investment journey | Account/KYC, property facts/documents, amount, payment and token allocation; Emirates ID eligibility stated by PRYPCO | https://help.prypco.com/mint/en/articles/13627737-how-to-invest-in-tokenized-real-estate-on-prypco-mint |
| PRYPCO Mint — buyer fees | 2% PRYPCO fee, 2% DLD fee, 0.1% tokenization fee capped at AED 850; payment processing depends on method | https://help.prypco.com/mint/en/articles/13774809-what-are-the-fees-associated-with-buying-tokens |
| PRYPCO Mint — fee/lifecycle explainer | Monthly distribution description, 3-month lock-in, 1% exit fee, AED 1,000 marketplace / AED 2,000 new property reference | https://prypco.com/blogs/real-estate-tokenization-fees-dubai-explained |
| SmartCrowd — minimum | AED 500 Buy & Hold and AED 10,000 Flip minimums | https://help-center.smartcrowd.ae/en/articles/8479920-how-to-make-your-first-investment-with-smartcrowd ; https://help-center.smartcrowd.ae/en/articles/10147161-is-there-a-minimum-investment-amount-to-invest-in-Flip-properties |
| SmartCrowd — fees | 1.5% entry, 0.5% annual administration, 2.5% exit for the described product | https://help-center.smartcrowd.ae/en/articles/7990467-what-are-smartcrowd-s-fees |
| SmartCrowd — structure and distributions | SPV structure and monthly eligible Hold distributions described by SmartCrowd | https://www.smartcrowd.ae/blog/financial-education/real-estate-crowdfunding-investment-in-dubai-how-does-it-actually-work/ |
| Stake — fees | 1.5% acquisition, 0.2% initial KYC/AML, 0.25% annual administration for newer listings, 0.1% annual KYC/AML from year 2, 2.5% exit | https://help.getstake.com/en/articles/6768318-what-are-stake-s-fees |
| Stake — terms | Typical minimum from AED 500, with variation permitted by property/terms | https://cdn.getstake.com/terms-and-conditions.pdf |

## 13. Approval checklist

Stakeholders can approve individual items without approving the entire model at once.

- [ ] Legal instrument, issuer, title holder and token meaning.
- [ ] Minimum investment and unit/token pricing rules.
- [ ] Entry, ongoing, property, payment and exit fee schedule.
- [ ] Income/distribution policy and cadence.
- [ ] Holding period, transfer and exit rules.
- [ ] Investor eligibility and onboarding.
- [ ] Property review scope and publication status definitions.
- [ ] Public transaction record source, status and fields.
- [ ] Company identity, regulatory wording, terms, privacy and risk disclosure.
- [ ] Property data fields, evidence and document-publication policy.
- [ ] Support channels and contact ownership.
- [ ] Official brand name and public company description.

**After approval:** update the corresponding values in the Renxt content/data model and public copy. Do not change page structure or design solely because a numeric value changes; revisit the structure only if the approved product model materially changes the investor journey.

---
## 14. Supplied listing-preview screenshot — data observations and proposed plan delta

**Reference asset:** docs/references/renxt-listing-preview.webp  
**Source:** Screenshot supplied by the user on 22 December 2026. The user explicitly says this is for understanding the currently listed-property presentation/data only. Its visual design is not an instruction or reference for the planned public website design.

### 14.1 Observable listing and marketplace information

The screenshot visibly suggests the existing property-listing experience includes these concepts:

- Marketplace separation: **Primary Marketplace** and **Secondary Marketplace**.
- Listing discovery/filter concepts: **Fractional Properties** and **All Properties**.
- Property identity: property/listing reference (example visible: TSTTKN001).
- Asset presentation: property image, property title/reference, property category/type and a short description/location line.
- Offer/availability: token/unit price, available token quantity or count, and an offer/status label.
- Performance/financial display: a percentage return/yield-style field and a rental-yield-style field.
- Property/offer detail action: a “View property”/details path.
- A stated investor journey: browse property dossier, fund a share, Renxt stewardship/administration, and periodic collection/distribution. The screenshot uses quarterly wording.
- Hero-level aggregate metrics are also visible (including a capital/portfolio figure, percentage and count), but they are not treated as approved Renxt facts and should not be reused without an authoritative source.

These are observations of the supplied screenshot, not confirmation that each field is currently backed by the in-development backend or approved for public display. Small text and some figures are not reliably legible at the screenshot's resolution; no values are transcribed as Renxt facts.

### 14.2 Proposed additions to the public website plan — approval required

The screenshot reveals a potentially important product distinction not explicit in the current public copy master: a primary marketplace versus a secondary marketplace. I recommend the following limited updates, subject to your approval:

1. **Property discovery model:** Add an optional marketplace type/category (primary, secondary) to listing data and discovery taxonomy. Show the secondary category only if Renxt confirms it is an actual launch capability; otherwise keep it hidden/marked unavailable.
2. **Listing data contract:** Explicitly model property reference/ID, listing title, location, asset type, summary, image/media, listing/offer status, marketplace type, unit/token price and currency, total units, available units, and last-updated timestamp. Fields remain optional and hidden when not supplied/approved.
3. **Financial display discipline:** Separate percentage fields by definition (for example, gross rental yield, net rental yield, projected return, historical return) and require calculation basis, period, source, as-of date, and actual/historical/projected label. Never show a bare percentage or a generic “return” badge.
4. **Property detail:** Make token/unit availability and pricing explainable, with clear definitions and offer-level terms; do not imply that a token equals direct property title.
5. **Lifecycle copy:** Retain the user-provided quarterly-distribution concept only as a stakeholder decision in discussion.md. Do not publish it as a universal promise until the instrument, cashflow, timing and legal terms are approved.
6. **Homepage metrics:** Exclude aggregate capital, return and listing-count metrics until a source, calculation, date and publication approval are supplied.

**Recommended plan change:** Add the above data fields and marketplace distinction to the requirements matrix, but do not alter the approved visual direction, homepage layout, route set or design system. This is a content/data-model clarification, not a design update.

**Approval status:** Approved by the user on 22 December 2026. The six data/content clarifications are now incorporated into `docs/public-website-content-data-requirements.md` and the public copy master. Unresolved numeric, legal and operational values remain proposals/client inputs in this register.

### 14.3 Scope exclusions

- Do not copy the screenshot's layout, colours, typography, hero, card styling, section order, navigation or visual composition into the planned website.
- Do not copy its visible aggregate metrics, percentage returns, token price, token count or sample property reference as Renxt production data.
- Do not infer that a secondary market, resale liquidity, token transfer, investment funding, deed stewardship, portfolio or distribution service is operational merely because the screenshot depicts or describes it.
- This screenshot is a data/context reference only, as explicitly instructed by the user.


## 15. Approved screenshot-derived decisions and remaining values

The user approved the plan delta in Section 14.2. These are now requirements, not pending design suggestions:

- Model primary/secondary marketplace type, but do not expose secondary-market functionality until legal and operational support is confirmed.
- Add a property reference and distinct property/offer fields, including offer status, unit price/currency/definition, total units, available units and availability timestamp.
- Replace generic percentage-return fields with explicitly typed gross/net rental yield and historical/projected return measures, each with methodology, period, source, date and approval.
- Explain unit/token pricing and availability without implying direct title ownership or guaranteed liquidity.
- Keep quarterly distributions as a stakeholder proposal, not a public promise.
- Exclude aggregate homepage metrics until sourced, defined, dated and approved.

**Repository image note:** The original screenshot was inspected from the uploaded conversation attachment (637 × 2048). It has not been committed as a binary file because the available repository file-writing action accepts UTF-8 text or base64 text only, and no direct binary attachment handoff is available in this session. Target path when upload is available: `docs/references/renxt-listing-preview.webp`. This limitation does not block the data/content work. Do not use a guessed sandbox link or claim the image is present in the branch.


---

## 16. Homepage “Know what you are considering” — selected direction and refinement

**User decision:** On 22 December 2026, the user selected **The Due-Diligence Dossier** direction after reviewing the initial concept and explicitly asked for senior design judgement before proceeding.

### 16.1 Design recommendation

Proceed with a **digital editorial dossier**, not a literal physical binder as the visual language for the whole website.

Rationale:
- It gives the section a memorable and understandable mental model for the four investor review areas.
- It turns abstract legal, financial and evidence topics into a clear review framework.
- It differentiates this section from the Property Discovery marketplace experience.
- A literal leather folder, binder rings and stationery aesthetic across the site would over-literalise the metaphor and risk making Renxt feel like a luxury stationery brand rather than a clear property-investment marketplace.

### 16.2 Selected section content model

1. Property — asset identity, location and verified property facts.
2. Contractual interest — instrument, parties, rights and conditions.
3. Financial terms — fees, costs and explicitly defined financial measures.
4. Documents & exit — evidence, documents and transfer/exit conditions.

Keep the section inside the approved Public Website Wireframes V1.0 structure. This decision applies to this homepage section only; it does not restyle the whole site, reopen the approved hero or Property Discovery section, or alter the sitemap.

### 16.3 Refined visual concept presented

A second visual concept was generated to show the recommended digital editorial treatment:
- Four adjacent, softly layered evidence panels with restrained dossier tabs.
- Deep-green active tab and typography, warm ivory surfaces and restrained bronze markers.
- Property imagery appears only in the property panel.
- Structured information rows communicate the other three categories without inventing values.
- A left-side four-step explanation and existing discovery/process CTAs provide context.

The generated concept is illustrative only. Any visible sample property, values or data-like rows are not verified Renxt data and must be replaced with approved dynamic data or neutral loading/empty states. Do not copy its exact text or imagery as production claims.

### 16.4 Approval status and next gate

- Direction selected: **The Due-Diligence Dossier**.
- Refinement presented: **Digital Editorial Dossier**.
- Final visual approval: **Pending**.
- Implementation: **Not authorised yet**.

Next: user reviews the refined concept and explicitly approves it or requests changes. Only after final approval may this section be implemented. Preserve all other approved homepage sections.


## 17. Public Website V1.0 implementation decision — 22 December 2026

The user rejected the Digital Editorial Dossier and approved V1.0 as the stakeholder baseline. The earlier “Know what you are considering” review referred to the existing code in src/components/homepage-content.tsx and src/app/globals.css; it was not a complete homepage design. V1.0's Home thumbnail shows only the hero, so the homepage is being completed with the investor-first journey in docs/public-website-wireframes.md. Implement the nine public pages and gated legal routes, preserving Renxt's approved identity and approved Property Anatomy / Property Discovery directions where consistent. Do not invent property data, financial terms, legal rights, metrics, contact details or disconnected services. Competitor facts are discussion inputs only. Frontend implementation is approved; deployment is not.


## 18. Correction: prior V1.0 implementation was not a replica — 22 December 2026

The user inspected the earlier preview and correctly identified that it still displayed the rejected older homepage. Investigation confirmed the preview deployed the branch commit containing the older PropertyDiscovery/ArchitectureStack homepage. The previous Sections 52–53 in the chat summary overstated completion and visual fidelity; those claims are superseded.

A focused homepage rebuild was committed on feature-gpt:
- 049c370427adc1e62b31127df43a5303f8d1955c — new V1-inspired homepage composition.
- 803c6b15e4fdf463be20f228b5eb9b4488fbfbeb — responsive homepage styling using Renxt brand tokens.

The homepage now includes a left-aligned investor-first hero, architectural visual with a non-live featured-opportunity card, investor journey, benefits, marketplace empty state, review framework, trust, FAQs, owner/agent CTA and final discovery CTA. No live listing data, returns, prices, legal rights, regulatory badges or operating services have been fabricated.

**Known deviations / incomplete work**
- The hero's architectural illustration is CSS-generated and is not the photographic building image shown in the wireframe.
- The other eight public page templates and shared shell have not yet received a verified V1.0 visual rebuild.
- A successful source compile was reported by Next.js in the sandbox; the final exit status was not captured as a formal test record.
- No rendered browser screenshot comparison was obtained. Visual fidelity is therefore unverified.
- No deployment was made. The prior rejected preview URL must not be represented as the corrected result.

Continue implementation against the approved V1.0 screenshot and root AGENTS.md Section 37. Preserve all legal, data and disconnected-service guardrails. Do not deploy without separate approval.