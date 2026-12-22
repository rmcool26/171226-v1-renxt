# Renxt — Public Website Content and Data Requirements

**Scope:** Public website only  
**Prepared:** 22 December 2026  
**Working branch:** `feature-gpt`  
**Status:** Content architecture and data requirements; not approved legal copy or a launch sign-off  
**Depends on:** `AGENTS.md`, `docs/05-sitemap-and-ux-architecture.md` Section 20, `docs/06-content-strategy-and-copy.md`, `docs/competitor-analysis.md`, `docs/decisions-and-assumptions.md`

## 1. Scope decision

The current priority is the public Renxt website. This document deliberately does not define the investor dashboard, owner/agent dashboard, admin/reviewer interface, payment/investment execution, authentication implementation or backend architecture.

### In scope

- Public homepage: `/`
- Public property marketplace: `/properties`
- Public property detail: `/properties/[propertySlug]`
- Investor/process explainer: `/how-it-works`
- Contractual investment-model explainer: `/investment-model`
- Evidence, review and privacy explainer: `/trust`
- Public Transaction ID lookup and result: `/verify-transaction`, `/verify-transaction/[transactionId]` — conditional on authoritative data and privacy approval
- Public FAQs: `/faqs`
- Contact: `/contact`
- Legal documents: `/legal/terms`, `/legal/privacy`, `/legal/risk-disclosure`
- Secondary property-owner/agent entry: `/list-your-property`
- Optional company information: `/about`, only when verified company facts are supplied

### Explicitly out of scope for this stage

- Investor portfolio and authenticated account pages
- Owner/agent dashboard and submission wizard
- Admin/reviewer portal
- Investment allocation/payment execution
- KYC, document upload services and account authentication
- Live property inventory or Transaction ID integration work
- New wireframes, visual concepts, design-system changes or code implementation

The public website must not pretend these disconnected services are operational. Public pages may explain a future or conditional step only when clearly labelled and approved.

## 2. Public website goal and audience

**Primary audience:** Prospective investors evaluating property-linked contractual investment opportunities in the UAE launch context.

**Secondary audience:** Property owners and authorised agents considering submitting an asset for Renxt review.

The public site should help a first-time investor answer, in order:

1. What is Renxt and what can I explore here?
2. Which property listings are actually available to review?
3. What is the underlying property, where is it and what evidence is available?
4. What contractual interest is offered, and which entity/parties are involved?
5. What are the costs, risks, conditions, income/distribution terms and exit restrictions?
6. What does Renxt's publication review mean, and what does it not mean?
7. What is the real next step, and is it currently available?

The owner/agent route remains visible but secondary. The public website is not a conventional brokerage lead-generation site and must not make listing submission the primary conversion.

## 3. Route priority and launch treatment

| Priority | Route | Public job | Launch treatment |
|---|---|---|---|
| P0 | `/` | Explain Renxt and route investors to discovery. | Can publish with approved positioning and honest preview boundaries. |
| P0 | `/properties` | Browse published property opportunities. | Requires approved live inventory. If no live inventory/service exists, present a clearly labelled preview or non-availability state; do not fabricate cards. |
| P0 | `/properties/[propertySlug]` | Help assess one asset and its specific offering. | Requires an approved public listing record and approved field/document visibility. No invented demo property presented as real. |
| P0 | `/how-it-works` | Explain submission, review, publication and the investor review path. | Publish only steps and responsibilities Renxt has confirmed. |
| P0 | `/investment-model` | Explain the actual contractual instrument, parties and investor rights. | Do not publish as a definitive explanation until UAE-qualified legal and client approval is supplied. |
| P0 | `/trust` | Explain publication review, evidence sources, limitations and privacy boundaries. | Publish only the actual review policy and evidence practices. Avoid generic trust claims. |
| Conditional | `/verify-transaction` and result | Look up a public transaction record. | Do not present a working verification experience until connected to the authoritative source, status definitions and approved public-field whitelist. |
| P0 | `/faqs` | Answer only questions supported by approved product facts. | Unresolved legal/financial answers must remain unpublished or explicitly say details are not yet available. |
| P0 | `/contact` | Provide a real support route. | Requires verified contact details and an operating inbox/response owner. |
| P0 | Legal routes | Provide approved terms, privacy and risk documents. | Counsel-approved, jurisdiction-appropriate versions required before relevant activity/collection. |
| P1 secondary | `/list-your-property` | Explain how an owner/agent can put a property forward. | Requires confirmed submission route, review scope and contact/entry mechanism. Do not promise publication. |
| P2 optional | `/about` | Give verified company background. | Defer if incorporation, leadership and company details are not approved. |

### Route consolidation and exclusions

- `/process` is not a separate page. Consolidate any unique useful content into `/how-it-works`.
- `/properties/[propertySlug]/invest` is not part of the public information-site launch. It remains gated until the instrument, eligibility, disclosures, calculations, payments and transaction records are approved and operational.
- `/portfolio` and sign-in are product/account surfaces, not public marketing pages in this scope.
- Do not publish an empty `/learn` or `/insights` destination.
- The mobile-app promotion block must remain out of launch copy until official availability, supported devices and store URLs are confirmed. Existing draft wording that says the app is available is not publishable yet.

## 4. Page-by-page content requirements

### 4.1 Home — `/`

**User job:** Understand Renxt quickly and choose the investor discovery path.

**Primary action:** Explore properties.  
**Secondary action:** How it works.  
**Secondary utility:** Verify a transaction only if the lookup is live; otherwise do not imply the service is available.

**Required content**
- Plain-language description of Renxt as a property marketplace for reviewing property-linked opportunities.
- Approved brand line: “Know the asset. Understand the interest.”
- Clear statement that public listings are approved for publication by Renxt, not automatically legally verified or investment-approved.
- Direct path to property discovery.
- Concise explanation of the four investor review topics: property, contractual interest, numbers/costs, and exit/transfer conditions.
- Short explanation of submission → Renxt review → publication → investor review, limited to confirmed operational steps.
- Contextual route to investment-model and trust explanations.
- Secondary owner/agent submission path near the end of the journey.
- Clear preview/non-availability language wherever inventory or transaction services are disconnected.

**Required source/data**
- Approved company/product description and brand line.
- Current public inventory count only if sourced from the live inventory service and time-stamped.
- Confirmed listing review steps and approved terminology.
- Real, licensed Renxt/property imagery or clearly labelled illustrative artwork.
- Working destinations for every visible CTA.

**States and exclusions**
- Do not show fabricated property cards, investor numbers, yields, transaction counts, regulator badges, testimonials, app-store badges or partner logos.
- If no listings are available, link to the marketplace's honest empty state rather than implying inventory exists.
- Remove mobile-app availability copy until the app's existence, status, URLs and device support are confirmed.
- If Transaction ID lookup is disconnected, label it unavailable or remove the CTA; never imply a lookup took place.

**Existing draft status:** The approved brand line and homepage copy framework exist in `docs/06-content-strategy-and-copy.md`. Existing approved visual decisions are not reopened by this content task.

### 4.2 Properties — `/properties`

**User job:** Find and compare only public, approved listings.

**Primary action:** Open a property detail page.

**Required content/data**
- Search by property title and approved location text.
- Category taxonomy: residential, hospitality and commercial, only where actual inventory supports it.
- Location/community.
- Public listing status with a defined status dictionary.
- Last-updated date.
- A concise property summary and approved cover image.
- Result count derived from the actual result set.
- Filters limited to fields populated consistently across published inventory.
- Sorting only on fields with comparable values and reliable timestamps.

**Minimum filter set**
- Location/community.
- Asset category.
- Status only if the status taxonomy and current source are approved.
- Amount/price only after a comparable, legally approved investment amount field exists.

**Do not add at launch without evidence**
- Yield/return filters.
- Availability/allocation filters.
- Bedrooms/bathrooms as universal filters across residential, hospitality and commercial.
- Map view unless enough records have reliable geocodes and it solves a demonstrated search task.
- Price sorting unless the price definition/currency and comparability are confirmed.

**Required states**
- Loading.
- Results.
- No inventory.
- No results for query/filters.
- Service error/retry.
- Stale-data/update timestamp where applicable.

Only listings in the approved public state may be returned or indexed. Draft, submitted, under-review, changes-requested and rejected records must never leak into public results.

### 4.3 Property detail — `/properties/[propertySlug]`

**User job:** Understand the asset and the exact offering before deciding what to do next. This is the central public decision page.

**Required sections and fields**

1. **Identity**
   - Public title, category, location/community, public status, last-updated date.
   - Property images with captions, alt text, source and usage rights.
   - Exact address only if approved for public disclosure.

2. **Property overview**
   - Description approved for public use.
   - Property type, area and measurement unit, configuration where relevant, condition, use/occupancy/operating status where verified.
   - Distinguish unknown/not supplied from zero or not applicable.

3. **Contractual interest**
   - Legal instrument name and version.
   - Issuer/obligor and relevant contractual parties.
   - Registered title holder and applicable jurisdiction.
   - What the investor receives and does not receive.
   - Rights, obligations, limitations, governing law and remedies.
   - Token/record function and whether it is evidence of a contractual claim, a registry entry or something else.
   - All wording and field visibility require client and UAE-qualified legal approval.

4. **Financial terms**
   - Offer size, unit/token definition, unit price, minimum amount, currency, fees, taxes/deductions, term and any availability/allocation.
   - Historical income/distribution records versus projections/illustrations clearly separated.
   - Distribution calculation, frequency, waterfall and conditions.
   - Every amount must have currency, unit, source, as-of date, status (actual/historical/current/assumption/projection) and approved methodology.
   - No figure is displayed until its source, calculation and disclosure are approved.

5. **Valuation and evidence**
   - Valuation amount/currency, date, valuer/provider, methodology/basis, scope and report.
   - Distinguish independent reports from owner/agent-supplied information.
   - Show the document's source, date, version and public access permission.

6. **Fees, risks and exit**
   - Entry/ongoing/management/transaction/exit costs as applicable.
   - Material risks, vacancy/operating/market/legal risks where relevant.
   - Term, lock-in, transfer, redemption, resale or exit mechanism and limitations.
   - Conditions under which an investor may not be able to exit.
   - These must match the approved offer documents; do not infer from competitor platforms.

7. **Documents**
   - Document title/type, issuer/source, document date, version, publication date, file format and access level.
   - Redaction and public disclosure approval.
   - Download/view action only if the file is actually accessible and permissions are enforced.

8. **Next step**
   - Contact/enquiry route if live and staffed.
   - Investment action only if the complete investment journey is legally and technically approved.
   - If the offer is not open or the next step is not available, state that plainly.

**Critical rule:** Never gate essential public offer information or available public documents behind sign-in merely to force account creation. Never show missing financial values as zeros, estimates or placeholder figures.

### 4.4 How it works — `/how-it-works`

**User job:** Understand the actual process and the boundary between listing review and investment.

**Required content**
- Owner/agent submits property details and evidence.
- Renxt review step, including the actual review scope and what can be requested/declined.
- Publication only after Renxt approval.
- Investor reviews the property, contractual terms, evidence, fees and risks.
- Any onboarding, eligibility, commitment, payment, record issuance or ongoing reporting steps only after they are confirmed and operational.
- Clear note that publication approval is not a title guarantee, valuation guarantee, legal opinion, investment approval or performance assurance.

**Required source/data**
- Approved workflow owner and step definitions.
- Actual submission checklist and review policy.
- Review status definitions and permitted turnaround language.
- Approved investor process, if any.

Do not show property management, rent collection, title transfer, token issuance, distributions or exit as Renxt services until the responsible party, contractual duty and evidence are confirmed.

### 4.5 Investment model — `/investment-model`

**User job:** Understand what the investor is legally and economically receiving.

**Publication status:** Blocked pending client/legal inputs.

**Required content before publication**
- Exact instrument and contractual structure.
- Issuer/obligor and all relevant entities/parties.
- Title holder and relationship between title holder, issuer, platform and investor.
- Rights and obligations against each party.
- What a token represents and what it does not represent.
- Register/custody/record-keeping mechanism and authoritative record source.
- Governing law, dispute process and investor remedies.
- Economic entitlement, income/distribution waterfall, deductions and timing.
- Term, lock-in, transferability, redemption, resale and exit mechanics.
- Insolvency, default, enforcement and material counterparty risks.
- Eligible investor categories, residency restrictions, marketing/offering limitations and relevant regulatory permissions.
- Fees and all material costs.

**Required evidence**
- Executed or counsel-approved contractual documents.
- Current entity and title records.
- Approved offer terms and disclosure pack.
- UAE-qualified legal review and exact permitted public wording.

Until then, do not publish a definitive token/legal explanation. The phrase “contractual token model” is a working business category, not a complete legal description.

### 4.6 Trust — `/trust`

**User job:** Understand what Renxt checks, what evidence is available and what the public status means.

**Required content**
- The actual publication-review policy and its scope.
- Which information is owner/agent supplied and which is independently sourced.
- Which reports/documents may be available and how source/date/version are shown.
- What “approved for publication” means and explicitly does not mean.
- How corrections, updates and stale information are handled.
- Privacy boundary for public records and private investor information.
- Clear link to the formal risk disclosure.

**Required source/data**
- Written Renxt review policy.
- Evidence checklist and reviewer responsibilities.
- Approved list of independent providers/valuers, if any.
- Public/private document classification.
- Privacy and access-control policy.

Do not use trust badges, “verified property”, “fully vetted”, “secure”, “protected”, “compliant” or regulator/partner logos without substantiation and approval. Do not describe publication review as investment due diligence unless that is the exact documented scope.

### 4.7 Transaction lookup — `/verify-transaction` and result

**User job:** Check a public record by Transaction ID without exposing private investor information.

**Publication status:** Blocked as a working feature until the authoritative record service is connected and privacy-approved.

**Required system/data**
- Transaction ID format, uniqueness and validation rules.
- Authoritative source of truth and accountable record owner.
- Exact public status dictionary and transition rules.
- Public field whitelist, with a reason each field is public.
- Explicit exclusions for investor name/contact, KYC, bank/source-of-funds, private account data, balances and non-public documents.
- Result freshness timestamp, source and last-updated time.
- Rate limiting, abuse protection, enumeration resistance and safe error behavior.
- Privacy/legal approval and tested access control.

**Result states**
- Valid public record found.
- No matching record.
- Invalid ID format.
- Record unavailable/service error.
- Record status pending/in progress only if that status is defined and public.
- Stale/unavailable source where appropriate.

The wording must explain that a public record lookup is not, by itself, proof of legal title, beneficial ownership, identity, settlement, blockchain validation or future performance.

If the authoritative service is not connected, remove the functional form/CTA or present an explicit “not available yet” explanation. A local mock response must never be described as a verified record.

### 4.8 FAQs — `/faqs`

**User job:** Resolve common questions using the same approved source of truth as the main pages.

**Recommended categories**
- Renxt and the marketplace.
- Finding and understanding a property.
- Contractual investment structure.
- Fees, income/distributions and risks.
- Eligibility and the actual investment process.
- Transaction IDs and privacy.
- Owners and agents.
- Contact and support.

**Required content controls**
- Every answer has an internal source/owner and review date.
- Legal, financial and eligibility answers match approved documents.
- Do not answer unknowns with general market practice or competitor rules.
- Remove questions that imply a feature exists when it does not.
- Add an answer only when it reduces a real user uncertainty and is consistent with the relevant page.

### 4.9 Contact — `/contact`

**User job:** Reach the correct Renxt team for a real enquiry.

**Required content/data**
- Verified legal/company name where required.
- Real monitored email address and/or phone number.
- Office address only if approved for public display.
- Support hours and response expectations only if operationally defined.
- Enquiry categories only if there is an owner and routing process.
- Form fields, purpose, retention period, privacy notice and consent language if collecting personal information.
- Confirmation and failure states; do not claim an enquiry was sent unless the service confirms it.

If there is no monitored channel or working form integration, publish only the verified contact route. Do not show a fake form success.

### 4.10 Legal pages

**Routes:** `/legal/terms`, `/legal/privacy`, `/legal/risk-disclosure`.

**Required inputs**
- Legal entity name, jurisdiction, registered address and contact.
- Website/platform role and service description.
- Applicable offering/investment terms and parties.
- Eligibility and jurisdiction restrictions.
- Risk factors specific to the actual instrument and assets.
- Fees, conflicts, complaints and dispute processes where applicable.
- Personal data categories, purposes, lawful basis, processors, retention, cross-border transfers, user rights and contact.
- Cookies/tracking only if actually used.
- Effective date, version, document owner and counsel approval.

These documents must be drafted/reviewed by qualified counsel for the actual business and jurisdictions. Do not create pseudo-legal filler or publish a generic template as Renxt's final terms.

### 4.11 List your property — `/list-your-property` (secondary)

**User job:** Understand whether and how to submit a property for Renxt review.

**Required content**
- Who may submit: owner or authorised agent, with exact authority evidence requirements.
- Property categories accepted.
- Information/documents required.
- What Renxt reviews and possible outcomes.
- What publication approval means and does not mean.
- Whether submission creates any obligation or fee.
- Actual submission route and support contact.
- Privacy/data use and document retention.

Do not promise acceptance, publication, a response time or investment funding unless documented. Keep the route visually and navigationally secondary to Explore properties.

### 4.12 About — `/about` (optional)

Publish only after receiving verified company name, incorporation details, leadership/team bios, office/location and approved company description. If these are not available, defer the page or provide only a minimal factual company statement approved by the client. No invented history, mission claims, team portraits or operating metrics.

## 5. Shared public data requirements

### 5.1 Listing record

Every public listing needs a controlled record with, at minimum:

| Field | Requirement | Public rule |
|---|---|---|
| Stable ID and slug | Unique, non-recycled identifier | Slug public; internal ID may remain private |
| Title and summary | Approved editorial text | Public |
| Asset category | Controlled taxonomy | Public |
| Location/community | Standardised display value | Public only to approved precision |
| Address/geolocation | Verified source and disclosure decision | Do not expose exact address by default |
| Public status | Approved status dictionary | Public status only |
| Publication/update dates | Reliable timestamps | Public |
| Property facts | Field, unit, source, date and verification state | Show approved fields only |
| Images | Source, licence/permission, caption, alt text | Public only with rights |
| Description | Submitted and editorially approved version | Public |
| Review metadata | Reviewer, decision, reason, evidence | Internal; only approved status/explanation public |
| Related documents | Document ID, type, source, date, version, visibility, redaction state | Public only when explicitly approved |

### 5.2 Financial and contractual data

A financial/contractual field must carry: value, currency/unit, definition, source document, source date, calculation/methodology where relevant, actual vs historical vs current vs assumption vs projection label, approval owner and publication permission.

Required potential fields include:
- Instrument, issuer/obligor, parties, title holder and jurisdiction.
- Token/unit definition, price, minimum, offer size and availability.
- Fees, taxes, deductions and total-cost formula.
- Income/distribution entitlement, calculation, frequency, conditions and historical records.
- Term, lock-in, transfer, redemption and exit restrictions.
- Material risk factors and eligibility rules.

All are hidden until the corresponding source and legal approval exist. “Not supplied” must not be rendered as zero, “0%”, “N/A” or a made-up estimate.

### 5.3 Document record

Each document should have:
- Document title and type.
- Issuer/author/source.
- Document date and upload/publication date.
- Version and current/superseded state.
- Public/private access classification.
- Redaction and legal publication approval.
- File format, size and accessible URL.
- Expiry/review date where relevant.

Never expose an owner/agent's private identity documents, investor KYC, bank/source-of-funds records, internal reviewer notes or confidential contracts through public document links.

## 6. Global content and interface requirements

- Use the approved voice: clear, measured, grounded and approachable.
- Keep “Know the asset. Understand the interest.” as the approved strategic line; do not repeat it on every page.
- Use “approved for publication by Renxt”, not “legally verified” or “investment approved”.
- Use “contractual interest” as a temporary neutral phrase only; final legal naming requires counsel/client approval.
- Every material figure shows currency/unit, source, date and whether actual, historical or projected.
- Every CTA must lead to a working destination or be clearly unavailable.
- Every form must have a real processing endpoint, privacy purpose, validation and success/failure behavior before being presented as functional.
- Keep owner/agent content secondary.
- Do not use fake reviews, testimonials, investor counts, transaction totals, partner logos, regulator marks or generic trust badges.
- Avoid empty content hub pages and repeated feature-card sections.
- Existing approved brand identity and visual design remain unchanged by this requirements document.

## 7. SEO and indexation requirements

- Unique title, meta description and one clear H1 per indexable public page.
- Index only approved, genuinely public property pages with useful, non-duplicative information.
- Noindex drafts, private routes, account pages, preview variants, search/filter URL combinations that create thin duplicates, and transaction result pages containing personal or sensitive data.
- Do not generate structured data for unsupported offers, valuations, ratings, availability or returns.
- Use canonical URLs only after the production domain is confirmed.
- Use descriptive alt text for meaningful property images; decorative illustration should have empty alt text or be hidden from assistive technology as appropriate.
- SEO copy must reflect the actual UAE market and approved offering; do not target other jurisdictions or claim regulatory status without approval.

## 8. Content and asset inventory

| Content/asset | Status | Dependency / owner |
|---|---|---|
| Brand line and voice | Approved working direction | Existing brand documents |
| Public product description | Draft exists; final client sign-off | Renxt stakeholder |
| Homepage content outline | Draft exists | Preserve approved visual decisions |
| Property inventory and listing records | Client input required | Product/operations |
| Property photography and usage rights | Client input required | Asset owner/marketing |
| Property facts and location disclosure | Client input required | Asset owner/operations |
| Valuation and due-diligence reports | Client/legal input required | Issuer/valuer/legal |
| Contractual instrument and rights | Client/legal input required | UAE-qualified counsel |
| Fees, distribution and exit terms | Client/commercial/legal input required | Product/finance/legal |
| Review policy and status definitions | Client input required | Renxt operations |
| Transaction ID source and public fields | Client/engineering/privacy input required | System owner/legal |
| Contact details and support process | Client input required | Company operations |
| Terms, privacy and risk disclosures | Counsel approval required | UAE-qualified counsel |
| Owner/agent eligibility and intake requirements | Client input required | Operations/legal |
| Official mobile app links and availability | Not confirmed; omit | Client/product |
| Company/about facts | Client input required; optional | Company/legal |

## 9. Priority client inputs

These are the dependencies that most directly determine whether public copy can be finalised. They are recorded here, not asked again as a form.

### P0 — blocks investment claims and property detail
1. Exact contractual instrument, issuer/obligor, title holder, parties and investor rights.
2. Token/record meaning, register/custody/record source and legal limitations.
3. Fees, minimum/price/unit rules, term, distribution entitlement/calculation/frequency and exit/transfer restrictions.
4. UAE regulatory permissions, offering restrictions and investor eligibility.
5. Approved property inventory, fields, source evidence, images and publication permissions.
6. Review policy: what Renxt checks, who checks it and what publication approval confirms.

### P0 — blocks specific public services
7. Transaction ID authoritative source, status dictionary, public field whitelist and privacy approval.
8. Verified support email/phone, monitored owner and contact response process.
9. Legal entity identity and counsel-approved terms, privacy notice and risk disclosure.

### P1 — secondary pathways
10. Owner/agent submission checklist, authority proof, document requirements, submission route and review-status rules.
11. Verified company/about information.
12. Official mobile-app availability and store links, if the app is to be promoted.

## 10. Release gates

The public site is ready for a given route only when:
- All visible factual claims have a named source and approval owner.
- The route has real, current content or a truthful unavailable/empty state.
- Public data and documents have explicit disclosure permission.
- Legal and financial statements match approved Renxt documents.
- Forms and CTAs work end-to-end or are clearly presented as unavailable.
- Privacy and access controls prevent exposure of private records.
- Metadata and indexation match the route's public status.
- Responsive, keyboard, focus, contrast and content QA are completed during the appropriate later QA stage.

**Current stage result:** The public website's content structure and data dependencies are defined. This does not approve final publication copy, complete the legal/business inputs, connect any service, approve a redesign or authorise implementation.

**Next stage after user approval:** finalise the public website content/copy using the approved facts and this requirements matrix. Only after content is stable should the project proceed to the next planned UX wireframe stage. Stop here.


---

## 11. Listing-preview data clarification — approved 22 December 2026

The user approved the six proposed data/content clarifications derived from the supplied listing-preview screenshot. The screenshot is a product/data reference only; its visual design must not influence the planned public website design.

### 11.1 Marketplace taxonomy

Add a controlled `marketplace_type` field:
- `primary`
- `secondary`
- `unspecified` (internal only; do not render as a public category)

Do not expose a Secondary Marketplace tab/filter or imply resale/secondary liquidity until Renxt confirms the capability is legally permitted, operationally supported and populated with eligible offers. If not confirmed, keep the distinction internal or show only the available marketplace category.

Discovery taxonomy may include:
- Fractional property opportunities
- All properties

Only render categories supported by actual approved inventory. Do not treat “fractional” as a legal ownership description; explain the approved contractual interest on the detail page.

### 11.2 Expanded listing and offer data contract

Add these fields to the shared listing/offer schema. Fields remain nullable and hidden unless sourced, approved and relevant:

| Field | Type / definition | Public display rule |
|---|---|---|
| `property_reference` | Stable human-readable public reference (e.g. TSTTKN001 is screenshot-only example) | Public if approved; never reuse screenshot example |
| `property_title` | Approved listing title | Public |
| `property_slug` | Stable URL slug | Public |
| `asset_type` | Controlled asset category | Public |
| `location_display` | Approved community/city/area text | Public |
| `summary` | Short approved property/offer description | Public |
| `media[]` | Image/video URL, source, licence/permission, alt text | Public only with usage rights |
| `marketplace_type` | Primary / secondary / unspecified | Public only when supported |
| `listing_status` | Publication lifecycle status | Public status only; internal review states hidden |
| `offer_status` | Draft / upcoming / open / fully allocated / closed / withdrawn (exact public dictionary requires product approval) | Render only approved public states |
| `unit_label` | Approved name for a token/unit/share | Must not imply direct property title |
| `unit_price` | Numeric price | Show only with currency and unit definition |
| `currency` | ISO currency code | Required whenever a monetary value is displayed |
| `total_units` | Total units offered | Public only if approved |
| `available_units` | Units remaining at source timestamp | Public only if live/reliable and clearly timestamped |
| `availability_updated_at` | Source timestamp for availability | Show near availability |
| `offer_target` | Total offering amount | Public only with currency, definition and approval |
| `last_updated_at` | Last content/data update | Public |
| `source_reference` | Internal evidence/source identifier | Internal; source attribution may be public if approved |

A property and its offer are related but distinct records. A property may have more than one offer or marketplace context over time. Do not overwrite historical offer terms when an offer closes or a new one is created.

### 11.3 Financial performance fields

Never store or display one ambiguous `return` percentage. Use separate typed measures where applicable:

- `gross_rental_yield`
- `net_rental_yield`
- `historical_return`
- `projected_return`
- `total_return` (only if its calculation is defined and approved)

Each measure must include:
- Numeric value and percentage unit.
- Explicit definition and calculation formula.
- Numerator/denominator and included/excluded costs.
- Period and annualisation convention.
- Property/offer scope.
- Source document/data owner.
- As-of date and reporting period.
- Classification: actual, historical, current estimate or projection.
- Approval owner and publication permission.

A percentage must not appear as a standalone badge or headline. Historical results are not forecasts; projections are not guarantees. Do not use a generic “return” label when the source's meaning is unclear.

### 11.4 Property detail and availability explanation

The property detail page should distinguish:
1. The underlying property and its facts.
2. The offer/marketplace record.
3. The unit/token/contractual interest being offered.
4. The number of units offered and, only if reliable, currently available.
5. The rights, costs, risks and transfer/exit conditions.

Show unit price with currency and an approved definition of one unit. Explain whether availability is live, periodically refreshed or indicative. If the feed is stale/unavailable, suppress the quantity and show an unavailable state rather than stale inventory.

### 11.5 Lifecycle language

The screenshot describes a journey involving property dossier review, funding a share, Renxt stewardship and quarterly collection. This is not proof that the services are operational or that the legal instrument creates ownership.

- Retain the client-provided quarterly-distribution concept only as an unresolved stakeholder proposal in `discussion.md`.
- Do not state that investors receive quarterly rental income until the instrument, calculation, operating cashflow, conditions, deductions, timing and counsel-approved terms are confirmed.
- Do not describe Renxt as deed steward, title holder, property manager, custodian or administrator unless the relevant entity and mandate are verified.
- Do not promise that an investment can be funded, allocated, transferred or sold unless that journey is live and approved.

### 11.6 Homepage aggregate metrics

Do not use aggregate portfolio/capital values, return percentages or property counts from the screenshot. A homepage metric may be published only with:
- authoritative data source and owner;
- exact definition and calculation;
- reporting date and refresh cadence;
- inclusion/exclusion rules;
- approval for public disclosure.

Until then, omit aggregate metrics rather than showing placeholders.

### 11.7 Screenshot handling

The source screenshot was supplied in the conversation and inspected at 637 × 2048 pixels. The repository binary attachment could not be created through the available GitHub file-writing interface in this pass. Do not claim it is committed. The user-facing source reference is documented in `discussion.md`; attach the original image at `docs/references/renxt-listing-preview.webp` when a binary upload path is available. This is a repository asset task only and does not block the approved content/data clarification.



## 12. Implementation approval update — 22 December 2026

The user's explicit approval to implement Public Website — Wireframes (V1.0) supersedes the earlier implementation exclusion in Section 1 for the current delivery stage. Scope is the nine public pages and gated legal routes; no private workspace, backend integration or investment execution. The homepage must extend beyond the hero thumbnail. The Dossier concept is rejected. All factual, financial, legal, privacy, operational and inventory guardrails remain in force. Frontend implementation approval is not legal approval or deployment approval.
