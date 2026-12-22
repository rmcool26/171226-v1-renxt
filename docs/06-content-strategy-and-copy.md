# Renxt — Content Strategy and Website Copy

**Stage:** 06 — Content strategy and website copy  
**Status:** Draft content system; factual, legal and operational review required before publication  
**Prepared:** 17 December 2026  
**Approved brand direction:** Clarity before commitment  
**Approved strategic line:** “Know the asset. Understand the interest.”  
**Source of truth:** docs/00-project-context.md, docs/02-research-and-competitors.md, docs/03-brand-strategy.md, docs/04-brand-guidelines.md, docs/05-sitemap-and-ux-architecture.md and docs/decisions-and-assumptions.md  
**Active prompt:** docs/prompts/06_CONTENT_STRATEGY_AND_COPY.md

---

## 1. Executive content direction

### 1.1 The job of the content

Renxt's content should help people understand three things before they take a consequential action:

1. **The property:** what is being listed, where it is, what evidence is available and when the information was last updated.
2. **The interest:** what the investor is legally receiving, which entity holds the property, what the relevant terms are and what remains uncertain.
3. **The record:** what Renxt's approval status and a public Transaction ID do—and do not—confirm.

The website is not a generic real-estate brochure. It is a public property marketplace supported by owner/agent submission, Renxt admin review, an investor-facing journey and a public transaction lookup. The copy must make those distinct steps understandable without suggesting that an admin listing approval is the same as legal due diligence, that a Transaction ID proves ownership, or that a displayed record guarantees an investment outcome.

### 1.2 Core message

**Approved brand line:**  
“Know the asset. Understand the interest.”

**Supporting message for the current frontend scope:**  
“Browse property listings reviewed by Renxt. Read the information attached to each listing, and check a transaction record using its Transaction ID.”

This supporting message describes the confirmed product experience. It does not state that every property is legally verified, that Renxt holds title, that an investor receives direct ownership, or that investment returns are assured.

**Short brand description — working draft:**  
“Renxt is a property marketplace where owners and agents can submit property listings for review. Visitors can explore listings approved for publication, review the information provided for each property and check public transaction records by Transaction ID.”

**One-line product description — working draft:**  
“Explore approved property listings and review the information behind each investment opportunity.”

**Primary audience actions:**
- Investor / visitor: explore properties, understand the listing, review the terms, check a transaction record.
- Owner / agent: understand the submission process, create an account, submit a property and track its review.
- Admin / reviewer: assess a submission, record a decision and manage the visible platform records.

Audience eligibility, geography and legal suitability are not confirmed. Do not describe the product as available to everyone.

### 1.3 Content principles

- Lead with the property and the actual information available, not a projected financial outcome.
- Explain who submitted a listing and what Renxt's review status means.
- Keep owner submission, admin approval, publication and investment as separate steps.
- Put fees, risks, eligibility, restrictions and the legal interest beside the relevant investment action—not only in the footer.
- Give every important figure a source, date, unit and status.
- Distinguish client-supplied statements, independent reports, historic actuals, current status and projections.
- Make the public Transaction ID experience useful while protecting private investor information.
- Use plain language, sentence case and direct CTAs.
- Never use urgency, scarcity or social proof that is not supported by real records.
- Use [CLIENT INPUT REQUIRED] for all unconfirmed legal, commercial, operational and company facts.

---

## 2. Editorial system

### 2.1 Voice

The approved strategic territory is **Clarity before commitment**. The writing should feel clear-minded, measured, grounded, responsible and approachable.

| Attribute | Write like this | Avoid |
|---|---|---|
| Clear-minded | “See the documents supplied for this property.” | “Get complete peace of mind.” |
| Measured | “Review the terms before continuing.” | “Don't miss this opportunity.” |
| Grounded | “The listing was submitted by an owner/agent and approved for publication by Renxt.” | “Every asset is handpicked and fully secured.” |
| Responsible | “The legal interest and title holder are shown in the approved property documents.” | “Own a piece of the property” before the legal interest is confirmed. |
| Approachable | “Need help understanding a listing? Contact Renxt.” | Dense legal language in ordinary interface messages. |

### 2.2 Language rules

**Preferred general terms**
- property listing
- approved listing
- property details
- listing review
- owner
- submitting agent
- investment information
- investment interest (temporary general term only)
- legal interest [final wording requires legal confirmation]
- title holder [must be populated from verified information]
- property documents
- valuation and valuation date
- transaction record
- Transaction ID
- public record
- distribution record [only when the product and record support it]

**Terms that remain conditional**
- fractional share
- titled share
- direct ownership
- co-owner / co-ownership
- deed stewardship
- SPV shares
- trust units / REIT units
- token / tokenization
- rental yield / rental income
- quarterly distribution
- guaranteed / assured income
- SEBI registered / regulated / approved
- blockchain verified / on-chain
- liquid / resale / exit
- investor protection

Use a conditional term only after the relevant legal or operational fact has been confirmed and approved. Stage 05 contains “Token Requests” and token-related admin screens because those labels appear in the portal walkthrough; this does not confirm that tokens are Renxt's customer-facing legal instrument.

### 2.3 Claim guardrails

| Claim area | Copy rule | Required evidence / client input |
|---|---|---|
| Legal ownership | Do not say an investor owns a title share, a part of the deed or the property directly. | [CLIENT INPUT REQUIRED: legal instrument, registered title holder, investor rights and supporting legal documents.] |
| Deed stewardship | Do not say “we steward the deed” as a factual service promise. | [CLIENT INPUT REQUIRED: exact responsible entity, contracted duties, custodian/manager roles and evidence.] |
| Income / yield | Do not state that rental income is paid quarterly or provide any rate/estimate. | [CLIENT INPUT REQUIRED: contractual distribution policy, frequency, deductions, actual history and calculation methodology.] |
| Regulatory status | Do not use “SEBI approved”, “regulated”, “licensed” or similar. | [CLIENT INPUT REQUIRED: legal entity, registration/licence, activity and exact regulator-approved wording.] |
| Property approval | Say “approved for publication by Renxt” rather than “legally verified” or “investment approved”. | [CLIENT INPUT REQUIRED: final review scope and approval wording.] |
| Valuation | Never publish an undated or unattributed property valuation. | [CLIENT INPUT REQUIRED: valuation report, provider/valuer, date, basis and permission to publish.] |
| Fees and returns | Do not invent minimums, price per unit, fees, gross/net returns or historical performance. | [CLIENT INPUT REQUIRED: approved offer terms and documented calculation rules.] |
| Eligibility | Do not say “open to everyone”. | [CLIENT INPUT REQUIRED: target audience, investor type, residency, age and jurisdiction restrictions.] |
| Transactions | Do not imply an internal Transaction ID is a blockchain hash. | [CLIENT INPUT REQUIRED: ID source, ledger/network (if any), status definitions and public fields.] |
| Security / privacy | Do not claim compliance or absolute security. | [CLIENT INPUT REQUIRED: approved privacy/security statements and professional review.] |

### 2.4 Anti-AI-slop checklist

Before approving any page, remove:
- Empty buzzwords such as “seamless”, “elevate”, “unlock”, “empower”, “cutting-edge”, “world-class”, “innovative”, “holistic”, “transformative”, “next-generation”, “robust” and “dynamic”.
- Unsupported superlatives such as “best”, “leading”, “exceptional”, “premium”, “exclusive” or “trusted”.
- Generic introductions such as “In today's fast-paced world” or “Welcome to the future of real estate”.
- Repeated “clarity / transparency / confidence” statements that do not add a specific fact or action.
- Three-card layouts with interchangeable copy.
- Empty proof sections, fake testimonials, invented statistics or placeholder logos styled as real partners.
- CTAs that imply a service or action that is not available.
- Unqualified “verified”, “secure”, “guaranteed”, “risk-free” or “approved” claims.

The approved brand line may appear where it adds meaning. Do not repeat it at the top of every page.

---

## 3. Global navigation, labels and reusable messages

### 3.1 Public header

| Element | Copy |
|---|---|
| Brand home link | Renxt |
| Primary nav | Properties |
| Nav | How It Works |
| Nav | Trust |
| Nav | Verify Transaction |
| Nav | Portfolio |
| Owner/agent CTA | List Your Property |
| Account action | Log in |
| Signed-in action | My account |
| Homepage primary CTA | Explore properties |
| Homepage secondary CTA | Verify a transaction |

### 3.2 Public footer

**Explore**
- Properties
- How It Works
- Process
- Trust

**Participate**
- List Your Property
- Portfolio
- FAQs

**Verify**
- Verify Transaction
- How transaction checks work

**Company**
- About
- Contact

**Legal**
- Risk Disclosure
- Terms and Conditions
- Privacy Notice

Footer disclaimer draft (publish only after legal review):  
“Property information and transaction records are provided for reference. Review the relevant property documents, legal terms and risk disclosures before making a decision. [CLIENT INPUT REQUIRED: approved risk statement and jurisdiction-specific wording.]”

### 3.3 Shared interface labels

| Use | Copy |
|---|---|
| Search | Search properties |
| Search placeholder | Search by property name or location |
| Filter button | Filters |
| Clear filters | Clear filters |
| Sort | Sort by |
| Apply | Apply |
| Cancel | Cancel |
| Save | Save |
| Save draft | Save draft |
| Continue | Continue |
| Back | Back |
| Close | Close |
| Edit | Edit |
| View details | View details |
| Download | Download |
| Upload file | Upload file |
| Remove file | Remove file |
| Submit | Submit for review |
| Retry | Try again |
| Go to dashboard | Go to dashboard |
| Contact | Contact Renxt |
| Required field marker | Required |
| Optional field marker | Optional |
| Updated timestamp label | Last updated |
| Document date label | Document date |
| Source label | Source |
| Status label | Status |

### 3.4 Global feedback messages

| State | Copy |
|---|---|
| General loading | Loading information… |
| Save in progress | Saving your changes… |
| Save success | Your changes have been saved. |
| Save failure | We couldn't save your changes. Please try again. |
| Generic load failure | This information couldn't be loaded. Try again. |
| No results | No results found. Try changing your search or filters. |
| No data yet | Nothing to show here yet. |
| Session expired | Your session has ended. Sign in again to continue. |
| Permission denied | You don't have access to this page. Contact your administrator if you think this is a mistake. |
| Unsaved changes | You have unsaved changes. Leave this page without saving? |
| File upload in progress | Uploading file… |
| File upload failure | This file couldn't be uploaded. Check the file and try again. |
| Network unavailable | We couldn't connect. Check your connection and try again. |

Use exact backend or integration feedback only where it is safe to display. Do not expose stack traces, private identifiers or internal service details.

---

## 4. Public website — page-by-page content and copy

## 4.1 Home — /

**Purpose:** Explain the Renxt property marketplace, make the investor's review path understandable and route each visitor to the appropriate product area.  
**Audience:** Public visitors, prospective investors, property owners and agents.  
**Primary CTA:** Explore properties.  
**Secondary CTA:** How Renxt works.  
**Supporting routes:** Verify a transaction, web sign-in, mobile app information and property submission.

### Homepage presentation revision — 17 December 2026

The original approved brand line remains unchanged. The homepage presentation is refined to feel more complete and product-led while staying within the verified frontend and factual boundaries.

**Hero**
- Eyebrow: PROPERTY MARKETPLACE
- H1: “Know the asset. Understand the interest.”
- Body: “Explore property listings reviewed for publication by Renxt. Examine the information available for each property and the terms that matter before you consider an investment.”
- Primary CTA: “Explore properties”
- Secondary CTA: “How Renxt works”
- Utility link: “Check a Transaction ID”
- Visual: Original architectural line illustration with explicit “Illustrative view / Not a live property listing” labels. Do not present this illustration as a Renxt asset or as a property photograph.

**Investor decision information**
- H2: “Four parts of the decision deserve a closer look.”
- 01 — The property: asset identity, location, current condition/use, dated information, photographs and supporting records.
- 02 — The legal interest: title holder, legal instrument, investor rights and restrictions as stated in approved documents.
- 03 — The numbers: costs, fees and any income information, with historical actuals, current figures, assumptions and projections distinguished by source and date.
- 04 — The way out: holding, transfer and exit conditions, relevant fees and the possibility that a buyer may not be available.
- Supporting note: terms depend on the specific property and its approved documents. No actual returns, minimums, price, costs or exit terms are invented.

**Marketplace lifecycle**
- H2: “A clear route from property submission to public listing.”
- 01 — A property is submitted: an owner or agent provides details and supporting material for review.
- 02 — Renxt reviews the submission: a property moves through the Renxt review process before publication.
- 03 — An approved listing is published: only properties approved for publication by Renxt should appear in the public marketplace.
- 04 — You review the available information: examine the listing details and terms made available before deciding what to do next.
- Caveat: publication approval is not a guarantee of title, valuation, legal compliance, investment performance or suitability.
- CTA: “See the full process”.

**Web and mobile access**
- H2: “Use Renxt on web or mobile.”
- Body: “Renxt is available through a web application and a mobile app. Choose the access route that works for you.”
- Web card: “Continue on the web.” The current repository's sign-in is a preview; authentication is not connected. CTA: “View web sign-in”.
- Mobile card: “Use the Renxt mobile app.” Direct users to contact Renxt for official download/device information until store links are provided. CTA: “Ask about the mobile app”.
- Visuals: simple decorative web/mobile device illustrations, explicitly labelled as not being live application screenshots.
- [CLIENT INPUT REQUIRED]: production web-app URL, official Android/iOS store URLs, mobile OS support and final app availability wording.

**Transaction records**
- H2: “Have a Transaction ID?”
- Body: “Check the public information and status associated with a Transaction ID, where an authoritative record is available.”
- CTA: “Check a transaction”.
- Caveat: a public record does not, by itself, prove identity, title, ownership or settlement.
- [CLIENT INPUT REQUIRED]: ID format, authoritative lookup source, public field whitelist and status definitions. Current lookup is a disconnected preview.

**Trust and publication review**
- H2: “Know what a status confirms—and what it does not.”
- Body: a listing marked approved for publication has passed Renxt's publication review. It is not a guarantee of title, valuation, legal compliance, future income or investment suitability.
- CTA: “Read how listing and transaction records work”.
- Do not add a generic security badge, regulator logo, third-party certification, or trust metric without verified evidence and publication approval.

**For property owners and agents**
- H2: “Have a property to put forward?”
- Body: “Start a property submission for Renxt review. Publication follows the review process; submitting a property does not guarantee that it will be listed.”
- CTA: “Submit a property”.

### Visual and interaction guidance
- Use a split editorial hero on desktop and a stacked hierarchy on mobile. Keep the architectural illustration in a bounded frame rather than a generic dashboard mockup.
- Use ruled, numbered rows for the decision checklist and a linear four-step process rather than interchangeable feature cards.
- Give web and mobile their own access panels; do not show fictitious app-store badges, screenshots or destinations.
- Keep the Transaction ID and publication caveats adjacent to their relevant actions.
- All sections must remain readable at 320px, 390px, 768px and desktop widths. Reduced-motion behavior remains governed by Stage 09.

### SEO
- Title: “Renxt | Property Marketplace and Transaction Records”
- Meta description: “Explore property listings reviewed by Renxt, review the information available for each property and check a public transaction record by Transaction ID.”
- H1: “Know the asset. Understand the interest.”

**Status:** Homepage copy and presentation updated in the frontend branch. Property inventory, property evidence, legal instrument, geography, eligibility, offer terms, official app-store links and live service integrations remain client input / not connected. Do not publish the preview as a live investment service.

---

## 4.2 Properties / Marketplace — /properties

**Purpose:** Help visitors find and compare only approved, published property listings.  
**Primary CTA:** View property details.  
**Search intent:** Property listings and investment opportunities; do not target jurisdiction-specific searches until geography is confirmed.

### Section outline and copy

**Page heading**
- H1: “Explore properties”
- Intro: “Browse property listings approved for publication by Renxt. Open a listing to review its location, details, supporting information and current status.”

**Search and filters**
- Search label: “Search properties”
- Placeholder: “Enter a property name or location”
- Filter groups: “Location”, “Property type”, “Listing status”, “Investment amount” [show only when supported by real listing data].
- Sort options: “Newest first”, “Oldest first”, “Price: low to high”, “Price: high to low” [show price sort only if the comparable price field is approved and populated].
- Result count: “{{resultCount}} properties”
- Clear action: “Clear filters”
- Empty search: “No properties match your search.”
- No active inventory: “There are no properties available to view right now. Please check again later.”
- Empty inventory secondary action: “Own or represent a property? You can submit it for review.”
- CTA: “List your property”
- Loading: “Loading property listings…”
- Error: “We couldn't load the property listings. Please try again.”
- Closed listing label: “Closed”
- Public listing label: “Approved listing”
- Do not show a draft, submitted, changes-requested or rejected listing publicly.

**Property card content pattern**
- Dynamic title: “{{property.title}}”
- Dynamic location: “{{property.location_display}}”
- Dynamic category: “{{property.category_label}}”
- Dynamic listing status: “{{property.public_status}}”
- Updated: “Information updated {{property.updated_at}}”
- Link: “View property”
- Optional investment fields must be shown only when approved: “Minimum amount”, “Unit price”, “Available allocation”, “Indicative rental information”.
- Do not publish a yield, occupancy, valuation, tenant, price, minimum amount or availability figure unless the value has a named source, date, unit and approved disclosure.

### SEO
- Title: “Explore Properties | Renxt”
- Meta description: “Browse property listings approved for publication by Renxt. Review property information, location and current listing status.”
- H1: Explore properties

**Status:** Structure and copy ready; real inventory, categories, field definitions and filters require client input.

---

## 4.3 Property detail — /properties/:propertySlug

**Purpose:** Present enough property-level information for a visitor to assess the listing before proceeding.  
**Primary CTA:** Continue to investment review, only for an approved and open listing.  
**Secondary CTA:** Ask a question / Verify a transaction where relevant.

### Section outline and copy

**Property identity**
- H1: “{{property.title}}”
- Location: “{{property.location_display}}”
- Category: “{{property.category_label}}”
- Status: “{{property.public_status}}”
- Updated: “Information last updated {{property.updated_at}}”
- Image caption: “{{image.caption}}” (only when supplied and accurate)

**Overview**
- H2: “About this property”
- Body template: “{{property.description}}”
- Support line: “The information on this page is based on the listing record and the documents identified below. Check the source and date of each important figure.”

**Property facts**
- H2: “Property details”
- Field labels: “Property type”, “Location”, “Address / area”, “Property area”, “Configuration”, “Property condition”, “Occupancy / operating status”.
- Show only fields supported by the submitted and approved listing record.

**Legal interest and title**
- H2: “The legal and investment structure”
- Draft body: “Review the legal interest offered for this property, the entity that holds the property and the documents that explain the arrangement.”
- Required structured fields: “Investor interest”, “Property title holder”, “Issuer / entity”, “Applicable jurisdiction”, “Investor rights”, “Transfer and exit terms”.
- Each field is [CLIENT INPUT REQUIRED] until the legal structure and approved offer documents are supplied.
- Do not show an investment CTA as available while these required fields are missing.

**Valuation and review information**
- H2: “Valuation and supporting information”
- Labels: “Valuation”, “Valuation date”, “Valuer / source”, “Report”, “Review status”.
- Helper: “A valuation is time-specific. Check the date, source and basis shown with the report.”
- Listing review note: “This listing has been approved for publication by Renxt. Approval for publication should not be read as a guarantee of value, title, returns or investment suitability.”
- Required evidence: Dated valuation, source, methodology and publication permission.

**Investment information**
- H2: “Investment details”
- Field labels: “Legal instrument”, “Unit / interest price”, “Minimum amount”, “Available allocation”, “Applicable fees”, “Holding period”, “Distribution terms”, “Transfer / exit conditions”.
- Every value: [CLIENT INPUT REQUIRED] until the approved product documents are available.
- Helper: “Review the offer documents and risk information before continuing.”
- CTA: “Continue to investment review” (only when the offer is approved and available).
- Disabled-state helper: “Investment details are not available for this listing yet.”

**Documents**
- H2: “Property documents”
- Intro: “Review the documents made available for this listing. Each file should show its document type, date and source.”
- File link: “View document” / “Download”
- Empty state: “No public documents have been added to this listing.”
- Access state: “This document is available only to authorised account holders.” (only if that visibility rule is implemented and approved)

**Risk and fees**
- H2: “Before you continue”
- Body: “Property investments involve risk. Review the approved risk disclosure, fees, legal terms and the conditions that apply to this property before making a decision.”
- Links: “Read risk disclosure”, “Review terms”
- Legal copy: [CLIENT INPUT REQUIRED: counsel-approved risk disclosures and property-specific terms.]

**Support**
- H2: “Questions about this property?”
- Body: “Contact Renxt with the property reference so the team can direct your question.”
- CTA: “Contact Renxt”

### SEO
- Title template: “{{property.title}} | Property Details | Renxt”
- Meta description template: “Review {{property.title}} in {{property.location_display}}. See the listing details, available documents and current status on Renxt.”
- H1: {{property.title}}
- Index only approved public listings. Exclude drafts, pending records and private portal pages.

**Status:** Copy framework ready; the property schema, legal information, disclosures and real asset data are [CLIENT INPUT REQUIRED].

---

## 4.4 Investment / allocation — /properties/:propertySlug/invest

**Purpose:** Guide a user through a transparent review of the proposed investment in an approved, open property.  
**Primary CTA:** Review investment details / Confirm and continue only when all legal and technical prerequisites are approved.  
**Publication gate:** This page must not imply that a live investment or payment can be completed until the business, legal, eligibility, calculation and transaction requirements are confirmed.

### Section outline and copy

**Page heading**
- H1: “Review this investment”
- Intro: “Check the property, the legal interest, the amount and the terms before you continue.”

**Property summary**
- Labels: “Property”, “Location”, “Listing status”, “Legal interest”
- Helper: “Make sure this is the property and investment information you intend to review.”

**Allocation**
- Label: “Investment amount” or “Number of units” — choose only after the approved instrument and unit model are confirmed.
- Helper: “Enter an amount within the limits shown for this property.” [CLIENT INPUT REQUIRED: limits and unit rules.]
- Validation: “Enter an amount to continue.” / “Enter a value within the available range.” / “This amount does not match the permitted unit increment.” (enable only if the approved rules support these validations.)

**Calculation summary**
- Rows: “Unit / interest price”, “Quantity”, “Gross amount”, “Fees”, “Taxes”, “Total”.
- Footnote: “The calculation is based on the terms and rates shown for this property. Review the offer documents before confirming.”
- Values and formulas: [CLIENT INPUT REQUIRED].

**Eligibility and account**
- Heading: “Sign in to continue”
- Body: “Sign in or create an account to continue to the next step. Additional eligibility checks may apply.”
- CTA: “Log in” / “Create account”
- Eligibility rules and questions: [CLIENT INPUT REQUIRED].

**Disclosure review**
- Heading: “Review the documents”
- Body: “Read the property information, offer terms and risk disclosures before continuing.”
- Checkbox label: “I confirm that I have reviewed the documents listed above.”
- Do not preselect acknowledgement boxes.
- Document list and acknowledgement wording: [CLIENT INPUT REQUIRED: approved offer and risk documents].

**Final review**
- H2: “Check your details”
- Body: “Review the property, amount, fees and terms. You can go back to make a change before continuing.”
- CTA: “Confirm and continue”
- Secondary CTA: “Go back”

**Processing and outcomes**
- Processing: “Your request is being processed. Keep this page open until the status is updated.”
- Pending: “Your transaction is pending. Save the Transaction ID and check the record again later.”
- Success: “Your transaction record has been created.” Use only after authoritative success from the connected transaction service.
- Failure: “The transaction could not be completed. No success has been recorded. Review the details or contact support.”
- Cancelled: “You cancelled this step. No completed transaction is shown.”
- Duplicate / uncertain outcome: “We couldn't confirm the final status. Check the Transaction ID or contact Renxt before trying again.”
- Receipt CTA: “View transaction record”
- Never manufacture a successful confirmation on the frontend.

### SEO
- Noindex: this is a transactional, account-gated route.
- Title: “Review Investment | Renxt”
- Meta description: Omit or use a neutral non-indexable description.

**Status:** Draft copy only; not launch-ready until all legal, eligibility, calculation, payment and status-source inputs are confirmed.

---

## 4.5 How It Works — /how-it-works

**Purpose:** Explain the confirmed listing-to-marketplace flow and the high-level investor path.  
**Primary CTA:** Explore properties.  
**Secondary CTA:** List your property.

### Section outline and copy

**Hero**
- H1: “A clear path from property submission to public listing.”
- Body: “Owners and agents submit property information for review. Renxt reviews each submission before an approved listing appears in the marketplace.”
- CTA: “Explore properties”
- Secondary: “List your property”

**For property owners and agents**
- H2: “Submit the property information”
- Body: “Start with an owner or agent account, complete the property submission and provide the supporting information requested in the form.”
- Link: “See listing requirements”
- Evidence needed: Final submission checklist and document requirements.

**Review**
- H2: “Renxt reviews the submission”
- Body: “The Renxt team reviews the information submitted. The listing may be approved, returned for changes or rejected.”
- Note: “A publication approval is not a substitute for independent legal, valuation or investment advice.”
- Evidence needed: Final review scope, service-level expectations if any, and reviewer authority.

**Public listing**
- H2: “Approved listings appear in the marketplace”
- Body: “Only listings approved by Renxt are shown publicly. Visitors can open a listing to review its details and the documents made available for it.”
- CTA: “Browse properties”

**Investment journey**
- H2: “Review the investment information”
- Body: “For a property with an active investment offer, review the legal interest, price, fees, risks and terms shown for that property before proceeding.”
- Note: “The exact investment structure and transaction steps depend on the approved product documents for the property.”
- Investment instrument, eligibility and payment process: [CLIENT INPUT REQUIRED].

**Transaction record**
- H2: “Check a transaction by its ID”
- Body: “Use the Transaction ID to look up the public record and see the status and information made available for that transaction.”
- CTA: “Verify a transaction”

### SEO
- Title: “How Renxt Works | Property Listing and Review Process”
- Meta description: “See how owners and agents submit properties, how Renxt reviews listings and how visitors can check public transaction records.”
- H1: A clear path from property submission to public listing.

**Status:** Draft ready for workflow verification; exact investment stages remain conditional.

---

## 4.6 Process — /process

**Purpose:** Provide a more detailed explanation of the visible operational steps without inventing legal or service responsibilities.  
**Primary CTA:** Explore properties / List your property.

### Section outline and copy

**Hero**
- H1: “See each step before you begin.”
- Body: “The Renxt marketplace brings property submission, review, publication and transaction records into one visible journey.”

**Stage 1 — Property submission**
- Body: “An owner or an agent submits the property details and supporting information through the listing form.”
- Link: “List your property”

**Stage 2 — Renxt review**
- Body: “The Renxt team reviews the submission. If more information is needed, the submitter can be asked to make changes.”
- Status labels: “Submitted”, “Under review”, “Changes requested”, “Approved”, “Rejected”.
- Note: Final status values and exact decision rules require client confirmation.

**Stage 3 — Publication**
- Body: “A listing approved by Renxt can be published in the public marketplace. Drafts and submissions still under review do not appear in public results.”
- Link: “Explore properties”

**Stage 4 — Property and investment review**
- Body: “Visitors can review the property information and, where an approved offer is available, examine the investment structure and terms.”
- Note: “The legal interest, fees, eligibility, risks and exit conditions must be read from the approved documents for that offer.”

**Stage 5 — Transaction record**
- Body: “A transaction record can be checked using its Transaction ID. The public result shows only the attributes approved for public display.”
- Link: “Verify a transaction”

**Stage 6 — Ongoing records**
- Body: “Where the platform provides approved account records, investors can review their own investment, transaction and distribution information after signing in.”
- Note: Availability and reporting cadence: [CLIENT INPUT REQUIRED].

**Proof and asset needs**
- Confirmed step owners, document samples, status definitions and real screenshots.
- No process diagram should show title transfer, property management, rent collection or distribution until those steps are confirmed.

### SEO
- Title: “Renxt Process | Submission, Review and Transaction Records”
- Meta description: “Understand the visible Renxt journey from property submission and review to marketplace publication and public transaction lookup.”
- H1: See each step before you begin.

**Status:** Draft ready with operational detail conditional on confirmation.

---

## 4.7 Trust — /trust

**Purpose:** Explain what users can inspect and what each status actually means.  
**Primary CTA:** Verify a transaction.  
**Secondary CTA:** Explore properties.

### Section outline and copy

**Hero**
- H1: “Know what a record tells you.”
- Body: “Review the information attached to a property listing and check the public status of a transaction using its Transaction ID.”

**Listing approval**
- H2: “What Renxt approval means”
- Body: “A listing shown in the marketplace has been approved by Renxt for publication.”
- Boundary note: “This publication status does not, on its own, guarantee title, valuation, legal compliance, investment performance or suitability.”
- Proof needed: Published review policy and clear list of checks completed by Renxt.

**Property evidence**
- H2: “Check the source and date”
- Body: “Important property information should identify its source and date. Review the documents made available for the listing and note whether a figure is an operator statement, an independent report or a historical record.”
- Required evidence: Real property documents, valuation records, source attribution, publication permission and update dates.

**Transaction records**
- H2: “Check a Transaction ID”
- Body: “Enter the ID to find the corresponding public record. The result shows the status and public fields available for that transaction.”
- CTA: “Verify a transaction”
- Boundary note: “A Transaction ID lookup is a record check. It does not by itself prove a person's identity, legal ownership, investment suitability or future performance.”

**Privacy**
- H2: “Public records should protect private information”
- Body: “The public result is limited to approved transaction details. Private investor identity, contact details, KYC documents and bank information must not appear in a public lookup.”
- Proof needed: Approved public field list, privacy policy and actual access-control behavior.

**Responsibilities**
- H2: “Know who is responsible”
- Body template: “{{responsible_entity_name}} is responsible for {{documented_responsibility}}.”
- This section must remain unpublished until the entity, contractual role and evidence are confirmed.

### SEO
- Title: “Trust and Transaction Transparency | Renxt”
- Meta description: “Understand Renxt listing approval, property information sources and what a public Transaction ID check can confirm.”
- H1: Know what a record tells you.

**Status:** Copy framework ready; substantive proof sections require client and legal input.

---

## 4.8 Verify a Transaction — /verify-transaction

**Purpose:** Let anyone enter a Transaction ID and check an approved public record without signing in.  
**Primary CTA:** Verify.

### Section outline and copy

**Hero**
- H1: “Verify a transaction”
- Body: “Enter the Transaction ID to look up its public record and current status.”
- Field label: “Transaction ID”
- Placeholder: “Enter Transaction ID”
- Helper: “Use the ID shown on your transaction confirmation.”
- CTA: “Verify transaction”
- Privacy note: “The public result does not display private investor identity or account information.”

**Form states**
- Required: “Enter a Transaction ID.”
- Invalid format: “Check the ID and enter it in the accepted format.” (Exact pattern: [CLIENT INPUT REQUIRED].)
- Loading: “Looking up this transaction…”
- Not found: “We couldn't find a public record for this Transaction ID. Check the ID and try again.”
- Service unavailable: “The transaction lookup is unavailable right now. Please try again.”
- Restricted: “This record cannot be displayed publicly.”
- General error: “We couldn't complete the lookup. Please try again.”

**How it works**
- H2: “What you'll see”
- Body: “When a public record is available, the result may show the transaction status, related property, date and approved public transaction details.”
- Required public field list: [CLIENT INPUT REQUIRED].

### SEO
- Title: “Verify a Transaction | Renxt”
- Meta description: “Enter a Renxt Transaction ID to look up its public transaction record and status.”
- H1: Verify a transaction.

**Status:** Copy ready for UX; ID format, source and public schema required before release.

---

## 4.9 Transaction result — /verify-transaction/:transactionId

**Purpose:** Display the public record for a supplied Transaction ID.  
**Primary CTA:** Copy Transaction ID.  
**Secondary CTA:** View related property, if public and available.

### Result content

- H1: “Transaction record”
- Transaction ID: “{{transaction.id}}”
- Record status label: “{{transaction.public_status}}”
- Related property: “{{transaction.public_property_title}}”
- Transaction type: “{{transaction.public_type}}”
- Date and time: “{{transaction.public_timestamp}}”
- Public quantity / units: show only if approved.
- Public amount: show only if approved.
- External ledger reference: show only if an actual public ledger and its validation method are confirmed.
- Last updated: “Record last updated {{transaction.updated_at}}”
- CTA: “Copy Transaction ID”
- Link: “View property” only if related property is public.

**Status explanations**
- Record found / confirmed: “A public record matching this Transaction ID is available.”
- Pending: “This transaction is recorded as pending. Its status may change when the record is updated.”
- Failed: “The record shows that this transaction did not complete.”
- Reversed / cancelled: “The record shows that this transaction was reversed or cancelled.”
- Not found: “No public record was found for this ID.”
- Restricted: “This record is not available for public viewing.”
- Unavailable: “We couldn't retrieve the record. Try again later.”

**Important distinction**
Do not write “blockchain verified” unless the system confirms the chain, network, transaction hash and validation result. If the ID comes from Renxt's own record system, call it a “public transaction record” or “Renxt transaction record”.

**Privacy note**
“This public page shows only transaction information approved for public display. Investor identity, KYC documents, contact details and bank information are not shown.”

### SEO
- Title: “Transaction {{transaction.id}} | Renxt”
- Meta description: “View the public status and approved details for Renxt Transaction ID {{transaction.id}}.”
- Indexing: Confirm with privacy and SEO review. Do not expose restricted, private or sensitive records to search engines.

**Status:** Draft ready; public data attributes and status meanings require approval.

---

## 4.10 Portfolio entry — /portfolio

**Purpose:** Route signed-in investors to their personal information and explain the sign-in requirement to visitors.  
**Primary CTA:** Log in.

### Signed-out state
- H1: “Your portfolio”
- Body: “Sign in to view your investment records, transaction history, distribution information and documents.”
- Primary CTA: “Log in”
- Secondary CTA: “Create account”
- Privacy note: “Personal investment information is available only within your account.”

### Signed-in state
- H1: “Portfolio overview”
- Intro: “Review your investment records and the latest available account information.”
- Summary labels: “Investments”, “Transactions”, “Distributions”, “Documents”.
- Show values only from authenticated, authorised records. No sample totals or invented performance charts.

### SEO
- Noindex for authenticated/private portfolio content.
- Title: “Investor Portfolio | Renxt”
- Meta description: Omit or use a neutral non-indexable description.

**Status:** Draft ready; account availability and data fields require confirmation.

---

## 4.11 List Your Property — /list-your-property

**Purpose:** Explain the owner/agent submission path and direct users to the correct account type.  
**Primary CTA:** Start a property submission.

### Section outline and copy

**Hero**
- H1: “Submit a property for review.”
- Body: “Property owners and agents can submit a listing to Renxt. The team reviews each submission before an approved listing is published in the marketplace.”
- CTA: “Start a property submission”
- Secondary link: “See the submission steps”

**Choose your role**
- Option 1: “I am the property owner”
  - Description: “Submit property information as the owner or an authorised representative.”
  - CTA: “Continue as owner”
- Option 2: “I am an agent”
  - Description: “Submit property information on behalf of an owner. You may be asked to provide details of your agency and authority to represent the owner.”
  - CTA: “Continue as agent”
- Authority documents and authorisation rules: [CLIENT INPUT REQUIRED].

**What to prepare**
- H2: “Have the property information ready”
- Intro: “The form is organised into seven steps. The exact documents and required fields depend on the property and Renxt's approved intake checklist.”
- Steps: “Owner identity”, “Property identification”, “Property details”, “Legal and encumbrance information”, “Property valuation”, “Investment / allocation details”, “Declarations and review”.
- Note: “You can review the information before submitting. Submission does not mean that the listing has been approved or published.”

**After submission**
- H2: “Track the review”
- Body: “You can check the submission status in your owner or agent account. Renxt may approve the listing, request changes or reject the submission.”
- CTA: “Log in”

### SEO
- Title: “List a Property | Submit a Listing to Renxt”
- Meta description: “Property owners and agents can submit a property listing for Renxt review. See the seven-step submission process.”
- H1: Submit a property for review.

**Status:** Draft ready; owner/agent eligibility, authority and intake checklist require approval.

---

## 4.12 About Renxt — /about

**Purpose:** Explain the company, its legal identity, the people involved and the division of responsibilities.  
**Primary CTA:** Contact Renxt / Explore properties.

### Section outline and copy

**Hero**
- H1: “About Renxt”
- Intro draft: “Renxt is building a property marketplace around clear property information, visible listing review and accessible transaction records.”
- This wording may be used only if it accurately reflects current business status. Current launch/operating status: [CLIENT INPUT REQUIRED].

**What the platform does**
- H2: “A marketplace with a visible review process”
- Body: “Owners and agents can submit property listings. Renxt reviews submissions before approved listings appear in the public marketplace. Visitors can review the information made available for each property and check public transaction records by ID.”
- This is a product-scope description, not a claim about title verification or investment outcomes.

**People and responsibilities**
- H2: “The people behind the process”
- Body template: “{{person_name}} — {{approved_role_and_biography}}.”
- Company legal entity, team, founders and responsible entities: [CLIENT INPUT REQUIRED].

**Contact**
- H2: “Speak with Renxt”
- Body: “For questions about the company or the platform, use the contact details below.”
- CTA: “Contact Renxt”

### SEO
- Title: “About Renxt | Company and Marketplace”
- Meta description: “Learn about Renxt's property marketplace, listing review process and public transaction lookup.”
- H1: About Renxt

**Status:** Partial draft; actual legal entity, business status, team and responsibilities are required before publication.

---

## 4.13 FAQs — /faqs

**Purpose:** Answer practical questions without improvising legal or financial advice.  
**Primary CTA:** Open the relevant journey or contact Renxt.

### Marketplace

**What is Renxt?**  
“Renxt provides a property marketplace where owners and agents can submit listings for review. Visitors can browse listings approved for publication and review the information provided for each property.”

**Are all submitted properties shown publicly?**  
“No. A property must be approved by Renxt before it is published in the public marketplace.”

**Does Renxt approval mean a property is legally verified?**  
“Approval means the listing has been approved for publication under Renxt's review process. It should not be treated as a guarantee of title, valuation, legal compliance, investment performance or suitability. [CLIENT INPUT REQUIRED: publish the final description of the review checks Renxt actually performs.]”

**Can I browse without creating an account?**  
“Public property listings and the public Transaction ID lookup are intended to be accessible without signing in. Personal portfolio information requires an account.” [Confirm before publication.]

### Property owners and agents

**Who can submit a property?**  
“Property owners and agents can submit a property listing. Agents may need to provide details of the owner and their authority to represent them.” [CLIENT INPUT REQUIRED: final eligibility and authority rules.]

**What happens after I submit a property?**  
“Renxt reviews the submission. The listing may be approved, returned for changes or rejected. You can view the status in your account.”

**How long does review take?**  
“[CLIENT INPUT REQUIRED: Renxt's actual review target or service-level statement. Do not publish an estimated number of days without an approved operational commitment.]”

**Which documents do I need?**  
“The required documents depend on the property and the approved listing checklist. Review the requirements shown in the submission form.” [CLIENT INPUT REQUIRED: exact checklist, file rules and mandatory/optional status.]

### Investment

**What does an investor legally own or receive?**  
“[CLIENT INPUT REQUIRED: explain the exact legal instrument, title holder, issuing entity, investor rights and documents for each offer. Do not publish until reviewed by qualified counsel.]”

**Who holds the property title?**  
“[CLIENT INPUT REQUIRED: name the actual title-holding entity and explain its relationship to the investor.]”

**What is the minimum investment?**  
“[CLIENT INPUT REQUIRED: provide the current approved minimum and whether it varies by property or offer.]”

**Are returns or rental income guaranteed?**  
“Property-related investment outcomes should not be presented as guaranteed. The applicable offer documents must explain the risks, income assumptions, fees and distribution terms. [CLIENT INPUT REQUIRED: counsel-approved risk wording and actual product mechanics.]”

**How often are distributions made?**  
“[CLIENT INPUT REQUIRED: confirm whether distributions are made, their frequency, calculation basis, deductions, conditions and whether the schedule is contractual.]”

**What fees apply?**  
“[CLIENT INPUT REQUIRED: provide the complete fee schedule, including when each fee is charged and who receives it.]”

**Can I sell or exit my investment?**  
“[CLIENT INPUT REQUIRED: provide the actual transfer, secondary-sale, buyback, redemption and exit rules. Do not imply that an exit is always available.]”

**Who is eligible to invest?**  
“[CLIENT INPUT REQUIRED: confirm eligible investor types, countries/residency, age and other conditions.]”

### Transactions and privacy

**How do I check a transaction?**  
“Open Verify Transaction and enter the Transaction ID shown on your confirmation. The result displays the public transaction information available for that ID.”

**What does a Transaction ID prove?**  
“It helps locate a transaction record and view its published status. The ID alone does not prove a person's identity, legal ownership, investment suitability or future performance. [CLIENT INPUT REQUIRED: approve the exact status and verification definition.]”

**Can anyone see my personal information using my Transaction ID?**  
“No private investor identity, contact details, KYC documents or bank information should be displayed on the public lookup page. The public field list must be reviewed and approved before launch.”

**Is the transaction stored on a blockchain?**  
“[CLIENT INPUT REQUIRED: confirm whether a public blockchain is used, which network and how the transaction is validated. If no public blockchain is used, say so plainly.]”

### Company and support

**Where is Renxt incorporated?**  
“[CLIENT INPUT REQUIRED: legal entity name, jurisdiction and approved company details.]”

**How can I contact Renxt?**  
“Use the contact details on the Contact page.” [CLIENT INPUT REQUIRED: verified email, phone, address and support hours.]

### SEO
- Title: “Frequently Asked Questions | Renxt”
- Meta description: “Find answers about Renxt property listings, submission reviews, investment information and Transaction ID checks.”
- H1: Frequently asked questions

**Status:** Marketplace and workflow answers are drafted. Legal, fees, income, eligibility and company answers are blocked pending client input.

---

## 4.14 Contact — /contact

**Purpose:** Give visitors a reliable support or company contact route.  
**Primary CTA:** Submit a message / use a verified contact channel.

### Section outline and copy

**Hero**
- H1: “Contact Renxt”
- Body: “Have a question about a property listing, a submission or a transaction record? Send the team a message and include the relevant reference where possible.”

**Contact form**
- Field: “Your name”
- Field: “Email address”
- Field: “What is your question about?”
- Options: “Property listing”, “Property submission”, “Transaction record”, “Account access”, “Other” (subject to support routing).
- Field: “Reference ID” (optional)
- Field: “Message”
- Consent text: [CLIENT INPUT REQUIRED: approved privacy notice and consent basis.]
- CTA: “Send message”
- Required name: “Enter your name.”
- Invalid email: “Enter a valid email address.”
- Missing topic: “Choose a topic.”
- Missing message: “Enter a message.”
- Success: “Your message has been submitted.”
- Error: “We couldn't send your message. Please try again or use the contact details shown on this page.”
- Confirmation reference: show only if the connected service supplies one.

**Contact details**
- Email, phone, office address, operating hours and support response expectation: [CLIENT INPUT REQUIRED].
- Do not fabricate a contact address or response-time promise.

### SEO
- Title: “Contact Renxt | Support and Enquiries”
- Meta description: “Contact Renxt with questions about property listings, submissions, transaction records or account access.”
- H1: Contact Renxt

**Status:** Copy draft ready; contact channels, data handling and form routing require approval.

---

## 4.15 Legal pages — risk disclosure, terms and privacy

**Routes:** /risk-disclosure, /terms, /privacy (working route slugs; confirm final URL structure).  
**Purpose:** Provide the legal documents applicable to the actual entity, jurisdiction and product.  
**Publication status:** Blocked. Do not publish invented legal boilerplate or generic text as final counsel-approved terms.

### Risk Disclosure page
- H1: “Risk disclosure”
- Intro placeholder: “[CLIENT INPUT REQUIRED: counsel-approved risk disclosure for the actual investment instrument and jurisdictions.]”
- Required content: investment risks, capital loss, valuation, illiquidity, vacancy/tenant/operational risks, fees, distributions, tax, conflicts, currency, transfer/exit restrictions and complaints, as applicable to the actual product.
- Show document version, effective date and responsible legal entity.

### Terms and Conditions page
- H1: “Terms and conditions”
- Intro placeholder: “[CLIENT INPUT REQUIRED: final terms prepared for the correct Renxt legal entity, website activity, marketplace, owner/agent submissions and any investment service.]”
- Required content: parties, definitions, permitted use, account rules, listing submission, review/publication rights, intellectual property, liability, dispute resolution, governing law, service limitations and product-specific provisions.

### Privacy Notice page
- H1: “Privacy notice”
- Intro placeholder: “[CLIENT INPUT REQUIRED: approved privacy notice based on actual data collection, purpose, retention, processors, transfers, rights, contact and applicable jurisdiction.]”
- Required content: data controller/entity, data categories, purpose/legal basis, sharing, retention, user rights, cookies/tracking if any, security wording, children/minor policy if relevant, international transfers, contact and effective date.

### SEO
- Risk title: “Risk Disclosure | Renxt”
- Terms title: “Terms and Conditions | Renxt”
- Privacy title: “Privacy Notice | Renxt”
- Do not index a page that contains a drafting placeholder.

---

## 5. Shared account entry — page-by-page copy

Private account pages should be noindex. Their content should remain plain, helpful and free of marketing claims.

## 5.1 Log in — /login

- H1: “Log in to Renxt”
- Intro: “Enter your account details to continue.”
- Field: “Email address”
- Field: “Password”
- Link: “Forgot password?”
- CTA: “Log in”
- Secondary: “New to Renxt? Create an account”
- Validation: “Enter your email address.” / “Enter your password.” / “Check your email and password.”
- Loading: “Signing you in…”
- Error: “We couldn't sign you in. Check your details and try again.”
- Session/access message: “Your account doesn't have access to this workspace. Contact Renxt for help.”
- Do not disclose whether an email address exists in the system unless the authentication/security policy explicitly allows it.

## 5.2 Create account — /register

- H1: “Create your Renxt account”
- Intro: “Set up an account to manage your property submission or view your investor records.”
- Fields: “Full name”, “Email address”, “Mobile number” [include only if required], “Password”, “Confirm password”.
- Password helper: [CLIENT INPUT REQUIRED: actual password policy.]
- Consent checkbox: “I have read the Privacy Notice and agree to the Terms and Conditions.” (use only after legal documents are approved; do not preselect.)
- CTA: “Create account”
- Link: “Already have an account? Log in”
- Validation: “Enter your name.” / “Enter a valid email address.” / “Enter a valid mobile number.” / “Passwords don't match.” / “Review the password requirements.”
- Success: “Your account has been created. Follow the next step to verify your details.”
- Error: “We couldn't create your account. Check the information and try again.”

## 5.3 Forgot password — /forgot-password

- H1: “Reset your password”
- Intro: “Enter the email address linked to your account. We'll show you the next step.”
- Field: “Email address”
- CTA: “Continue”
- Validation: “Enter a valid email address.”
- Confirmation: “If an account matches that address, password reset instructions will be sent.”
- Error: “We couldn't process the request. Try again.”
- Do not reveal whether an account exists.

## 5.4 Verify account — /verify-account

- H1: “Verify your account”
- Intro: “Complete the verification step sent to your registered contact.”
- Code field: “Verification code”
- CTA: “Verify”
- Secondary action: “Resend code”
- Helper: “Enter the code before it expires.” [Expiry rule: CLIENT INPUT REQUIRED.]
- Invalid: “That code doesn't match. Check it and try again.”
- Expired: “This code has expired. Request a new one.”
- Success: “Your account has been verified.”
- Error: “We couldn't verify your account. Try again or contact Renxt.”
- Channel, code length, expiry and resend limits: [CLIENT INPUT REQUIRED].

## 5.5 Choose account type — /account-type

- H1: “How will you use Renxt?”
- Intro: “Choose the account type that matches what you need to do.”
- Option: “Investor” / “View investment records and account information.”
- Option: “Property owner” / “Submit and manage a property you own.”
- Option: “Agent” / “Submit and manage property listings on behalf of an owner.”
- Option: “SPV / company representative” / “Provide or manage company information linked to a property.” [Show only if confirmed.]
- CTA: “Continue”
- Helper: “Your available workspace and actions depend on the role assigned to your account.”
- Validation: “Choose an account type to continue.”
- Note: Account selection is not proof of eligibility, legal authority or approval.

---

## 6. Investor portal — page-by-page copy

All routes below are private and noindex. Only show data belonging to the signed-in investor and permitted by the final access policy.

## 6.1 Portfolio overview — /portfolio

**Page title:** “Portfolio overview”  
**Intro:** “Review your current investment records and the latest information available for your account.”

**Summary labels**
- “Investments”
- “Transactions”
- “Distributions”
- “Documents”

**Recent activity**
- Heading: “Recent activity”
- Empty: “Your account activity will appear here when records are available.”
- CTA: “Browse properties”

**Empty portfolio**
- Heading: “No investment records yet”
- Body: “When an investment record is linked to your account, it will appear here.”
- CTA: “Explore properties”

**Data unavailable**
- “Your portfolio information couldn't be loaded. Try again.”

## 6.2 My Investments — /portfolio/investments

- H1: “My investments”
- Intro: “View the property and investment records associated with your account.”
- Filters: “All”, “Active”, “Pending”, “Closed” (map only to approved status values).
- Table labels: “Property”, “Investment reference”, “Date”, “Amount”, “Status”, “View”.
- Row action: “View investment”
- Empty: “No investment records are available for your account yet.”
- Error: “We couldn't load your investments. Try again.”
- Do not show profit, return or performance totals unless the methodology and source have been approved.

## 6.3 Investment detail — /portfolio/investments/:investmentId

- H1: “Investment details”
- Intro: “Review the information and documents associated with this investment record.”
- Sections: “Property”, “Investment interest”, “Transaction details”, “Fees and amounts”, “Documents”, “Activity”.
- Field labels: “Investment reference”, “Property”, “Legal instrument”, “Quantity / units”, “Amount”, “Fees”, “Date”, “Status”, “Transaction ID”.
- Each financial/legal field requires a real authenticated record and approved data definition.
- CTA: “View public transaction record” (only when a public ID exists).
- Empty document state: “No documents are available for this investment.”
- Access error: “You don't have permission to view this investment record.”

## 6.4 Transactions — /portfolio/transactions

- H1: “Transactions”
- Intro: “Review the transaction records associated with your account.”
- Table labels: “Transaction ID”, “Property”, “Transaction type”, “Date”, “Amount” (only if approved), “Status”.
- Row action: “View record”
- Empty: “No transactions are available for your account yet.”
- Error: “We couldn't load your transaction history. Try again.”
- Privacy note: “Your account transaction details are private. Use the public verification page only for the fields made available to everyone.”

## 6.5 Distributions — /portfolio/distributions

- H1: “Distributions”
- Intro: “Review distribution records linked to your investments.”
- Table labels: “Property”, “Period”, “Gross amount”, “Deductions”, “Net amount”, “Record date”, “Status”.
- Filters: “All periods”, “All statuses”.
- Empty: “No distribution records are available for your account.”
- Error: “We couldn't load distribution records. Try again.”
- Important: Do not display an expected schedule, yield, accrued amount or payment promise unless supported by the approved distribution policy and source records.

## 6.6 Documents — /portfolio/documents

- H1: “My documents”
- Intro: “Access the documents made available for your account and investment records.”
- Filters: “All documents”, “Investment documents”, “Transaction records”, “Statements”.
- Columns: “Document”, “Related property”, “Date”, “Version”, “Action”.
- Action: “View document” / “Download”
- Empty: “There are no documents available for your account yet.”
- Error: “We couldn't load your documents. Try again.”
- Privacy rule: Document permissions must be enforced by the connected service; a hidden link is not an access-control mechanism.

## 6.7 Profile and settings — /portfolio/settings

- H1: “Profile and settings”
- Sections: “Personal details”, “Contact details”, “Account security”, “Notifications”, “Sign out”.
- Labels: “Full name”, “Email address”, “Mobile number”, “Preferred language” (only if supported).
- Helper: “Some details may require additional verification before they can be changed.”
- CTA: “Save changes”
- Success: “Your profile has been updated.”
- Error: “We couldn't save your changes. Try again.”
- Change-contact verification and notification settings: [CLIENT INPUT REQUIRED].

---

## 7. Owner and agent portal — page-by-page copy

All routes below are private. Owner and agent experiences share the same component language but must clearly distinguish the property's owner from the person submitting the listing.

## 7.1 Owner / agent dashboard — /owner/dashboard

- H1: “Property dashboard”
- Intro: “Track your property submissions and see what needs your attention.”
- Summary labels: “Drafts”, “Submitted”, “Under review”, “Changes requested”, “Approved / published”.
- Primary CTA: “Add property”
- Section: “Your properties”
- Empty: “You haven't submitted a property yet. Start a listing to begin the review process.”
- CTA: “Start a property listing”
- Section: “Action required”
- Empty: “There are no changes requested at the moment.”
- Section: “Recent activity”
- Empty: “Your property activity will appear here.”
- Data note: Only show counts from actual records; do not fabricate dashboard totals or review-time expectations.

## 7.2 My properties — /owner/properties

- H1: “My properties”
- Intro: “View the properties you have submitted or are authorised to manage.”
- CTA: “Add property”
- Filters: “All properties”, “Draft”, “Submitted”, “Under review”, “Changes requested”, “Approved”, “Published”, “Rejected”, “Closed”.
- Table labels: “Property”, “Location”, “Submitted on”, “Status”, “Last updated”, “Action”.
- Actions: “View”, “Edit draft”, “Continue submission”, “Review changes”.
- Empty: “No properties have been added to your account.”
- Error: “We couldn't load your properties. Try again.”
- Access note: “You can only view properties linked to your account and assigned role.”

## 7.3 Register property — /owner/properties/new

**Page title:** “Register a property”  
**Intro:** “Complete the steps below to submit a property for Renxt review. You can review your answers before submitting.”

**Progress step names**
1. Owner identity
2. Property identification
3. Property details
4. Legal and encumbrance
5. Property valuation
6. Investment / allocation details
7. Declarations and review

**Step 1 — Owner identity**
- Intro: “Tell us who owns the property and who is submitting this listing.”
- Candidate labels: “Owner type”, “Owner's full name / registered entity”, “Contact details”, “Submitting as”, “Agent / agency details” (agent flow only), “Relationship to owner”.
- Helper: “The property owner and the person submitting the listing may be different. Enter each role accurately.”
- Required fields and identity document slots: [CLIENT INPUT REQUIRED].

**Step 2 — Property identification**
- Intro: “Provide the information needed to identify the property.”
- Candidate labels: “Property name / reference”, “Country”, “State / region”, “City”, “Full address”, “Postal code”, “Property category”, “Plot / unit / title reference”.
- Helper: “Use the address and references shown in the relevant property records.”
- Jurisdiction-specific fields: [CLIENT INPUT REQUIRED].

**Step 3 — Property details**
- Intro: “Describe the property and its current condition.”
- Candidate labels: “Property type”, “Land area”, “Built-up area”, “Unit configuration”, “Year completed”, “Condition”, “Occupancy / operating status”, “Description”, “Property photographs”.
- Helper: “Enter factual details. Do not include projected value or income in the property description.”
- Units, mandatory fields and accepted media: [CLIENT INPUT REQUIRED].

**Step 4 — Legal and encumbrance**
- Intro: “Provide the available ownership, title and encumbrance information.”
- Candidate labels: “Name of title holder”, “Type of title / ownership record”, “Title reference”, “Encumbrances / charges”, “Pending disputes or restrictions”, “Supporting documents”.
- Helper: “Report any known charge, claim, restriction or dispute accurately. Do not leave a required disclosure blank.”
- Disclaimer: “Submitting information does not constitute legal verification or approval.”
- Exact legal fields, declarations and upload list: [CLIENT INPUT REQUIRED].

**Step 5 — Property valuation**
- Intro: “Add the valuation information and the document that supports it.”
- Candidate labels: “Valuation amount”, “Currency”, “Valuation date”, “Valuer / organisation”, “Valuation basis”, “Report”.
- Helper: “A valuation must be dated and attributed to its source.”
- Approved valuer requirements and field rules: [CLIENT INPUT REQUIRED].

**Step 6 — Investment / allocation details**
- Intro: “Provide the investment information approved for this property, if it has been defined.”
- Candidate labels: “Proposed investment structure”, “Issuer / entity”, “Total allocation”, “Unit / interest type”, “Unit count”, “Price per unit”, “Minimum amount”, “Proposed availability”.
- Helper: “Use only the terms and values approved by Renxt. These fields must match the final legal and offer documents.”
- Note: The portal walkthrough showed token-related screens. “Tokenization” and “token” must remain internal working labels until Renxt confirms the legal instrument and user-facing terminology.
- All instrument fields and calculation rules: [CLIENT INPUT REQUIRED].

**Step 7 — Declarations and review**
- Intro: “Review the information before sending it to Renxt.”
- Checklist heading: “Before you submit”
- Candidate acknowledgement: “I confirm that the information I have provided is accurate to the best of my knowledge.”
- Candidate agent acknowledgement: “I confirm that I am authorised to submit this information on behalf of the property owner.” Use only after legal approval.
- CTA: “Review submission”
- Final CTA: “Submit for Renxt review”
- Confirmation: “Submit this property for review? You may not be able to edit it until the review team responds.”
- Success: “Your property has been submitted for review.”
- Reference label: “Submission reference”
- Next-step text: “You can track the status in My Properties.”
- Submission is not approval or publication.

**Validation copy**
- Required: “Complete this field to continue.”
- Invalid address: “Check the address and enter a valid location.”
- Invalid number: “Enter a valid number.”
- Missing date: “Select a date.”
- Missing source: “Add the source for this valuation.”
- Missing document: “Upload the required document to continue.”
- Upload format / size errors: “This file type isn't supported.” / “This file is larger than the allowed limit.” The exact allowed formats and sizes are [CLIENT INPUT REQUIRED].
- Save draft error: “We couldn't save this draft. Your changes may not have been saved. Try again.”

## 7.4 Edit property — /owner/properties/:propertyId/edit

- H1: “Edit property submission”
- Intro: “Update the information requested for this property. Check the review comments before resubmitting.”
- Banner: “Changes requested by Renxt”
- Field hint: “Only update the sections relevant to the review feedback.”
- CTA: “Save draft” / “Review changes” / “Resubmit for review”
- Confirmation: “Resubmit these changes to Renxt?”
- Success: “Your updated submission has been sent for review.”
- Error: “We couldn't submit the changes. Please try again.”
- Editable sections must follow the final status and permission rules.

## 7.5 Property details and status — /owner/properties/:propertyId

- H1: “{{property.title}}”
- Intro: “Review the details and current status of your property submission.”
- Status banner templates:
  - Draft: “This property has not been submitted yet.”
  - Submitted: “Your property has been submitted to Renxt.”
  - Under review: “The Renxt team is reviewing this submission.”
  - Changes requested: “Renxt has requested changes. Review the comments and update the relevant sections.”
  - Approved: “This property has been approved for publication.”
  - Published: “This property is published in the marketplace.”
  - Rejected: “This submission was not approved. Review the decision details below.”
  - Closed / unpublished: “This listing is no longer published.”
- Sections: “Submission summary”, “Review comments”, “Documents”, “Submission history”.
- CTA: “View history” / “Edit submission” only when status allows it.
- Do not imply approval equals legal title verification.

## 7.6 Submission history — /owner/properties/:propertyId/history

- H1: “Submission history”
- Intro: “Review the status changes and comments recorded for this property.”
- Timeline fields: “Date and time”, “Status”, “Updated by”, “Comment”.
- Empty: “No history is available for this submission yet.”
- Error: “We couldn't load the submission history. Try again.”
- Show an actor's personal details only when allowed by the role/privacy policy.

## 7.7 Owner / agent profile — /owner/profile

- H1: “Profile”
- Intro: “Keep the information linked to your property submissions up to date.”
- Sections: “Account type”, “Personal / company details”, “Contact details”, “Agency details” (agent only), “Linked property owners”.
- Candidate labels: “Full name”, “Registered company name”, “Email”, “Phone”, “Agency name”, “Business registration reference”.
- CTA: “Save profile”
- Success: “Your profile has been updated.”
- Required fields and evidence: [CLIENT INPUT REQUIRED].

## 7.8 Identity / business verification — /owner/verification

- H1: “Identity and business verification”
- Intro: “Review the verification information requested for your account.”
- Status labels: “Not started”, “In progress”, “Submitted”, “Under review”, “Verified”, “Changes requested”, “Rejected” (final status mapping requires client approval).
- Helper: “The information requested depends on your account type and the applicable requirements.”
- Candidate sections: “Identity details”, “Business details”, “Authorised representative”, “Supporting documents”.
- CTA: “Continue verification” / “Submit for review”
- Note: Do not promise approval or imply that the frontend performs KYC.
- Fields, service provider, accepted evidence and verification meaning: [CLIENT INPUT REQUIRED].

## 7.9 Documents — /owner/documents

- H1: “Property documents”
- Intro: “View the documents uploaded for your profile and property submissions.”
- Filters: “All documents”, “Profile”, “Property”, “Legal”, “Valuation”, “Other” (final categories to confirm).
- Columns: “Document”, “Related property”, “Uploaded on”, “Review status”, “Action”.
- Actions: “View”, “Download”, “Replace” (only if permitted).
- Empty: “No documents have been uploaded.”
- Upload helper: “Upload the document requested for this submission.”
- Upload rules: [CLIENT INPUT REQUIRED].

## 7.10 Activity — /owner/activity

- H1: “Activity”
- Intro: “Review updates to your account and property submissions.”
- Filters: “All activity”, “Property updates”, “Review comments”, “Account updates”.
- Empty: “No recent activity is available.”
- Error: “We couldn't load your activity. Try again.”
- Activity record must use timestamps and event labels supplied by the platform; do not invent a record of a review or approval.

## 7.11 Owner / agent settings — /owner/settings

- H1: “Account settings”
- Sections: “Sign-in and security”, “Contact preferences”, “Notifications”, “Workspace access”.
- Actions: “Update password”, “Manage notifications”, “Sign out”.
- Success: “Your settings have been saved.”
- Error: “We couldn't save your settings.”
- Do not surface security settings that the authentication service does not support.

---

## 8. Renxt admin / reviewer portal — page-by-page copy

These interfaces are operational tools, not public marketing pages. Use concise labels, explicit status descriptions and neutral decision language. Keep personal and legal documents visible only to authorised roles.

### 8.1 Admin navigation

- Dashboard
- Owner Management
- SPV Management
- Property Management
- Property Role Management
- User Management
- Review Requests
  - Properties
  - Token Requests (working internal label from the walkthrough; final instrument terminology pending)
  - SPV Requests
- Token Management (working internal label; final instrument terminology pending)
- Distributions
- Settings

### 8.2 Admin dashboard — /admin/dashboard

- H1: “Dashboard”
- Intro: “Review current platform activity and the items assigned to your role.”
- Summary cards: “Property submissions”, “Owner reviews”, “SPV reviews”, “Investment structure requests”, “Recent distribution records”.
- Queue section: “Items awaiting review”
- Activity section: “Recent updates”
- Empty queue: “There are no items awaiting your review.”
- Empty activity: “No recent activity is available.”
- Data labels: “Updated”, “Assigned to”, “Priority” (only if a real priority rule exists).
- Do not display invented KPI totals, turnaround times or performance charts.

### 8.3 Owner Management — /admin/owners

- H1: “Owner management”
- Intro: “Review owner and agent profiles linked to property submissions.”
- Search: “Search by name, company or reference”
- Filters: “Account type”, “Verification status”, “Submission status”
- Table: “Name / entity”, “Type”, “Linked properties”, “Verification”, “Last updated”, “Action”
- Row action: “View owner”
- Empty: “No owner or agent records match these filters.”
- Error: “Owner records couldn't be loaded.”

**Owner detail — /admin/owners/:ownerId**
- H1: “Owner profile”
- Sections: “Profile information”, “Identity / business verification”, “Linked properties”, “Documents”, “Review history”.
- Labels: “Account type”, “Name / registered entity”, “Contact details”, “Verification status”, “Submitted on”, “Reviewed by”.
- Actions: “View document”, “Request changes”, “Mark review complete” (only if permission and actual action exist).
- Privacy note: “Access to identity and contact documents is restricted to authorised reviewers.”

### 8.4 SPV Management — /admin/spvs

- H1: “SPV management”
- Intro: “Review company or SPV records associated with the property structure.”
- Search: “Search by entity name or reference”
- Filters: “Jurisdiction”, “Entity type”, “Review status”
- Table: “Entity name”, “Type”, “Jurisdiction”, “Linked property”, “Status”, “Last updated”, “Action”
- Empty: “No SPV records match these filters.”

**SPV detail — /admin/spvs/:spvId**
- H1: “SPV details”
- Sections: “Entity information”, “Registration details”, “Authorised representative”, “Linked owner / property”, “Documents”, “Review history”.
- Candidate labels: “Registered name”, “Entity type”, “Jurisdiction”, “Incorporation date”, “Registration reference”, “Licence expiry”, “Authorised signatory”.
- Review status: “Under review”, “Changes requested”, “Approved”, “Rejected” (subject to approved status model).
- Actions: “Approve”, “Request changes”, “Reject” only for authorised reviewers and only where the action is implemented.
- Jurisdiction-specific company fields: [CLIENT INPUT REQUIRED].

### 8.5 Property Management — /admin/properties

- H1: “Property management”
- Intro: “View property records and their current review or publication status.”
- Search: “Search by property name, location or reference”
- Filters: “Property type”, “Location”, “Submitter”, “Status”
- Table: “Property”, “Location”, “Category”, “Submitted by”, “Status”, “Valuation date”, “Last updated”, “Action”
- Row action: “View property”
- Empty: “No property records match these filters.”

**Property detail / review — /admin/properties/:propertyId**
- H1: “Property review”
- Intro: “Review the submission, supporting evidence and previous decisions.”
- Sections: “Submission summary”, “Owner / agent”, “Property identification”, “Property details”, “Legal and encumbrance”, “Valuation”, “Investment / allocation details”, “Documents”, “Declarations”, “Review history”.
- Data labels: “Submitted on”, “Last updated”, “Assigned reviewer”, “Document source”, “Document date”.
- Decision panel heading: “Review decision”
- Actions: “Approve for publication”, “Request changes”, “Reject submission”
- Approve confirmation: “Approve this property for publication? Confirm that the required review is complete.”
- Changes modal: “What needs to be updated?” / field “Review comments” / CTA “Send change request”
- Reject modal: “Why is this submission being rejected?” / field “Reason” / CTA “Confirm rejection”
- Success: “The review decision has been recorded.”
- Error: “The decision couldn't be saved. No status change has been confirmed.”
- Important: Approval is for publication. Do not label the property “legally verified” unless the review policy and evidence support that distinct claim.
- Reviewer action permissions and required reason rules: [CLIENT INPUT REQUIRED].

### 8.6 Review Requests — property queue /admin/reviews/properties

- H1: “Property review requests”
- Intro: “Review property submissions that are awaiting a decision.”
- Filters: “Status”, “Submission date”, “Assigned reviewer”, “Property type”
- Table: “Property”, “Submitted by”, “Submitted on”, “Status”, “Assigned reviewer”, “Action”
- CTA: “Open review”
- Empty: “There are no property submissions awaiting review.”

### 8.7 Review Requests — token / investment requests /admin/reviews/tokens

- H1: “Investment structure requests”
- Intro: “Review the proposed investment or tokenisation details associated with a property.”
- Working internal navigation label: “Token Requests”.
- Table: “Property”, “Related entity”, “Instrument label”, “Submitted on”, “Status”, “Action”.
- Detail sections: “Property reference”, “Proposed instrument”, “Unit / quantity details”, “Price / allocation”, “Supporting documents”, “Review comments”.
- Actions: “Approve”, “Request changes”, “Reject” only under the approved permission matrix.
- Terminology warning: Replace “token”, “tokenisation”, “unit”, “share” or other instrument language once the legal instrument is confirmed. Do not expose the current admin working label on the public site.
- Field names and validation: [CLIENT INPUT REQUIRED].

### 8.8 Review Requests — SPV requests /admin/reviews/spvs

- H1: “SPV review requests”
- Intro: “Review company or SPV submissions and the documents provided.”
- Filters: “Jurisdiction”, “Entity type”, “Status”, “Submitted on”
- Table: “Entity”, “Owner / representative”, “Jurisdiction”, “Submitted on”, “Status”, “Action”
- Empty: “There are no SPV submissions awaiting review.”
- Detail CTA: “Open SPV review”

### 8.9 Property Role Management — /admin/roles

- H1: “Property role management”
- Intro: “Review which users are associated with each property and what they are permitted to do.”
- Table: “User”, “Property”, “Role”, “Access status”, “Last updated”, “Action”
- Candidate role labels: “Owner”, “Authorised representative”, “Agent”, “Reviewer”, “Administrator”.
- Actions: “View assignment”, “Edit assignment” only if permission and backend action exist.
- Empty: “No property role assignments match these filters.”
- Permissions and role definitions: [CLIENT INPUT REQUIRED].

### 8.10 User Management — /admin/users

- H1: “User management”
- Intro: “View user accounts and their assigned workspace roles.”
- Search: “Search by name, email or user reference”
- Filters: “Account type”, “Role”, “Account status”
- Table: “User”, “Account type”, “Assigned roles”, “Status”, “Last activity”, “Action”
- Action: “View user”
- Empty: “No users match these filters.”

**User detail — /admin/users/:userId**
- H1: “User details”
- Sections: “Account information”, “Role assignments”, “Linked owner / agent”, “Access status”, “Account history”.
- Labels: “Name”, “Email”, “Account type”, “Role”, “Status”, “Created on”, “Last updated”.
- Actions: “View profile”, “Manage role” (only for authorised administrators).
- Privacy note: “Display only the personal information required for this admin task.”

### 8.11 Token / investment record management — /admin/tokens

- H1: “Investment records”
- Intro: “View the investment or unit records associated with approved properties.”
- Working navigation label: “Token Management” until the product terminology is confirmed.
- Search: “Search by property, record or Transaction ID”
- Filters: “Property”, “Instrument type”, “Status”
- Table: “Record”, “Property”, “Instrument”, “Quantity”, “Unit price”, “Transaction ID”, “Status”, “Action”.
- Row action: “View record”
- Empty: “No investment records match these filters.”

**Investment record detail — /admin/tokens/:tokenId**
- H1: “Investment record details”
- Sections: “Property”, “Related entity”, “Instrument information”, “Quantity / units”, “Price”, “Transaction reference”, “Status”, “Activity history”.
- Labels: “Record reference”, “Instrument label”, “Total quantity”, “Price per unit”, “Transaction ID”, “Created on”, “Last updated”.
- Do not use “token” as the final investor-facing legal term until confirmed.
- Creation/issuance controls and fields: [CLIENT INPUT REQUIRED].

### 8.12 Distributions — /admin/distributions

- H1: “Distribution records”
- Intro: “Review the distribution records available for the selected property or investment.”
- Filters: “Property”, “Period”, “Status”
- Table: “Property / investment”, “Period”, “Gross amount”, “Deductions”, “Net amount”, “Record date”, “Status”, “Transaction reference”.
- Detail sections: “Distribution summary”, “Calculation components”, “Supporting record”, “Payment / record status”.
- Empty: “No distribution records match these filters.”
- Error: “Distribution records couldn't be loaded.”
- Do not present an anticipated payment date or mark a distribution as paid unless the authoritative record confirms it.
- Calculation fields, accounting basis, actual payment source and reconciliation statuses: [CLIENT INPUT REQUIRED].

### 8.13 Admin settings — /admin/settings

- H1: “Settings”
- Intro: “Manage the settings available to your assigned administrator role.”
- Sections: “Profile”, “Security”, “Notifications”, “Platform reference data” (show only when confirmed).
- CTA: “Save changes”
- Success: “Your settings have been saved.”
- Error: “We couldn't save your settings.”
- Do not expose configuration options that are not implemented or authorised.

---

## 9. SEO and metadata plan

SEO applies to public, indexable pages only. Do not index account pages, investor records, owner submissions, admin pages, private documents, restricted transactions or draft listings.

| Route | SEO title | Meta description |
|---|---|---|
| / | Renxt | Property Marketplace and Transaction Records | Explore property listings reviewed by Renxt, review the information available for each property and check a public transaction record by Transaction ID. |
| /properties | Explore Properties | Renxt | Browse property listings approved for publication by Renxt. Review property information, location and current listing status. |
| /properties/:propertySlug | {{property.title}} | Property Details | Renxt | Review {{property.title}} in {{property.location_display}}. See the listing details, available documents and current status on Renxt. |
| /how-it-works | How Renxt Works | Property Listing and Review Process | See how owners and agents submit properties, how Renxt reviews listings and how visitors can check public transaction records. |
| /process | Renxt Process | Submission, Review and Transaction Records | Understand the visible Renxt journey from property submission and review to marketplace publication and public transaction lookup. |
| /trust | Trust and Transaction Transparency | Renxt | Understand Renxt listing approval, property information sources and what a public Transaction ID check can confirm. |
| /verify-transaction | Verify a Transaction | Renxt | Enter a Renxt Transaction ID to look up its public transaction record and status. |
| /verify-transaction/:transactionId | Transaction {{transaction.id}} | Renxt | View the public status and approved details for Renxt Transaction ID {{transaction.id}}. Index only after privacy review. |
| /portfolio | Investor Portfolio | Renxt | Noindex; do not publish a public description of private portfolio data. |
| /list-your-property | List a Property | Submit a Listing to Renxt | Property owners and agents can submit a property listing for Renxt review. See the seven-step submission process. |
| /about | About Renxt | Company and Marketplace | Learn about Renxt's property marketplace, listing review process and public transaction lookup. |
| /faqs | Frequently Asked Questions | Renxt | Find answers about Renxt property listings, submission reviews, investment information and Transaction ID checks. |
| /contact | Contact Renxt | Support and Enquiries | Contact Renxt with questions about property listings, submissions, transaction records or account access. |
| /risk-disclosure | Risk Disclosure | Renxt | Legal content required; do not publish placeholder metadata. |
| /terms | Terms and Conditions | Renxt | Legal content required; do not publish placeholder metadata. |
| /privacy | Privacy Notice | Renxt | Legal content required; do not publish placeholder metadata. |

**Metadata rules**
- One descriptive H1 per page.
- Use sentence case for headings and interface copy.
- Use unique titles and descriptions; do not repeat boilerplate across every property.
- Include a location in metadata only when the real property record supplies it.
- Use structured data only for factual fields that are present, current and approved.
- Do not add star ratings, reviews, price or availability schema without valid source data.
- Canonical, robots and sitemap rules are part of later implementation/SEO QA, not implemented in this content stage.

---

## 10. Content model and reusable data items

These are content requirements for later implementation, not a backend schema or CMS selection.

| Reusable content item | Recommended fields | Used on |
|---|---|---|
| Property listing | Stable property reference; title; public slug; category; location; description; approved images; public status; submitter type (private/internal as appropriate); submitted/updated/published dates. | Marketplace, property detail, owner portal, admin. |
| Property fact | Label; value; unit; source; effective date; visibility; reviewer status. | Property detail, admin review. |
| Legal / investment information | Instrument name; title holder; issuing entity; investor rights; jurisdiction; fees; minimum/maximum; distribution terms; transfer/exit conditions; linked documents; effective date. | Property detail, investment flow, FAQ. |
| Valuation record | Value; currency; valuation date; valuer/source; methodology; report; publication permission. | Property detail, owner portal, admin review. |
| Document | Document ID; title; type; related property/entity; source; issue date; upload date; version; visibility; access role; review status. | Public property page, investor portfolio, owner portal, admin. |
| Listing review | Status; submitted date; reviewer; review date; comments; decision; prior statuses; publication eligibility. | Owner portal, admin, public status label. |
| Investment record | Record reference; property; legal instrument; quantity; price; amount; fees; timestamp; account reference; status; public visibility. | Investment journey, portfolio, admin. |
| Transaction record | Transaction ID; transaction type; timestamp/timezone; status; related public property; approved public fields; ledger/network reference if applicable; updated timestamp. | Public verification, investor account, admin. |
| Distribution record | Investment/property reference; period; gross; deductions; net; record status; payment date only when confirmed; transaction reference; statement. | Investor portal, admin. |
| FAQ | Question; answer; audience category; product/jurisdiction; source owner; review date; publication status. | Public FAQ, support surfaces. |
| Legal / disclosure document | Title; document type; jurisdiction; product; version; effective date; approver; document link; review status. | Footer, trust, property detail, investment flow. |
| Contact channel | Channel type; value; department; hours; public/private; last confirmed date. | Contact, footer, support UI. |

**Content governance rule:** every legal, financial and property information item should have an identifiable source, owner, version/date and publication status. A value without a source or date must not be presented as verified evidence.

---

## 11. Content and asset inventory

Status definitions:
- **Ready:** draft language can be used once the page and functionality are implemented, with routine editorial review.
- **Needs review:** structure/copy exists but an owner or product stakeholder must confirm wording.
- **Client input required:** fact, data, legal statement, asset or operational policy is missing.
- **Not in scope:** intentionally excluded from Stage 06.

| Item | Status | Needed before launch |
|---|---|---|
| Core brand line and voice | Ready | Keep aligned to approved Stage 03/04 direction. |
| Public navigation and footer labels | Ready | Confirm final route names and supported features. |
| Homepage marketplace proposition | Needs review | Confirm current company/product status and availability of marketplace. |
| Marketplace empty/loading/error copy | Ready | Wire to actual result states; verify only approved listings are returned. |
| Property-card data | Client input required | Real listing titles, images, locations, categories, status and field permissions. |
| Property detail copy | Needs review | Legal instrument, title holder, valuation, fees, terms, risk and document sources. |
| Investment flow | Client input required | Product structure, eligibility, unit/amount rules, calculations, disclosures, payment/transaction status. |
| How It Works / Process | Needs review | Confirm final operational sequence, reviewer responsibility and post-investment steps. |
| Trust page | Client input required | Review policy, evidence standard, public transaction data definition and responsible entities. |
| Transaction lookup | Client input required | ID format/source, status taxonomy, public fields, privacy sign-off and ledger/network facts. |
| List Your Property page | Needs review | Owner/agent eligibility, authority and submission checklist. |
| Seven-step property wizard | Client input required | Exact fields, required/optional status, declarations, document rules, formats and size limits. |
| About Renxt | Client input required | Legal company name, status, incorporation jurisdiction, leadership, actual responsibilities and approved biographies. |
| FAQs | Needs review / client input required | Approve workflow answers; complete all legal, financial, eligibility and company answers. |
| Contact page and form | Client input required | Verified email, phone, address, hours, support routing, privacy basis and response expectation. |
| Risk Disclosure | Client input required | Counsel-approved document for the actual product and jurisdictions. |
| Terms and Conditions | Client input required | Counsel-approved terms for entity, services, marketplace and investment activity. |
| Privacy Notice | Client input required | Actual collection, use, sharing, retention, processors, rights and jurisdiction. |
| Account entry copy | Needs review | Authentication method, contact verification and password rules. |
| Investor portal copy | Needs review | Real data model, display permissions and status definitions. |
| Owner / agent portal copy | Needs review | Approved profile, listing, verification and history rules. |
| Admin / reviewer copy | Needs review | Final roles, permissions, approval actions and status taxonomy. |
| Property photography | Client input required | Actual Renxt properties and usage permissions. |
| Team / founder photography and biographies | Client input required | Approved people, role, biography and usage permission. |
| Property/legal evidence samples | Client input required | Documents cleared for public view and redacted if required. |
| Partner, regulator or certification marks | Not in scope until confirmed | Use only with written approval and evidence of entitlement. |
| Testimonials, reviews and case studies | Not in scope until supplied | Real user evidence, exact quote approval and permission to publish. |
| Market statistics and return graphics | Not in scope | Do not add without current, reliable, relevant evidence and legal approval. |
| Code, wireframes, final UI and CMS implementation | Not in scope for Stage 06 | Belongs to later stages. |

---

## 12. Exact client inputs required before publish-ready content

The Stage 01 business discovery document is still absent. The following items remain open and must be answered before the affected copy can be treated as final.

### A. Company and geography
1. Official brand spelling, pronunciation and registered legal entity name.
2. Country/state of incorporation and registered business address.
3. Countries/states where the listed properties are located.
4. Current business status: concept, pre-launch, pilot or operating.
5. Verified company contacts, support hours, founders and approved team biographies.

### B. Legal structure and property title
6. Exact legal instrument the investor receives for each property.
7. Legal entity or person recorded as property title holder.
8. Whether an SPV, trust, REIT, company, LLP, direct co-ownership or other structure is used.
9. Legal relationship between Renxt, the title holder, issuer, trustee, asset manager and property manager.
10. Exact meaning and evidence for the phrase “we steward the deed”.
11. Approved terminology for fractional interest, units, tokens, shares, ownership and investor rights.

### C. Product and investment
12. Whether the website will accept investments/payments at launch or only support an information/review journey.
13. Investor types, countries/residency, age and other eligibility limits.
14. Minimum investment, unit/interest price, quantity rules and availability calculation.
15. All fees, taxes, deductions, lock-in, holding period, transfer restrictions and exit options.
16. Whether distributions are made, their frequency, contractual status, calculation, deductions and payment process.
17. Whether actual property, rental and distribution history exists, and what dated source records can be shared.
18. Required offer documents and risk disclosures for each product/jurisdiction.

### D. Listing and review operations
19. Exact property intake checklist, with required vs optional fields.
20. Mandatory documents by property type and jurisdiction.
21. File types, maximum upload sizes and document expiry/version rules.
22. Owner and agent eligibility, mandate/authority evidence and permitted account roles.
23. What Renxt reviews, what it does not review, who approves and whether an appeal or resubmission is permitted.
24. Expected review timing, only if Renxt is prepared to commit to an operational service level.
25. Exact property statuses and the rules connecting approval to public publication.

### E. Transaction records, privacy and technology
26. How a Transaction ID is generated and what system is the source of truth.
27. Whether IDs map to an internal transaction record, a public blockchain or another ledger.
28. Exact status definitions: pending, confirmed, failed, reversed, cancelled and unavailable.
29. Approved fields that anyone may see without signing in.
30. Confirmed fields that must remain private, retention rules and privacy/legal approval of the public lookup.
31. Whether a blockchain network, transaction hash, block/confirmation reference or external explorer link exists.
32. Applicable privacy notice, data-controller identity, processors, retention and user-rights contact.

### F. Support and approved proof
33. Verified public support email, phone, address, hours and routing.
34. Approved property photography and usage permissions.
35. Approved property documents, valuations and diligence records that can be displayed publicly.
36. Approved partner names/logos and the exact relationship each represents.
37. Any testimonials, customer quotes or metrics with source, date and written publication permission.

Do not ask the client to re-answer items already established in conversation: the public marketplace exists in scope at /properties; owners and agents can submit listings; Renxt admin review is required before publication; investors can browse approved listings and proceed through the investment frontend; and anyone can check a public transaction record using a Transaction ID.

---

## 13. Page-by-page anti-slop and factual review

| Check | Result |
|---|---|
| Uses approved “Clarity before commitment” direction | Pass |
| Uses approved brand line as a supporting message, not a repetitive page template | Pass |
| Describes the confirmed marketplace, owner/agent submission, admin review and Transaction ID lookup | Pass |
| Does not revert to enquiry-only website scope | Pass |
| Does not claim direct title ownership or a specific legal instrument | Pass |
| Does not claim SEBI approval, regulatory status or blockchain use | Pass |
| Does not state guaranteed income, yield, appreciation or liquidity | Pass |
| Does not invent inventory, property data, testimonials, metrics, clients, awards or team details | Pass |
| Keeps owner, agent, investor and admin/reviewer copy distinct | Pass |
| Separates publication approval from legal/title verification | Pass |
| Protects personal/KYC/bank/contact information in public transaction lookup copy | Pass |
| Includes status, loading, empty, validation, success and error language for relevant workflows | Pass |
| Includes public-page metadata and noindex guidance for private areas | Pass |
| Legal pages are clearly blocked rather than filled with invented boilerplate | Pass |
| Uses actual property imagery only; no stock-as-inventory recommendation | Pass |
| Stage 01 discovery is recorded as outstanding | Pass |

### Acceptance status

**Content framework and working draft copy:** Complete for the approved route inventory.  
**Publish-ready factual/legal copy:** Not complete; client inputs and legal review remain necessary.  
**SEO research/search-volume validation:** Not performed or required for this content draft.  
**Wireframes, UI, code and CMS implementation:** Not created; those belong to later stages.

**Stage 06 result:** The repository now has the content strategy, page outlines, draft copy, interface microcopy, SEO metadata, reusable content inventory, asset dependencies and a precise list of claims requiring client verification.

**Next prompt:** docs/prompts/07_UX_WIREFRAMES.md. Do not begin Stage 07 until the client instructs the next stage.


---

## 14. Public website priority and content/data alignment — 22 December 2026

The user has explicitly prioritised the **public website** as the current high-priority deliverable. This section narrows the active Stage 06 work; it does not delete the broader future portal copy already recorded in this document.

**Active public route set**
- Core investor pages: `/`, `/properties`, `/properties/[propertySlug]`, `/how-it-works`, `/investment-model`, `/trust`.
- Public support: `/faqs`, `/contact`, `/legal/terms`, `/legal/privacy`, `/legal/risk-disclosure`.
- Conditional public record service: `/verify-transaction` and result. Do not present as working until the authoritative source, public fields, status definitions, privacy approval and integration are verified.
- Secondary route: `/list-your-property`.
- Optional: `/about`, only after verified company facts are supplied.
- Excluded from the current public-site focus: investor workspace, private account/authentication, owner dashboard, admin/reviewer portal, investment/payment execution and backend service work.

**Reconciliation decisions**
1. The earlier `/process` page is merged into `/how-it-works`; the separate route should not be created or maintained.
2. `/investment-model` is a required public information route in the validated sitemap, but its definitive content is blocked pending the contractual instrument, parties, investor rights, economics, eligibility, UAE regulatory permissions and legal review. Do not fill the gap with competitor copy or general market assumptions.
3. The homepage draft's mobile-app availability panel is not publishable until official app availability, supported platforms and store URLs are confirmed. Remove or withhold that panel from a production content release until then.
4. The homepage Transaction ID CTA is conditional on the live authoritative lookup. If disconnected, remove the functional CTA or state clearly that the service is not available; do not imply a lookup occurred.
5. Existing public copy remains a draft. The current UAE launch market is confirmed; investor eligibility, property jurisdictions, legal suitability and regulatory permissions are not thereby confirmed.
6. The current public property inventory is not supplied in this content task. Do not invent property cards, prices, valuations, yields, transaction counts, images or supporting documents.
7. The secondary `/list-your-property` route must explain submission and review without promising acceptance, publication, timing or investment funding.

**Detailed page-by-page requirements:** See `docs/public-website-content-data-requirements.md` for the public route purpose, content hierarchy, field schema, evidence/document requirements, states, SEO/indexation, release gates and prioritised client inputs. That document is the supporting content/data checklist for this public-site phase; this Stage 06 document remains the source for draft page copy and editorial voice.

**Status:** Public website content/data requirements are defined. Publish-ready factual/legal copy is not complete. No wireframes, new visual directions, design-system changes, code or integrations are authorised by this update.


---

## 15. Public website copy — investor-first working master — 22 December 2026

**Status:** Working copy complete for the approved public route set. It is suitable for content review and design planning, not legal publication. Any unresolved product, legal, financial or operational value is tracked in the root `discussion.md`. This section is the current public-copy master and overrides conflicting public-facing drafts in Section 4. Older portal copy remains historical/future-scope material and is not part of this public-site task.

### 15.1 Public navigation and conversion hierarchy

**Header**
- Brand: Renxt
- Primary navigation: Properties · How it works · Investment model · Trust
- Utility navigation: FAQs · Contact
- Secondary action: List your property
- Primary CTA: Explore properties
- Transaction lookup: show only when the live authoritative lookup is available; otherwise do not show a working CTA.

**Footer**
- Explore: Properties · How it works · Investment model
- Understand: Trust · FAQs
- Company: Contact
- Participate: List your property
- Legal: Terms · Privacy · Risk disclosure
- Do not show Portfolio, Log in, mobile-app badges or private-workspace links as public marketing destinations in this phase.

### 15.2 Home — /

**Purpose:** Move an investor from the Renxt proposition into property discovery, then help them understand what to inspect before making a decision. Owner/agent submission is secondary.

**Hero**
- Eyebrow: PROPERTY INVESTMENT MARKETPLACE
- H1: Know the asset. Understand the interest.
- Body: Explore property opportunities on Renxt. Start with the asset, review the information and documents available, and understand the investment terms before deciding whether to proceed.
- Primary CTA: Explore properties
- Secondary CTA: Understand the investment model
- Supporting line: Property details and investment terms are shown at offering level, subject to the information and documents approved for publication.
- Visual direction: use the already approved Renxt visual system and approved Property Discovery direction. Use actual approved listing imagery only when supplied. Do not fabricate a property card or imply an illustrative asset is live inventory.

**Property discovery introduction**
- H2: Start with the property.
- Body: Explore the properties currently listed on Renxt. Open an opportunity to review its location, property details, available documents and investment information.
- CTA: Browse all properties
- Empty inventory state: No property opportunities are available to view right now. Please check again later.
- Do not replace the empty state with fabricated properties, sample yields or fictional availability.

**Investor decision sequence**
- H2: Look beyond the headline.
- 01 — The asset: Understand the property, its location, use and available supporting information.
- 02 — The interest: Read what the offering represents, who issues it and what rights and restrictions apply.
- 03 — The numbers: Review the amount, fees and any income or return information with its source, date and calculation basis.
- 04 — The risks and exit: Understand the material risks, holding conditions, transfer limits and exit process before proceeding.
- CTA: Understand the investment model
- Note: The exact legal and financial terms are specific to each approved offering.

**How Renxt works**
- H2: From property review to investor decision.
- 01 — Submission: An owner or authorised agent submits property information and supporting material.
- 02 — Renxt review: Renxt reviews the submission against its listing process.
- 03 — Publication: Listings approved for publication can appear in the public marketplace.
- 04 — Investor review: Investors can inspect the published information and documents for an opportunity.
- Supporting note: Approval for publication is not, by itself, a guarantee of title, valuation, legal compliance, investment suitability or performance.
- CTA: See how it works

**Trust and evidence**
- H2: Know what sits behind the listing.
- Body: Review the source and date of important property information. Where documents are available, check what they cover and who prepared them. Renxt's publication status and the underlying evidence serve different purposes.
- CTA: How to review a property
- Do not show certification marks, regulator logos, partner logos, customer counts or trust statistics without approved evidence.

**Secondary owner/agent route**
- H2: Have a property to submit?
- Body: Owners and authorised agents can submit property information for Renxt review. A submission does not guarantee approval, publication, investment or funding.
- CTA: List your property

**Homepage SEO**
- Title: Renxt | Explore Property Investment Opportunities
- Meta description: Explore property opportunities on Renxt. Review property information, available documents and the investment terms published for each listing.

### 15.3 Properties — /properties

**H1:** Explore properties

**Intro:** Browse the property opportunities currently published on Renxt. Select a listing to review the asset, available supporting information and the investment terms provided for that opportunity.

**Search**
- Label: Search properties
- Placeholder: Search by property name or location
- Search action: Search
- Clear action: Clear search

**Filters — show only when the underlying published inventory supports them**
- Location
- Property type
- Investment status
- Investment amount (only when the approved offer amount/minimum is available and comparable)
- Sort: Recently added; Property name A–Z
- Price/amount sorting only after the displayed field and comparison basis are approved.
- Do not add yield, return, occupancy or appreciation filters until the data is comparable, sourced, dated and approved.

**Listing card**
- Property name
- Location
- Property type
- One-line property summary
- Published investment status
- Updated date
- CTA: View opportunity
- Optional fields: investment minimum, unit/token price, target amount, available allocation and income information. Show only when approved and accompanied by a clear definition, currency/unit, source and date.

**States**
- Loading: Loading property opportunities…
- No inventory: No property opportunities are available to view right now. Please check again later.
- No filter results: No properties match these filters. Try changing your search.
- Error: We couldn't load property opportunities. Please try again.
- Closed: This opportunity is no longer open for investment. Its public information may remain available for reference, if approved.
- Do not show draft, submitted, under-review, changes-requested or rejected listings.

**SEO**
- Title: Explore Properties | Renxt
- Meta description: Browse property opportunities published on Renxt. Review asset information, available documents and offering details.

### 15.4 Property detail — /properties/[propertySlug]

**Purpose:** This is the central investor decision page. It must present the property and its investment offering as related but distinct subjects.

**Top section**
- H1: {{property.name}}
- Location: {{property.location_display}}
- Category: {{property.asset_type}}
- Status: {{property.public_offer_status}}
- Updated: Last updated {{property.updated_at}}
- Intro: Review the property information and investment terms available for this opportunity. Check the source and date of important figures and read the relevant documents before proceeding.

**Section: The property**
- H2: About the property
- Body: {{property.description}}
- Facts, where supplied and approved: property type, location/community, area and unit, configuration where relevant, use/condition, occupancy/operating status, completion status and photographs.
- Show only relevant facts for the asset category. Do not force bedroom/bathroom fields onto hospitality or commercial assets.
- Show source/date for material facts where available.

**Section: The investment**
- H2: What the offering represents
- Body template: This opportunity is structured as {{approved_instrument_summary}}. Review the offering documents for the rights, obligations and restrictions that apply.
- Required fields: instrument, issuer/obligor, title holder, investor rights, token/record meaning, governing jurisdiction, custody/record source and restrictions.
- If any required field is unapproved, show a neutral “Investment structure details are being finalised” state and do not invite the visitor to invest.

**Section: Offering terms**
- H2: Investment details
- Fields, only when approved: offering target, minimum investment, unit/token definition and price, currency, allocation, fees, taxes, term/holding period, distribution policy and exit/transfer conditions.
- Every displayed financial figure must carry its currency, unit, definition, source, date and whether it is an actual, current term, historical result or projection.
- Intro: Review the terms for this opportunity. The figures shown should be read together with the offer documents and risk disclosure.
- CTA: Review the offering documents
- Investment CTA: Continue to investment review — only when legal, commercial, eligibility and operational gates are approved and the action is actually supported.
- Disabled state: Investment details for this opportunity are not available yet.

**Section: Valuation and evidence**
- H2: Valuation and supporting information
- Fields: valuation amount/currency, valuation date, valuer/provider, valuation basis/methodology, report link, source and publication permission.
- Helper: A valuation reflects a particular date and basis. Review the report and its assumptions.
- Do not label the property “verified” based solely on a listing review.

**Section: Documents**
- H2: Documents for this opportunity
- Intro: Review the documents made available for this opportunity. Each document should identify its type, source, date and version.
- Actions: View document · Download
- Empty state: No public documents are available for this opportunity yet.
- Never show confidential, personal, KYC, bank or restricted documents publicly.

**Section: Risks, fees and exit**
- H2: Before you decide
- Body: Property investments involve risk. The value of a property and any income from it may change. You may not be able to exit or transfer an investment when you want to. Review the specific risks, fees, restrictions and exit terms in the approved documents for this opportunity.
- Links: Risk disclosure · Fees and costs · Investment model
- This is plain-language orientation, not a substitute for counsel-approved risk disclosure.

**Section: Questions**
- H2: Questions about this opportunity?
- Body: Contact Renxt and include the property reference so the team can identify the listing you are asking about.
- CTA: Contact Renxt

**SEO**
- Title: {{property.name}} | Property Opportunity | Renxt
- Meta description: Review {{property.name}} on Renxt, including property information, available documents and published investment terms.
- Index only approved public listings. Noindex drafts, private documents, restricted records and non-public offers.

### 15.5 How it works — /how-it-works

**H1:** How Renxt works

**Intro:** Renxt brings property submissions, listing review and investor discovery into one process. Each public opportunity should give investors the information available to review before they decide what to do next.

**01 — A property is submitted**
An owner or authorised agent submits property information and the supporting documents requested by Renxt.

**02 — Renxt reviews the submission**
Renxt reviews the submission under its listing review process. The team may approve it for publication, request further information or decline publication.
- Do not publish a promised review duration until an operational service level is approved.

**03 — An approved opportunity is published**
Only listings approved for publication by Renxt appear in the public marketplace. Publication approval describes the listing's publication status; it does not, on its own, confirm legal title, valuation, regulatory compliance or investment suitability.

**04 — Investors review the opportunity**
Investors can inspect the property details, investment structure, offering terms, available documents, fees and risks that have been approved for publication.

**05 — Next steps depend on the live offering**
Where an approved investment journey is available, the property page explains the applicable eligibility checks and next steps. Do not describe payment, allocation, wallet, token delivery or investment completion unless those services are connected and verified.

**CTA:** Explore properties
**Secondary CTA:** List your property

**SEO**
- Title: How Renxt Works | Renxt
- Meta description: Learn how properties are submitted, reviewed for publication and presented for investor discovery on Renxt.

### 15.6 Investment model — /investment-model

**Status:** Publishable only as a neutral explainer until the instrument and terms receive stakeholder and UAE legal approval.

**H1:** Understand the investment model

**Intro:** Before considering a property opportunity, understand what the investment represents, which parties are involved, how costs and income are handled, and what restrictions apply. The exact terms must be read from the approved documents for each offering.

**Section: What does an investment represent?**
The investment interest, the rights attached to it and the entity responsible for issuing or recording it must be clearly identified in the offering documents.
- Dynamic approved fields: legal instrument; issuer/obligor; property title holder; investor rights; token/record meaning; governing law; register/custody arrangements.
- Until approved: “Renxt's final investment structure and the rights represented by each investment are being finalised. This page will be updated when the relevant terms are approved.”

**Section: How is an opportunity funded?**
Explain the approved offering target, unit or token definition, minimum, pricing, allocation and payment sequence. Do not publish a competitor's minimum or payment process as a Renxt term.

**Section: Income and costs**
Explain whether income is distributed, how it is calculated, the frequency, deductions, fees, taxes, expenses and whether figures are historical, current or projected. Do not describe income as guaranteed.

**Section: Holding, transfer and exit**
Explain the term, lock-in, transfer restrictions, available exit routes, conditions, fees and the possibility that a sale or transfer may not be available.

**Section: Risks and eligibility**
Show the approved risk disclosures and investor eligibility rules before an investment action. Do not say the offering is available to everyone.

**CTA:** Explore properties
**SEO:** Title: Investment Model | Understand Property Investment | Renxt
**Meta description:** Understand the investment structure, costs, risks and terms that apply to Renxt property opportunities.

### 15.7 Trust — /trust

**H1:** Review the information behind each opportunity

**Intro:** An informed decision starts with knowing where property information comes from, what Renxt's publication status means and which documents are available to inspect.

**What publication approval means**
A listing marked approved for publication has passed Renxt's publication review. This status should not be read as a guarantee of title, value, legal compliance, investment performance or suitability.
- Publish the actual review checklist and its limits when approved.

**Property information and evidence**
Important information should identify its source and date. Where a third-party valuation or report is available, identify its author, date, basis and scope. Distinguish owner/agent-provided information from independent reports and Renxt-generated records.

**Investment terms**
The rights, parties, costs, income terms and exit restrictions should be stated in the approved documents for each opportunity. Do not rely on generic platform statements where the property-specific terms differ.

**Transaction records**
A public transaction lookup may be offered only when the authoritative record source and public fields are approved and connected. A record lookup is not, by itself, proof of identity, legal title, beneficial ownership or future performance.

**Privacy**
Public pages must not expose investor identity, contact details, KYC documents, bank/source-of-funds information or private account records.

**SEO**
- Title: Trust and Property Information | Renxt
- Meta description: Understand Renxt listing publication status, property information sources and the documents available for review.

### 15.8 FAQs — /faqs

Use these answers only where the underlying product behavior is confirmed. Add the relevant legal/product answer after stakeholder approval.

1. **What is Renxt?**  
   Renxt is a property investment marketplace where visitors can explore opportunities published for public review and inspect the information made available for each listing.

2. **How are properties added to Renxt?**  
   An owner or authorised agent submits property information and supporting material. Renxt reviews the submission before it can be published.

3. **Does approval mean a property is legally verified?**  
   No. Approval for publication describes the listing's publication status. It should not be treated as a guarantee of title, valuation, legal compliance or investment suitability.

4. **What does an investment represent?**  
   The rights and legal structure depend on the approved offering documents. Review the specific instrument, issuer, title holder and investor rights before proceeding. [CLIENT INPUT REQUIRED: final instrument and approved wording.]

5. **What is the minimum investment?**  
   The minimum, if any, is specific to the approved offering and will be displayed with its currency and unit. [CLIENT INPUT REQUIRED: approved minimum and calculation rules.]

6. **Will I receive rental income?**  
   Any income or distribution depends on the terms, property performance, expenses and applicable documents. Frequency and calculation must be stated for the specific offering. [CLIENT INPUT REQUIRED: approved distribution policy.]

7. **What fees will I pay?**  
   Applicable fees and third-party costs should be itemised in the offering documents before an investment action. [CLIENT INPUT REQUIRED: Renxt fee schedule.]

8. **Can I sell or transfer my investment?**  
   Transfer and exit rights depend on the legal structure and offering terms. A sale may be restricted or unavailable when requested. [CLIENT INPUT REQUIRED: approved transfer and exit policy.]

9. **Who can invest?**  
   Eligibility depends on the applicable jurisdiction and approved offering rules. [CLIENT INPUT REQUIRED: investor categories, residency, age and restrictions.]

10. **How can I check a Transaction ID?**  
    The public lookup will be available only when Renxt's authoritative transaction source and public result fields are connected and approved. [CLIENT INPUT REQUIRED: source, status dictionary, public fields and privacy approval.]

11. **Can I submit a property to Renxt?**  
    Owners and authorised agents can submit property information for review. Submission does not guarantee approval or publication.

12. **How can I contact Renxt?**  
    Use the contact details published on the Contact page. [CLIENT INPUT REQUIRED: monitored support channel and operating hours.]

**SEO**
- Title: Property Investment FAQs | Renxt
- Meta description: Find answers about Renxt property listings, investment information, documents, fees, risks and the review process.

### 15.9 Contact — /contact

**H1:** Contact Renxt

**Intro:** Have a question about a property listing, the investment information published on Renxt or submitting a property? Send the team a message.

**Form fields**
- Name
- Email address
- Subject: Property opportunity · Investment information · Property submission · Website support · Other
- Property reference (optional)
- Message
- Consent to be contacted: exact wording requires privacy approval.
- CTA: Send message

**Form states**
- Required: Complete the required fields.
- Invalid email: Enter a valid email address.
- Sending: Sending your message…
- Success: Your message has been sent. The Renxt team will respond using the contact details you provided.
- Error: We couldn't send your message. Please try again or use the published support email.
- Do not display a success state unless the form service confirms receipt.

**Contact details**
- Public email, phone, address and business hours: [CLIENT INPUT REQUIRED].
- Form recipient, data controller, retention and privacy notice: [CLIENT INPUT REQUIRED].
- Do not publish a non-monitored contact channel.

**SEO**
- Title: Contact Renxt
- Meta description: Contact Renxt with questions about property opportunities, investment information or property submissions.

### 15.10 Legal routes — /legal/terms, /legal/privacy, /legal/risk-disclosure

These are required routes, but this content document does not draft substitute legal instruments.

**Terms page**
- H1: Terms and conditions
- Intro placeholder: “These terms govern access to and use of the Renxt website and the services described in them.”
- Required: contracting legal entity, company number/address, service description, account terms where relevant, intellectual property, disclaimers, liability, governing law, dispute process, amendments and contact.
- Status: [CLIENT INPUT REQUIRED — counsel-approved terms for the correct entity and jurisdictions].

**Privacy page**
- H1: Privacy notice
- Intro placeholder: “This notice explains how Renxt collects, uses, stores and shares personal information when you use the website or contact the team.”
- Required: data controller, data categories, purposes, lawful basis, recipients/processors, cross-border transfers, retention, user rights, security description, cookies/tracking, contact and complaint process.
- Status: [CLIENT INPUT REQUIRED — data map and counsel-approved privacy notice].

**Risk page**
- H1: Risk disclosure
- Intro placeholder: “Property-related investments involve risk. Read the risks and the specific offering documents before making an investment decision.”
- Required: instrument-specific, property-specific and jurisdiction-specific risks; loss/liquidity/valuation/tenant/operating/market/currency/counterparty risks as applicable; no unsupported universal boilerplate.
- Status: [CLIENT INPUT REQUIRED — counsel-approved risk disclosure aligned to the actual investment instrument].

### 15.11 List your property — /list-your-property

**Positioning:** Secondary route. It must not compete with investor discovery in the main hero.

**H1:** Submit a property for review

**Intro:** Owners and authorised agents can submit property information for Renxt to review. The team will assess the submission before deciding whether it can be published.

**What to prepare**
- Property identity and location.
- Ownership or authority-to-submit information.
- Property facts and current use/status.
- Valuation information and supporting reports, if available.
- Legal and encumbrance information.
- Photographs and other supporting documents.
- [CLIENT INPUT REQUIRED: final required/optional intake checklist by asset type.]

**What happens next**
1. Submit the property information and supporting documents.
2. Renxt reviews the submission.
3. Renxt may request further information, approve the listing for publication or decline it.
4. If approved, the public listing may be published with the information cleared for disclosure.

**Important:** Submission does not guarantee acceptance, publication, investment, funding or a review time.

**CTA:** Start property submission
- Enable only when the submission form is connected and its privacy/consent language is approved. Otherwise use “Contact Renxt about a property submission”.

**SEO**
- Title: List a Property | Renxt
- Meta description: Submit property information to Renxt for review and possible publication in the property marketplace.

### 15.12 Public copy release rules

- The public website is investor-first. The primary homepage CTA is “Explore properties”; owner/agent submission is secondary.
- Do not present a live Transaction ID lookup, mobile app, investment execution, account, payment, wallet, token allocation or distribution service unless it is connected and verified.
- Do not publish competitor-derived figures as Renxt values. See root `discussion.md` for stakeholder proposals and source-specific benchmarks.
- Do not publish legal pages until the correct entity, jurisdiction and counsel-approved wording are supplied.
- Do not publish financial figures without currency, unit, definition, source, date, calculation basis and approval.
- Keep empty, unavailable and disconnected states explicit. Never fill an empty marketplace with sample listings or sample financial values.
- This copy master is ready for stakeholder review and subsequent wireframing. It is not a claim that legal/commercial launch approvals are complete.


### 15.13 Listing and offer data clarification — approved

The screenshot-derived listing fields are incorporated as content/data requirements, not as a visual reference.

- Support a controlled Primary / Secondary Marketplace field. Display secondary marketplace discovery only when Renxt confirms legal permission, operating capability and actual eligible inventory.
- Treat property and offer as separate records. Property-level fields include reference, title, asset type, approved location, summary and licensed media. Offer-level fields include marketplace type, public offer status, unit/token label, unit price and currency, total units, available units, availability timestamp and last-updated date.
- Do not display a bare percentage or generic “return”. Distinguish gross rental yield, net rental yield, historical return and projected return. Each requires its formula, period, included costs, source, as-of date, classification and publication approval.
- Explain what one unit represents and how availability is calculated/refreshed. Suppress stale or unreliable available-unit counts.
- Do not imply that a token/unit is direct title ownership, that a secondary market guarantees liquidity, or that Renxt provides deed stewardship/property management/custody without verified mandates.
- The quarterly distribution statement from the supplied reference remains a stakeholder decision; it is not publishable as a Renxt promise until approved terms and operating mechanics exist.
- Do not use screenshot aggregate metrics on the homepage. Publish aggregate metrics only with authoritative source, definition, calculation, date and approval.
- The screenshot is data context only. Do not reproduce its layout, typography, colours, composition, copy or section order.
