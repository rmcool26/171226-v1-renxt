# Renxt — Decisions and Assumptions Register

**Last updated:** 17 December 2026  
**Repository:** https://github.com/rmcool26/171226-v1-renxt

This is the running record of confirmed inputs, working assumptions, recommendations, approvals and unresolved client decisions. An entry marked “proposed” or “pending” is not an approved business fact or brand decision.

## Status key

- **Confirmed:** supplied explicitly by the client or verified from an authoritative project source.
- **Observed:** found in a repository or external source; does not establish a Renxt capability.
- **Assumption:** temporary and reversible, used to make progress without pretending an unknown is true.
- **Proposed:** recommendation awaiting client approval.
- **Pending input:** requires the client or qualified professional review.
- **Not checked:** no verification has been performed.

---

## 1. Confirmed project inputs

| ID | Item | Current record | Status / source |
|---|---|---|---|
| C01 | Working brand name | Renxt; the original description also writes ReNxt. | Confirmed as supplied; official spelling pending. Stage 00 |
| C02 | Supplied business description | “ReNxt breaks exceptional residential, hospitality, and commercial assets into titled fractional shares. You invest, we steward the deed, and rental yield flows back to you every quarter.” | Confirmed as client-provided wording only; claims not independently verified. Stage 00 |
| C03 | Existing client website | http://122.176.104.244:3016/ | Client-supplied URL; not reliably inspected in web retrieval. Stage 00 |
| C04 | Named reference | https://prypco.com/mint | Client-supplied competitor/reference. Stage 00 |
| C05 | Project repository | https://github.com/rmcool26/171226-v1-renxt | Inspected repository; main branch contains project prompt pack and docs. |
| C06 | Website codebase | No application source, framework manifest, assets or tests were present in the inspected initial tree. | Observed at initial repository inspection; recheck before implementation. Stage 00 |

## 2. Stage decisions and workflow status

| ID | Decision / item | Record | Status |
|---|---|---|---|
| W01 | Prompt-pack workflow | Follow the repository's numbered prompt pack; deliver one stage at a time and do not silently produce later-stage work. | Confirmed by repository instructions |
| W02 | Stage order | Stage 00 completed, then user explicitly requested Stage 02 before Stage 01. Stage 02 was completed with that sequencing limitation recorded. Stage 01 remains outstanding. | Observed / user-directed sequence |
| W03 | Brand strategy approval | Client approved Territory A — Clarity before commitment — and the line “Know the asset. Understand the interest.” on 17 Dec 2026. Legal/business facts remain unconfirmed. | Approved strategic direction; conditional details remain pending |
| W04 | Stage 05 information architecture | User directed progression to Stage 05 on 17 Dec 2026. Recommended first release is education + enquiry, with qualified enquiry as the provisional primary conversion. | Documented in docs/05-sitemap-and-ux-architecture.md; provisional pending Stage 01 |
| W05 | Repository instructions path | The active instruction file is at docs/AGENTS.md rather than the root recommended by START_HERE. It was not moved to avoid unrequested restructuring. | Observed |

## 3. Business-model and legal inputs

| ID | Item | Current record | Status |
|---|---|---|---|
| L01 | Incorporation / property jurisdictions | Not supplied. | [CLIENT INPUT REQUIRED] |
| L02 | Legal investor interest | Unknown: could be direct registered co-ownership, SPV/company shares, trust/REIT units, tokenized interest or another instrument. | [CLIENT INPUT REQUIRED] |
| L03 | Property title holder | Unknown. | [CLIENT INPUT REQUIRED] |
| L04 | Meaning of “steward the deed” | Contractual and operational responsibilities not supplied. Responsible entity unknown. | [CLIENT INPUT REQUIRED] |
| L05 | Distribution terms | Quarterly rental yield is stated in the client brief but contractual status, deductions, conditions and payment records are unknown. | Client-described; verification pending |
| L06 | Regulatory status | No Renxt registration, licence, scheme or legal classification has been supplied or verified. | [CLIENT INPUT REQUIRED] / professional review |
| L07 | Investor eligibility | Target investor type, residency, jurisdiction, age and other restrictions unknown. | [CLIENT INPUT REQUIRED] |
| L08 | Business status | Pre-launch vs operating status, active assets, investor base and completed distributions unknown. | [CLIENT INPUT REQUIRED] |
| L09 | Product transaction scope | Unknown whether the initial offer is education/lead generation, property listings, onboarding or payment/investment functionality. | [CLIENT INPUT REQUIRED] |
| L10 | Pricing and commercial terms | Minimum investment, fees, lock-in, holding period, transfer and exit rules unknown. | [CLIENT INPUT REQUIRED] |

## 4. Stage 02 research observations

These are category and competitor observations, not facts about Renxt.

| ID | Observation | Implication |
|---|---|---|
| R01 | “Fractional real estate” covers different legal structures, including direct title co-ownership, SPV shares, SM-REIT units, tokenized interests and other contractual rights. | Renxt's investor instrument and property title holder must be named precisely. |
| R02 | SEBI's historical consultation material identified category concerns around title, valuation, disclosures, rental/outgoing data, governance and investor exits. | Website content should make property evidence, accountability, costs, risks and exit terms clear. This does not determine Renxt's legal classification. |
| R03 | PRYPCO Mint and SmartCrowd describe different UAE structures; Indian platform comparators also have differing models. | Do not copy competitor legal language or imply that products are equivalent. |
| R04 | Competitors use lifecycle explainers, structure pages, fee disclosures, investor FAQs and asset information to answer core investor questions. | These are content principles for later stages, not an approved sitemap. |
| R05 | No primary Renxt customer interviews or audience research data were available. | Audience segments remain hypotheses until validated. |
| R06 | Market, audience and competitive relevance depends on Renxt's as-yet-unconfirmed geography and instrument. | Stage 02's comparator set remains provisional. |

See docs/02-research-and-competitors.md for the source log, page observations and citations by source ID.

## 5. Stage 03 brand strategy recommendations

| ID | Decision | Recommendation | Status |
|---|---|---|---|
| B01 | Working name styling | Use “Renxt” consistently in working documents; confirm official spelling, registered name and pronunciation. | Proposed |
| B02 | Positioning territory | Territory A — “Clarity before commitment”. | Approved by user, 17 Dec 2026 |
| B03 | Strategic line | “Know the asset. Understand the interest.” | Approved by user, 17 Dec 2026 |
| B04 | Value proposition | Explain the property behind the investment: the interest held, the responsible parties and how rental income is handled. | Proposed; requires substantiating evidence |
| B05 | Audience | Use prospective investors considering fractional property investment as a category-level audience hypothesis only. | Assumption; Stage 01 to validate |
| B06 | Brand voice | Clear-minded, measured, grounded, responsible and approachable. | Proposed |
| B07 | Public claim language | Do not use “direct ownership”, “titled share”, “SEBI approved”, “guaranteed income”, “liquid anytime” or similar claims until the exact legal and operational evidence supports them. | Recommended guardrail |
| B08 | Differentiators | No verified Renxt differentiator established yet. Property evidence, interest clarity, visible stewardship and transparent income accounting are potential opportunities, not current facts. | Research conclusion |
| B09 | Visual identity attributes | Open-boundary R symbol, Pine/Ink/Paper palette, Inter typography, restrained editorial/architectural graphic language. | Implemented in Stage 04; legal/name clearance pending |

## 6. Stage 04 identity decisions and assets

| ID | Item | Record | Status |
|---|---|---|---|
| V01 | Logo concept | Open-boundary geometric R with a clay-accent diagonal. | Created; working identity |
| V02 | Primary palette | Pine #244B40, Ink #172723, Paper #F5F3EC, Chalk #FCFBF7, Sage #D9E3DA, Muted Green #596C63, Clay #82442F and Border #D7DED6. | Defined and documented |
| V03 | Typography | Inter / Inter Display; SIL Open Font License 1.1. Font files not bundled. | Selected; licence source recorded |
| V04 | SVG assets | Primary, stacked, mono, reversed, symbol, favicon and social avatar in public/brand/. | Created and committed |
| V05 | Website tokens | public/brand/renxt-tokens.css. | Created and committed |
| V06 | Brand name clearance | Official spelling/pronunciation, company name and trademark clearance not yet confirmed. | [CLIENT INPUT REQUIRED] |

## 7. Stage 05 sitemap and UX decisions

| ID | Decision / item | Record | Status |
|---|---|---|---|
| U01 | Provisional first-release model | Informational, educational and enquiry-led website until business status, legal route and transaction readiness are confirmed. | Recommended assumption; Stage 01 to validate |
| U02 | Primary conversion | Qualified enquiry / “Speak with the Renxt team”. | Proposed; client to confirm enquiry owner and channels |
| U03 | Core page set | Home, How It Works, Investment Structure (gated), Risks/Fees/Exit (gated), About, FAQs, Contact and legal/policy pages. | Provisional architecture |
| U04 | Conditional functionality | Property listings, investor login, KYC, payments, portfolio reporting and property-partner portal excluded until operational and legal prerequisites are confirmed. | Excluded from first-release recommendation |
| U05 | Enquiry data | Minimum fields only: name, email, optional phone, message; privacy/legal review and approved endpoint required. | UX recommendation; not implemented |
| U06 | Stage 01 dependency | Geography, ownership instrument/title-holder, investor eligibility, operating status, inventory, terms, contact owner and transaction scope are not confirmed. | [CLIENT INPUT REQUIRED] |

## 8. Working assumptions

| ID | Assumption | Why it is safe/reversible | Revisit when |
|---|---|---|---|
| A01 | The first public website should be treated as informational/educational until transactional scope is confirmed. | Avoids assuming a regulated or secure investment transaction flow. | Client confirms launch functionality and approvals. |
| A02 | The primary audience hypothesis is prospective investors interested in fractional property participation. | Directly follows the supplied business description, but does not assume eligibility. | Client confirms investor segments and geography. |
| A03 | Use “fractional investment interest” as a temporary general term, not a legal description. | Avoids conflating title ownership, units, shares, loans and tokens. | Counsel confirms the instrument and approved terminology. |
| A04 | Recommend clarity-led positioning before return-led positioning. | Supported by Stage 02 trust barriers; does not require a specific legal model if facts are explained precisely. | Client reviews and approves the territory. |
| A05 | No performance, property inventory, regulatory, testimonial or operating-history claims are published without evidence. | Prevents unsupported claims. | Evidence and approvals are supplied. |

## 9. Client inputs / approvals outstanding

### Critical business inputs

1. Renxt's incorporation jurisdiction and the jurisdictions where the properties are located.
2. Exact investor legal instrument and the entity that holds title to each property.
3. Investor eligibility and primary target audience.
4. Whether Renxt is pre-launch or already operating; whether properties, investors and actual distributions exist.
5. Initial website functionality: information/lead generation, property listings, onboarding or taking investments/payments.

### Brand and identity approvals

6. Official spelling and intended pronunciation: Renxt or ReNxt.
7. Approval or rejection of Territory A — Clarity before commitment.
8. Approval or revision of the strategic line: “Know the asset. Understand the interest.”
9. Confirmation of the role behind “we steward the deed” and evidence that supports a stewardship promise.

## 10. Change log

| Date | Change |
|---|---|
| 17 Dec 2026 | Created during Stage 03 to capture Stage 00 client inputs, Stage 02 research observations and Stage 03 provisional brand recommendations. |
| 17 Dec 2026 | Recorded user approval of Territory A and the strategic line; recorded Stage 04 logo, palette, typography, SVG assets and tokens. |
| 17 Dec 2026 | Recorded Stage 05 provisional education-and-enquiry sitemap, page priorities, journeys, footer/navigation and dependencies. |
