# Renxt — Sitemap and UX Architecture

**Stage:** 05 — Sitemap and UX architecture  
**Revision:** 3 — UAE launch, contractual-interest language and investor-first hierarchy (21 December 2026)  
**Status:** Investor-first UX working architecture approved to proceed; precise contractual rights and UAE legal terminology remain subject to client/legal confirmation  
**Prepared:** 17 December 2026  
**Approved brand direction:** Clarity before commitment  
**Brand line:** “Know the asset. Understand the interest.”  
**Primary project reference:** docs/00-project-context.md  
**Market research:** docs/02-research-and-competitors.md  
**Brand strategy:** docs/03-brand-strategy.md  
**Visual identity:** docs/04-brand-guidelines.md  
**Decision register:** docs/decisions-and-assumptions.md  
**Prompt:** docs/prompts/05_SITEMAP_AND_UX_ARCHITECTURE.md

---

## 1. Correction to the previous architecture

The first version of Stage 05 incorrectly treated Renxt as an informational / enquiry-only website and excluded the owner, agent, investor and admin portal interfaces. That was too narrow.

The client clarified that **this project is frontend design and implementation**. We are not designing or building backend services in this stage. The frontend must nevertheless represent the complete visible experience for the roles and workflows shown in the supplied portal walkthrough.

### Client-confirmed product model

1. Renxt has a public real-estate marketplace.
2. The property listing route is **/properties**.
3. A property owner or an agent acting for an owner can submit a property listing.
4. A Renxt admin reviews submitted properties.
5. Only approved properties are published in the public marketplace.
6. Visitors/investors can browse an approved property, review the opportunity and proceed through the investment frontend.
7. A transaction can be checked publicly using its Transaction ID.
8. The experience must communicate transparency across the listing, approval, investment and transaction-record journey.

These are the client's product requirements. They do not confirm the specific legal instrument, financial product, blockchain network, title-registration method, or payment provider.

### Frontend scope

This project includes the visible UI for:

- Public website and property marketplace.
- Property detail and investment journey.
- Public transaction verification.
- Investor account / portfolio experience.
- Owner and agent portal.
- Renxt admin / reviewer portal.
- SPV, property, owner, role, user, token and distribution management screens shown in the walkthrough.

### Out of scope for frontend design / implementation stages

- Designing or implementing database schemas, APIs, smart contracts, wallets, blockchain nodes, payment rails, KYC vendors, email/SMS services, file storage, access-control services or admin automation.
- Claiming that a transaction is blockchain-verified until the underlying ledger/network and verification method are confirmed.
- Designing backend architecture or business rules as if the walkthrough's demo values were production rules.

The frontend will define the information users see, forms they complete, states they encounter and actions available to each role. The real services and data integrations will be connected only in the later technical/build stages after their contracts are confirmed.

---

## 2. Walkthrough review and how it informs the UX

The supplied 39-minute meeting recording was visually reviewed. The screen share includes the current ReNxt public site and an AstonGreens-branded portal/demo. The portal is treated as a **workflow reference**, not as Renxt's final design system or a verified specification of live backend behavior.

### Visible portal areas observed

- Login / account entry.
- Owner identity and KYC-style profile form.
- Owner dashboard and property management.
- Register Property multi-step form.
- SPV Management and SPV detail with approval status.
- Property Role Management.
- User Management.
- Review Requests, with visible Properties, Token Requests and SPV Requests sub-items.
- Token Management, token detail, token parameters and transaction ID / token count fields.
- Distribution section.
- A public ReNxt site with Flow, Portfolio, Marketplace, Process and Trust navigation, plus account entry and opportunity CTA.

### Property registration steps visible in the walkthrough

The registration flow is presented as a sequence broadly labelled:
1. Owner Identity.
2. Property Identification.
3. Property Details.
4. Legal & Encumbrance.
5. Property Valuation.
6. Tokenization.
7. Declarations.

This seven-step sequence is retained as the starting point for the frontend form. Exact fields, document requirements, validation rules and mandatory/optional status must be confirmed against Renxt's approved property intake checklist. Demo values, fake company details, test IDs, wallet balances and sample property information must not be copied into production UI.

### Admin structure visible in the walkthrough

The demo admin navigation includes:
- Dashboard.
- Owner Management.
- SPV Management.
- Property Role Management.
- User Management.
- Review Requests: Properties, Token Requests, SPV Requests.
- Settings.

The portal also shows property/token and distribution management views. These modules inform the proposed admin UI inventory below.

### Important design decision

Use the walkthrough for **role coverage, task order, data grouping and status visibility**. Use the approved Renxt identity from Stage 04 for its visual treatment. Do not carry over the AstonGreens logo, green demo palette, sample figures or demo copy.

---

## 3. User roles and their primary tasks

| Role | Frontend purpose | Main tasks |
|---|---|---|
| Public visitor | Explore the company and marketplace without an account. | Browse properties, filter/search, view property details, understand the model, check a transaction ID, sign in/register, begin an enquiry. |
| Investor | Review and manage an investment relationship. | Invest in an approved opportunity, see a portfolio, review transaction history and transaction IDs, view distributions and access relevant documents. |
| Property owner | Submit and manage a property listing. | Create a profile, complete required identity/business information, submit a property, monitor review status, respond to change requests and view approved/live listings. |
| Agent | Submit and manage a listing on behalf of an owner, subject to Renxt's permission model. | Register as an agent, associate the property with the owner, submit property details/documents, track approval and handle requested changes. |
| Renxt admin / reviewer | Review and manage platform submissions and user-facing records. | Review property, owner, SPV and token requests; approve, reject or request changes; manage users/roles; view tokens and distributions. |
| Renxt operations / finance reviewer — role to confirm | View or maintain approved distribution and transaction-facing information. | Review distribution records and transaction information within assigned permissions. |
| SPV / company representative — conditional account type | Provide company/SPV details connected to a property or asset structure. | Submit SPV/company profile details and required documents; view review status. |

The actual permission matrix must come from the client-approved role policy. The visual design should not assume every owner, agent, reviewer or admin can access every module.

---

## 4. Recommended sitemap

The site is organised into four visible experiences with shared account entry and a common design system.

### 4.1 Public website

~~~text
/
├── Home
├── Properties                         /properties
│   ├── Property detail                /properties/:propertySlug
│   └── Investment / allocation        /properties/:propertySlug/invest
├── How It Works                       /how-it-works
├── Process                            /process
├── Trust & Transparency               /trust
├── Verify a Transaction               /verify-transaction
│   └── Verification result            /verify-transaction/:transactionId
├── Portfolio                          /portfolio
│   └── Sign-in required for personal holdings
├── List Your Property                 /list-your-property
├── About Renxt                        /about
├── FAQs                               /faqs
├── Contact                            /contact
└── Legal
    ├── Risk Disclosure
    ├── Terms and Conditions
    └── Privacy Notice
~~~

### 4.2 Shared account entry

~~~text
/account
├── Login                              /login
├── Create account                     /register
├── Forgot password                    /forgot-password
├── Account verification               /verify-account
└── Role / account type selection      /account-type
~~~

Role-specific routes must be protected and rendered according to the authenticated user's assigned access. This is a frontend route and navigation requirement, not a definition of the backend authentication mechanism.

### 4.3 Investor portal

~~~text
/portfolio
├── Overview                           /portfolio
├── My Investments                     /portfolio/investments
├── Investment detail                  /portfolio/investments/:investmentId
├── Transactions                       /portfolio/transactions
├── Distributions                      /portfolio/distributions
├── Documents                          /portfolio/documents
└── Profile and settings               /portfolio/settings
~~~

### 4.4 Owner / agent portal

~~~text
/owner
├── Dashboard                          /owner/dashboard
├── My Properties                      /owner/properties
│   ├── Register Property              /owner/properties/new
│   ├── Edit Property                  /owner/properties/:propertyId/edit
│   ├── Property detail / status       /owner/properties/:propertyId
│   └── Submission history             /owner/properties/:propertyId/history
├── Owner / Agent Profile               /owner/profile
├── Identity / Business Verification  /owner/verification
├── Documents                          /owner/documents
├── Transactions / Listing activity    /owner/activity
└── Account settings                   /owner/settings
~~~

### 4.5 Renxt admin / reviewer portal

~~~text
/admin
├── Dashboard                          /admin/dashboard
├── Owner Management                   /admin/owners
│   └── Owner detail                   /admin/owners/:ownerId
├── SPV Management                     /admin/spvs
│   └── SPV detail                     /admin/spvs/:spvId
├── Property Management                /admin/properties
│   └── Property detail                /admin/properties/:propertyId
├── Review Requests
│   ├── Property Requests              /admin/reviews/properties
│   ├── Token Requests                 /admin/reviews/tokens
│   └── SPV Requests                   /admin/reviews/spvs
├── Property Role Management           /admin/roles
├── User Management                    /admin/users
│   └── User detail                    /admin/users/:userId
├── Token Management                   /admin/tokens
│   └── Token detail                   /admin/tokens/:tokenId
├── Distributions                      /admin/distributions
└── Settings                           /admin/settings
~~~

The admin route inventory reflects the modules visible in the reference portal. Exact modules, reviewer roles and final permission boundaries must be validated with Renxt before implementation.

---

## 5. Public navigation and page inventory

### Public header

Recommended desktop navigation:

- **Properties** — primary marketplace entry.
- **How It Works**
- **Trust**
- **Verify Transaction**
- **Portfolio** — opens investor portfolio if signed in, otherwise login.
- **List Your Property** — owner/agent acquisition CTA.
- **Log in** — account entry.

The homepage should also provide a prominent **Explore Properties** action.

Do not hide the marketplace under a generic “Opportunities” label. The user explicitly wants a clear property listing destination with URL /properties.

### Public page inventory

| Page / route | Priority | Purpose and audience | Required content / key UI | Main action |
|---|---|---|---|---|
| Home / | P0 | Explain Renxt and route visitors into the marketplace or the correct role journey. | Brand proposition; selected property opportunities only if approved; how it works; ownership/transaction transparency explanation; owner/agent route; verified trust material. | Explore Properties |
| Properties /properties | P0 | Browse all approved and published property opportunities. | Search; filters; sort; property cards; asset status; approved and available inventory only; pagination/load-more; empty/loading/error states. | Open property |
| Property detail /properties/:propertySlug | P0 | Let a visitor evaluate one approved property before investing. | Gallery; property identity and location; category; summary; legal/ownership explanation; valuation and diligence details; investment terms; fee/risk information; availability; documents; transaction/disclosure links. | Invest in this property, only while open and approved |
| Investment /allocation /properties/:propertySlug/invest | P0 — gated | Present the investment commitment journey for an approved property. | Units/amount selection; price and total calculation; fees; available allocation; disclosures; review; confirmation; processing/pending/success/failure states. | Confirm investment / continue to approved payment or wallet step |
| How It Works /how-it-works | P0 | Explain the investor and property lifecycle. | Owner/agent submission; Renxt review; approval and publication; investor browsing; investment record; ongoing information; transaction verification. | Explore Properties / List Your Property |
| Process /process | P1 | Give a more detailed view of the operational steps if needed beyond the concise explainer. | Sourcing/intake; verification/review; property publication; investment; records and distributions. Only include steps confirmed by Renxt. | Explore Properties |
| Trust /trust | P0 | Explain what can be checked and how transparency works. | Approval process; documents and evidence available; what the Transaction ID proves; how to verify; limits of public data; responsible entities when confirmed. | Verify a Transaction |
| Verify Transaction /verify-transaction | P0 | Let anyone enter a Transaction ID and check a public transaction record. | Transaction ID field; lookup/loading state; verification result; record status; public transaction details; timestamp; linked property; link to public record where appropriate. | Verify |
| Verification result /verify-transaction/:transactionId | P0 | Display the result for a supplied transaction ID. | Verified / pending / not found / invalid / unavailable states; public record attributes; related property and receipt/document link where available. | View property / copy transaction reference |
| Portfolio /portfolio | P0 | Provide investors with a clear entry to personal holdings. | Signed-in account dashboard; otherwise a login gate with explanation. | Log in / View Portfolio |
| List Your Property /list-your-property | P0 | Route an owner or agent to the right listing submission path. | Explain listing requirements; select Owner or Agent; show the submission steps; sign-in/register requirement. | Start Listing |
| About /about | P1 | Explain the legal entity, team and role of Renxt. | Verified company details, people and responsibility boundaries. | Contact Renxt |
| FAQs /faqs | P0 | Answer common marketplace, listing, investment and verification questions. | Questions grouped by audience/topic; answers link to the appropriate process or record page. | Open relevant journey |
| Contact /contact | P1 | Support users who need help. | Verified channels and a minimal contact route. | Contact Renxt |
| Legal pages | P0 — content gated | Provide approved terms, privacy and risk disclosures for the actual service. | Counsel-reviewed and jurisdiction-appropriate text. | Read / download |

### Marketplace card information

The listing card should show the information necessary to compare properties without pretending that all assets have identical financial structures. Potential fields:

- Property image.
- Property name / listing title.
- Location and area.
- Property category: residential, hospitality or commercial, where applicable.
- Current listing status.
- Investment availability / subscription progress, if approved and backed by current data.
- Minimum investment or unit price, if confirmed.
- Indicative rental information only if the calculation, period, assumptions and legal wording have been approved.
- A concise link to property details.

Do not invent occupancy, tenant, valuation, price, yield, investment availability or funding progress for empty/example cards.

### Property detail information architecture

Recommended order:

1. Property gallery and essential identity.
2. Location, category and current status.
3. Property overview and key facts.
4. What the investor receives and the legal entity/title-holder explanation.
5. Valuation, title and due-diligence information.
6. Investment amount, unit/interest price and current availability.
7. Rental income, expenses and distributions (only if documented).
8. Fees, risks, restrictions and exit conditions.
9. Downloadable property documents and transaction records.
10. Investment CTA and questions/support route.

A property page must distinguish confirmed facts, operator-provided statements, independent reports, historic actuals and projections. The interface must identify the date/source of important figures.

---

## 6. Public marketplace filtering and states

### Recommended filters

Only show filters supported by the available listing data:

- Location / city / region.
- Property category.
- Property status (for example, open for investment / fully allocated / closed, once statuses are confirmed).
- Investment amount range, if a real minimum/maximum is provided.
- Sort by newest, price or other approved objective field.

Optional filters such as rental yield, occupancy or asset value must not be included until the data is trustworthy, comparable and legally approved.

### Marketplace states

| State | Frontend behavior |
|---|---|
| Initial loading | Skeletons with stable card dimensions; do not display invented property information. |
| Results | Show only published, admin-approved properties marked as open/available according to the approved status source. |
| No results | Explain that no properties match the selected filters; provide Clear filters. |
| No active properties | Explain that there are currently no opportunities available; retain the owner/agent listing route. |
| Error | Explain that listings could not be loaded; provide retry and non-blocking help route. |
| Closed / fully allocated | Do not show an invest action. Provide a clear closed status and public history only if approved. |
| Draft / review / rejected | Never expose these records in the public marketplace. They belong only in the owner's portal and admin views. |

---

## 7. Owner and agent listing journey

### Entry journey

~~~mermaid
flowchart TD
    A[Visitor selects List Your Property] --> B[Choose Owner or Agent]
    B --> C{Signed in?}
    C -->|No| D[Create account / Login]
    C -->|Yes| E[Owner or agent profile]
    D --> E
    E --> F[Complete required identity / business profile]
    F --> G[Start property registration]
    G --> H[Complete seven-step listing form]
    H --> I[Review listing summary and declarations]
    I --> J[Submit for Renxt review]
    J --> K[Show submission reference and status]
    K --> L{Admin review outcome}
    L -->|Approved| M[Listing becomes eligible for public publication]
    L -->|Changes requested| N[Owner / agent edits and resubmits]
    L -->|Rejected| O[Show decision and permitted next steps]
~~~

### Owner vs agent selection

- **Owner:** submits a property as the owner or authorised representative.
- **Agent:** identifies the owner and their own agency/representation details, then submits the property on the owner's behalf.
- The interface must clearly label who is the property owner and who is the submitting agent.
- Any authority/mandate documents shown in the UI must be defined by Renxt and legal review; do not invent a legal form or attest to authority automatically.

### Seven-step property listing wizard

The sequence is based on the supplied video walkthrough and needs confirmation against Renxt's final intake checklist.

| Step | Working title | Frontend purpose | Likely information groups — exact fields pending |
|---|---|---|---|
| 01 | Owner Identity | Link the listing to the correct owner or authorised submitter. | Owner type; identity/business profile; contact; agent/mandate relationship where applicable. |
| 02 | Property Identification | Identify the property and its location. | Property title/reference; address/location; unit/plot or property identifiers; property category. |
| 03 | Property Details | Capture the property attributes. | Area, built-up area, configuration, amenities, property condition, construction/completion/occupancy status. |
| 04 | Legal & Encumbrance | Capture legal ownership and relevant restrictions. | Title/ownership details; encumbrance or charge information; relevant document upload slots; legal declarations. |
| 05 | Property Valuation | Capture supporting value information. | Valuation amount, date, valuer/source, report upload, valuation notes. |
| 06 | Investment / Tokenization Details | Collect the approved investment structure and allocation information. | Investment/unit structure, target amount, unit count/price or other approved terms; these must match the actual product/legal instrument. |
| 07 | Declarations & Review | Allow the submitter to check, attest and submit. | Declaration checklist, confirmation of data accuracy, document checklist, submission summary. |

### Wizard interaction rules

- Show the current step, completed steps and remaining steps.
- Provide Save Draft and Continue where the system supports draft persistence.
- Validate each step before moving forward; show clear inline errors.
- Support Back without silently losing entered data.
- Display required document types and accepted file formats/sizes once Renxt confirms them.
- Show a full Review Summary before final submission.
- Do not imply that submission equals approval, property verification or public listing.
- After submission, show a unique submission reference if the platform supplies one.
- Keep the owner/agent informed of status and requested corrections.

### Owner / agent property statuses

Recommended UI labels (final status model is a client/backend decision):

- Draft.
- Submitted.
- Under Review.
- Changes Requested.
- Resubmitted.
- Approved.
- Published / Live.
- Rejected.
- Closed / Unpublished.

The frontend must map the final status values supplied by the platform; it must not invent or locally manufacture an approval.

### Owner / agent dashboard

Recommended dashboard modules:

- Overview of total submitted listings and statuses.
- Properties table/cards with location, category, submission date, status and latest update.
- Quick action: Add Property.
- Change requests requiring attention.
- Recently updated listings.
- Account/profile verification status.
- Listing activity / history.

Only show metrics and activity that the connected platform can provide. Empty states should guide the owner to register the first property.

---

## 8. Investor and investment journey

### Public-to-investor journey

~~~mermaid
flowchart TD
    A[Visitor opens /properties] --> B[Search and filter approved properties]
    B --> C[Open property detail]
    C --> D[Review property evidence, interest and terms]
    D --> E{Opportunity open?}
    E -->|No| F[Show closed / unavailable status]
    E -->|Yes| G[Select amount or units]
    G --> H[Review price, fees, disclosures and total]
    H --> I{Signed in and eligible under approved rules?}
    I -->|No| J[Login / Register / Eligibility step]
    J --> H
    I -->|Yes| K[Review and confirm]
    K --> L[Payment / wallet / approved transaction step]
    L --> M{Transaction result}
    M -->|Pending| N[Show pending status and reference]
    M -->|Successful| O[Show confirmation and Transaction ID]
    M -->|Failed| P[Show failure and recovery route]
    O --> Q[Open portfolio and public verification]
    N --> Q
~~~

### Investment interface screens

1. **Property selection:** visitor chooses an approved, open opportunity.
2. **Allocation selector:** choose amount/units using the approved investment unit.
3. **Calculation summary:** show unit price, quantity, gross amount, applicable fees, taxes and total — only when actual calculation rules are supplied.
4. **Eligibility / account gate:** sign-in and any client-approved eligibility step.
5. **Disclosure review:** present required offer/risk documents and record acknowledgement through the approved interface.
6. **Final review:** display property, amount/units, total and important terms before the user confirms.
7. **Processing:** show a truthful pending state while the transaction is being completed.
8. **Result:** success or failure based on the platform's result; never show success optimistically.
9. **Receipt:** display the Transaction ID or record reference, property, transaction type, date/time, units/interest and public verification link where permitted.

Payment provider, wallet behavior, signature method, investor eligibility, product instrument and regulatory steps are not defined by this architecture. The UI can be designed around replaceable integration boundaries.

### Investor portfolio

Recommended screens:
- Overview.
- Investment holdings.
- Investment detail.
- Transaction history.
- Distribution history.
- Documents and statements.
- Profile and account settings.

Personal investor information must be visible only inside the authenticated portfolio experience, subject to the approved permissions. A public Transaction ID page must not expose private account, contact, identity, bank or source-of-funds data.

---

## 9. Public Transaction ID verification

This is a core user-visible requirement, not merely a footer link.

### Route

- Public lookup page: **/verify-transaction**
- Direct result route: **/verify-transaction/:transactionId**

A visitor should be able to enter a Transaction ID without logging in. The result should be readable and shareable.

### Lookup journey

~~~mermaid
flowchart TD
    A[Visitor opens Verify Transaction] --> B[Enter Transaction ID]
    B --> C{ID format valid?}
    C -->|No| D[Show format guidance]
    D --> B
    C -->|Yes| E[Submit lookup]
    E --> F{Public record found?}
    F -->|No| G[Show not found / unable to verify]
    F -->|Yes| H[Show public transaction record]
    H --> I{Record status}
    I -->|Confirmed| J[Show verified status and record details]
    I -->|Pending| K[Show pending status and last update]
    I -->|Failed / Reversed| L[Show corresponding status and explanation]
~~~

### Public verification result fields

Recommended fields, subject to the final transaction record schema and privacy approval:

- Transaction ID.
- Verification status.
- Transaction type.
- Related property and public property reference.
- Date/time and timezone.
- Public quantity / units / fractional interest if permitted.
- Public transaction amount only if approved.
- Ledger / network reference or external explorer link only if a real public ledger is used and confirmed.
- Confirmation / block / record reference where applicable.
- Last checked / last updated timestamp.

### Transparency and privacy

“Anyone can check using the Transaction ID” means the public can verify the record and its approved public attributes. It must **not** mean that the public can see the investor's identity, email, phone, KYC documents, bank details, wallet balance or private account information.

If the final system uses a blockchain, distinguish:
- a Transaction ID issued by Renxt;
- the blockchain transaction hash;
- the current confirmation/finality state;
- a Renxt application status.

Do not label a record “blockchain verified” unless the frontend receives and validates the corresponding chain/network result. If the final ledger is an internal registry rather than a public blockchain, use wording such as “transaction record verified” rather than implying an on-chain record.

### Verification states

- Empty: ID field ready.
- Invalid format: explain the accepted ID pattern.
- Loading: show lookup in progress.
- Verified / confirmed: show the approved public data.
- Pending: state that the record exists but is not yet final.
- Failed / reversed / cancelled: show the actual returned state and a neutral explanation.
- Not found: do not imply fraud; say the ID could not be found in the available records.
- Service unavailable: explain that the lookup could not be completed; provide retry.
- Restricted: if a record cannot be public, do not leak its existence or private details.

---

## 10. Admin and reviewer portal

The admin portal is a **frontend surface in scope**. Its screens and interactions will be designed. Backend review automation, storage, permissions services and approval logic are not built in this stage.

### Admin navigation

Recommended sidebar based on the walkthrough:
- Dashboard.
- Owner Management.
- SPV Management.
- Property Management.
- Property Role Management.
- User Management.
- Review Requests:
  - Properties.
  - Token Requests.
  - SPV Requests.
- Token Management.
- Distributions.
- Settings.

If the final role matrix separates Finance, Compliance and Property reviewers, the frontend should display only the modules and actions granted to that role.

### Admin page inventory

| Admin route | Purpose | Main UI components and tasks |
|---|---|---|
| /admin/dashboard | Overview of platform activity. | Summary cards; pending property/owner/SPV/token queues; recently updated records; distribution activity; quick links. |
| /admin/owners | Manage owners and agents. | Search; owner type; status filters; contact and verification status; open owner record. |
| /admin/owners/:ownerId | Inspect a submitter profile. | Identity/business information; verification documents/status; linked properties; submission history; review outcome. Sensitive documents visible only to authorised reviewers. |
| /admin/spvs | Manage SPV/company records. | Search; SPV/company type; jurisdiction; registration details; owner; status; review date. |
| /admin/spvs/:spvId | Inspect SPV details and review record. | Company details; owner information; licence/document references; review status; submitted/approved dates; related properties. |
| /admin/properties | Manage property records. | Search; title/property reference; location; type; submitter; status; valuation date; open review/detail. |
| /admin/properties/:propertyId | Review property information. | Seven-step submission summary; evidence/documents; valuation; legal details; investment terms; activity history; reviewer actions. |
| /admin/reviews/properties | Review property submissions. | Queue; status/age filters; reviewer; submission date; open review. |
| /admin/reviews/tokens | Review tokenization/investment-structure requests. | Related property/SPV; submitted parameters; documents; reviewer notes; status. |
| /admin/reviews/spvs | Review SPV/company submissions. | SPV queue; jurisdiction/type; owner; registration evidence; status; open review. |
| /admin/roles | Configure visible user-role permissions. | Role table and permission matrix; clear read/write/review/approve separation; changes summary. |
| /admin/users | Manage portal users. | Search; role; owner/agent/investor/admin type; account status; last activity if provided. |
| /admin/users/:userId | Inspect a user. | Profile; role assignments; linked owner/agent; access status; relevant history. |
| /admin/tokens | Manage token/investment records. | Token name/symbol or approved instrument label; status; related property; quantity; unit price; Transaction ID; detail. |
| /admin/tokens/:tokenId | Inspect token/investment record. | Property summary; instrument parameters; amount/count; status; public transaction reference; activity. |
| /admin/distributions | View/manage distribution records. | Property/investment reference; period; gross/net amount; status; record date; reconciliation state, if supplied. |
| /admin/settings | Admin configuration UI. | Profile/security display; notification preferences; configured reference lists; only functions approved for this role. |

### Property review workspace

The reviewer should see:
1. Submission summary and submitter identity.
2. Property identification and location.
3. Property details and images.
4. Legal/title/encumbrance information.
5. Valuation details and source/date.
6. Investment/tokenization terms.
7. Uploaded supporting documents.
8. Declaration acknowledgements.
9. Prior review comments and submission history.
10. Decision actions.

Recommended decision actions:
- Approve.
- Request Changes.
- Reject.

Every decision should require a clear confirmation. Rejection and change requests should capture a reason/comment so the owner/agent can understand what to correct. Final workflow rules and who is authorised to approve are client-owned requirements.

### SPV review workspace

The UI should display:
- SPV/company type and name.
- Jurisdiction.
- Date of incorporation.
- Registration / trade licence references and expiry.
- Authorised representative / signatory.
- Linked owner / entity details.
- Submitted documents.
- Review status and review history.
- Approve / request changes / reject actions for authorised reviewers.

The exact jurisdiction-specific fields are not fixed until Renxt confirms operating countries and legal model.

### Token management UI

The walkthrough shows a token list and token detail/create views. The frontend should support:
- Token / investment record list.
- Related property and SPV.
- Name / symbol or approved product identifier.
- Status.
- Transaction ID.
- Total count / units.
- Price per unit.
- Issuance or creation parameters.
- Detail view and history.

Whether “token” remains the correct user-facing term depends on the final legal instrument. The interface labels must be changeable without redesign if Renxt uses another legal/security/unit term.

### Distribution UI

The frontend should support:
- Distribution overview.
- Property / investment reference.
- Period covered.
- Gross amount.
- Deductions and fees.
- Net distribution amount.
- Record/payment status.
- Transaction reference.
- Detail / statement link.

These are display requirements. Actual calculation rules, accounting, reconciliation, payment and scheduling are outside the frontend architecture scope.

---

## 11. Shared navigation and role-based behavior

### Public header

- Properties.
- How It Works.
- Trust.
- Verify Transaction.
- Portfolio.
- List Your Property.
- Log in / account menu.

### Owner / agent portal navigation

- Dashboard.
- My Properties.
- Add Property.
- Profile & Verification.
- Documents.
- Activity.
- Settings.

### Investor portal navigation

- Portfolio Overview.
- My Investments.
- Transactions.
- Distributions.
- Documents.
- Profile & Settings.

### Admin navigation

- Dashboard.
- Owner Management.
- SPV Management.
- Property Management.
- Property Role Management.
- User Management.
- Review Requests.
- Token Management.
- Distributions.
- Settings.

### Role-specific route behavior

- A public user opening a protected route sees a login/registration gate and is returned to the intended route after successful sign-in.
- A signed-in user sees only the routes assigned to their role.
- An owner or agent must not be able to access admin routes by typing a URL.
- An admin with no permission to approve a request can view only the records permitted by their assigned role and cannot see disabled approval controls as active.
- A user with more than one approved role may switch between allowed workspaces using an explicit role/workspace switcher.
- Expired or revoked access displays a clear access state and sign-out/recovery path.

The actual authorization enforcement is a backend responsibility. The frontend must still reflect it correctly and must not treat hidden navigation as the only security control.

---

## 12. Footer and cross-site trust elements

### Public footer groups

**Explore**
- Properties.
- How It Works.
- Process.
- Trust.

**Participate**
- List Your Property.
- Portfolio / Login.
- FAQs.

**Verify**
- Verify Transaction.
- Transaction verification explanation.

**Company and Legal**
- About.
- Contact.
- Risk Disclosure.
- Terms.
- Privacy.
- Complaints / grievance route, if applicable.

### Persistent trust patterns

- Each public property page should link to its approved property information and legal/risk details.
- Investment confirmation should provide a Transaction ID and a direct verification link once the platform supplies the record.
- The Trust page should explain what the verification status means and what it does not prove.
- Do not add unverified regulatory logos, audited claims, portfolio values, occupancy, yields, years of experience, user counts or testimonials.

---

## 13. Content relationships and reusable UI templates

| Template / entity | Important fields | Used in |
|---|---|---|
| Property listing | Property ID; title; location; category; images; availability/status; approved price/unit fields; publish date; data update date. | Marketplace cards; admin property table; owner listing table. |
| Property detail | Property record; legal/ownership explanation; valuation; documents; terms; risks; investment availability; update date. | Public property detail; admin property review; owner property detail. |
| Owner / agent profile | Account type; identity/business details; contact; verification status; authorised role/association; linked properties. | Owner portal; admin owner detail; property wizard. |
| SPV/company record | Entity name/type; jurisdiction; incorporation; licence references/expiry; authorised representative; owner association; review status. | Admin SPV management; relevant owner/property detail. |
| Review request | Request type; linked record; submitter; date; reviewer; status; notes; decision history. | Admin review queues; owner/agent submission status. |
| Investment record | Property; investor-visible instrument; units/quantity; price; amount; fees; status; Transaction ID; timestamp. | Investment journey; investor portfolio; admin token/investment view; verification lookup. |
| Transaction record | Transaction ID; public transaction type; date/time; status; related property; public quantity/reference; ledger reference if applicable. | Public verification; investor transaction history; admin transaction details. |
| Distribution record | Property/investment reference; period; gross; deduction; net; status; transaction reference. | Investor distributions; admin distributions. |
| Document record | Type; file; related entity/property; upload date; version; visibility; reviewer status. | Owner documents; admin review; public property documents where approved. |
| FAQ / disclosure | Question or document; category; jurisdiction/product; effective date; reviewer; version. | Public FAQ, Trust, investment pages and footer. |

---

## 14. Frontend states and validation

### Property listing form

- Draft / unsaved changes.
- Required-field errors.
- Invalid or unsupported document format.
- Upload in progress / success / error.
- Session expired.
- Save draft success/failure.
- Submit confirmation.
- Submitted / under review.
- Changes requested with reviewer comment.
- Resubmission confirmation.
- Approved / published.
- Rejected with reason and permitted next action.

### Admin review

- Empty queue.
- Loading.
- Filtered results.
- No matching requests.
- Record unavailable.
- Missing documents.
- Review in progress.
- Approve confirmation.
- Request changes confirmation with mandatory explanation.
- Reject confirmation with mandatory explanation.
- Decision submitted / decision failure.
- Permission denied / session expired.

### Investment

- Closed property.
- No available allocation.
- Invalid amount/units.
- Minimum/maximum boundary if actual rules exist.
- Calculation updating.
- Disclosure not yet acknowledged.
- Account/eligibility required.
- Processing.
- Pending.
- Successful.
- Failed.
- Cancelled / expired.
- Duplicate submission prevention.

### Transaction verification

- Empty input.
- Invalid ID format.
- Loading.
- Verified/confirmed.
- Pending.
- Failed/reversed/cancelled.
- Not found.
- Service unavailable.
- Restricted/hidden record.

### Global requirements

- Keyboard operation and visible focus.
- Accessible labels, instructions and error associations.
- No colour-only status distinction.
- Mobile/tablet treatment for tables and long forms.
- Clear unsaved-change warnings.
- No fake backend success or optimistic approval state.

---

## 15. Responsive behavior

### Public marketplace
- Desktop: grid/list options, full filter row/sidebar, prominent property details.
- Tablet: compact filter controls and two-column cards where space allows.
- Mobile: single-column listing cards; filters open in a labelled filter panel; sort remains accessible; property detail content is stacked with a clear investment action.
- Do not let a sticky investment CTA cover important disclosure content.

### Owner/agent portal
- Desktop: multi-step wizard with visible progress and grouped fields.
- Tablet: progress stepper may collapse to current step and completion summary.
- Mobile: one form group per view, persistent Save Draft / Continue actions, no wide table overflow, document upload via touch-friendly control.

### Admin portal
- Desktop: persistent sidebar, tables, filters and review detail panels.
- Tablet: collapsible sidebar and horizontally manageable tables.
- Mobile: navigation drawer, filter panel, stacked record summaries and detail-first review pages; approval actions must remain clear and not be accidentally triggered.

### Investor portal
- Desktop: overview summary and detailed holdings/transactions.
- Mobile: stacked portfolio cards, readable transaction records and accessible downloadable documents.

---

## 16. Dependencies and approval gates

| Client input / dependency | Affects | Required before detailed UI / implementation |
|---|---|---|
| Legal investor instrument | Labels, disclosures, investment selector, portfolio and transaction details. | Before Stage 06 final copy and Stage 07–08 investment UI is signed off. |
| Whether “tokenization” is legally/product-accurate | Token management labels, public claims, transaction verification wording. | Before using token/tokenized/blockchain as definitive language. |
| Owner vs agent authority and verification rules | Account type selection, profile form, listing wizard, admin review. | Before final wizard field specification. |
| Exact property intake checklist | Seven-step listing form, required fields and documents. | Before Stage 07 detailed wireframes / Stage 11 implementation. |
| Property approval statuses and decision roles | Owner status views and admin queues. | Before implementing status-driven screens. |
| Investment unit, amount, price, fees and eligibility rules | Investment selector and confirmation screens. | Before final investment flow copy and interaction spec. |
| Payment / wallet method | Payment step, processing, pending and result UI. | Before Stage 10 architecture and integration implementation. |
| Transaction ID format and source of truth | Public verification form, result states, external ledger links. | Before detailed verify UI and API integration. |
| Public vs private transaction attributes | Verify result layout and privacy rules. | Before implementing public verification results. |
| SPV/entity fields and jurisdiction | SPV registration and admin detail screens. | Before final admin forms. |
| User roles and permission matrix | Navigation, accessible admin actions and account switcher. | Before implementing role-based routes. |
| Distribution calculation and statements | Investor distribution and admin distribution screens. | Before final distribution UI. |
| Brand/legal entity name and operating geography | Public trust, legal and footer content. | Before publication. |

---

## 17. What this frontend architecture does not define

To keep the boundary clear, this document does not specify or build:

- Database tables or storage architecture.
- API endpoints, schemas or request/response contracts.
- Authentication provider, password policy or identity verification vendor.
- KYC/AML screening rules or legal eligibility logic.
- Smart contracts, token standards, chain, wallet provider or blockchain indexer.
- Payment processor, custody, settlement or bank integration.
- Admin approval automation or server-side role enforcement.
- Distribution calculation, tax treatment or financial reconciliation.
- Email/SMS notifications or scheduled jobs.

The frontend will show the correct states and interaction affordances once these contracts are confirmed. No backend assumption is represented as implemented functionality.

---

## 18. Stage 05 acceptance check — revised

| Acceptance criterion | Result |
|---|---|
| Correct primary conversion and user tasks reflected | Updated: marketplace browsing, owner/agent listing, investment and public transaction verification |
| Public property listing route specified | Complete: /properties |
| Property detail and investment journey included | Complete at frontend UX architecture level |
| Owner and agent roles and listing journey included | Complete; seven-step form based on walkthrough, exact fields pending |
| Admin portal and visible modules included | Complete as a frontend screen inventory based on walkthrough |
| SPV, owner, property, role, user, token and distribution screens covered | Complete at information architecture level |
| Transaction ID verification journey included | Complete, including public status states and privacy boundary |
| Investor portfolio/account experience included | Complete at frontend UX architecture level |
| Navigation, footer, relationships and responsive behavior defined | Complete |
| Backend implementation kept out of scope | Confirmed |
| No unsupported legal, financial, property or performance facts invented | Confirmed |
| No visual UI or code produced in Stage 05 | Confirmed |

**Stage result:** Stage 05 has been revised to reflect Renxt as a frontend marketplace and role-based portal experience. It covers public property discovery, owner/agent submissions, Renxt admin review, investor portfolio/investment screens and public Transaction ID verification. The backend is explicitly out of scope for the frontend design work.

**Important remaining dependency:** Stage 01 business discovery is still outstanding. The user has now supplied the central frontend product model, but the exact legal instrument, property intake fields, eligibility, investment terms, public transaction fields and role permissions still need client confirmation. These details must not be invented.

**Not created:** wireframes, high-fidelity UI, code, backend/API design, database schemas, smart contracts or integrations.

**Next prompt:** docs/prompts/06_CONTENT_STRATEGY_AND_COPY.md — continue only when requested. Stage 06 can now write for the marketplace, owner/agent listing, investor, admin and transaction-verification experiences while marking unresolved legal and financial claims for client input.


---

## 9. Approved and implemented homepage section sequence — 19 December 2026

The user approved the full Editorial Marketplace concept. The homepage section order is:

1. Header/navigation — Properties, How It Works, For Owners, For Investors, Trust & Review, Log in, Get started.
2. Hero — “See the property. Understand the investment.” with architectural imagery, Property / Interest / Documents selector, search and category quick links.
3. Property discovery — Residential, Commercial and Hospitality category visuals linking to /properties?type=....
4. Know what you are considering — four topics: The property; The legal interest; The numbers; Documents and exit.
5. How Renxt works — Submit → Review → Publish → Explore, with publication-approval caveat.
6. Transaction records — local Transaction ID lookup preview; no live provider.
7. Choose your route — separate investor and owner/agent pathways.
8. FAQs — four homepage disclosure rows and link to the full FAQ page.
9. Closing CTA — Explore properties and How Renxt works.
10. Footer — Explore, Participate, Verify, Company and Legal.

The page varies composition: photo-led category discovery; asymmetric editorial text/architecture/evidence spread; a process timeline; a single lookup surface; two audience pathways with FAQ; closing CTA. Do not repeat one card-grid pattern across all sections.

Implementation: src/app/(public)/page.tsx and src/components/homepage-content.tsx. Shared hero: src/components/home-hero.tsx. Shared footer: src/components/site-footer.tsx.

Product boundary: search/type selection is a local navigation handoff only. No live property data, auth, upload, investment/payment or authoritative Transaction ID source is connected. Property photography and plan imagery are illustrative.


---

## 19. 21 December 2026 — UAE launch and investor-first architecture clarification

The client has confirmed the intended launch market as the **UAE** and described Renxt's token model as **contractual**, using PRYPCO Mint as a product reference. The client also confirmed that the website should primarily serve investors interested in tokenized property; owners and agents are a secondary audience.

### 19.1 Product-language boundary

For UX and information architecture, use this cautious working description:

> A Renxt token is a digital record of an investor's contractual interest in a specific property-linked investment. The investor's rights and obligations are set out in the applicable investment agreement; the token alone must not be described as a registered share of the property or as direct title ownership.

This is a **product-language assumption for design**, not a legal classification or final contractual definition. The precise issuer/obligor, instrument, payment waterfall, income entitlement, sale proceeds, fees, term, redemption/exit, transferability, custody/recording method, governing law, dispute process and investor eligibility remain [CLIENT INPUT REQUIRED] and require UAE-qualified legal review.

PRYPCO Mint is a journey and UX reference only. Its published direct-property-ownership and Dubai Land Department registration statements are specific to PRYPCO's own structure and must not be carried into Renxt copy, page labels, UI diagrams or investor explanations.

### 19.2 Approved audience priority and navigation

Primary audience: prospective investors evaluating property-linked contractual investment opportunities.

Secondary audience: property owners and agents submitting assets.

Recommended public navigation:
- Explore properties
- How it works
- Understand the investment
- Learn / FAQs
- About Renxt
- Sign in
- Primary CTA: Explore properties
- Secondary pathway: List a property (visually quieter and not a co-equal hero CTA)

### 19.3 Investor-first public information architecture

- Home
- Explore properties — `/properties`
- Property detail — `/properties/[propertySlug]`
  - Asset overview and location
  - Offering summary and availability state, only when backed by approved listing data
  - Contractual interest summary with a plain-language explanation and link to governing documents
  - Financial assumptions, fees, income/distribution mechanics and scenarios only when approved and substantiated
  - Asset documents, due diligence, risk factors and responsible parties
  - Term, exit, redemption and transfer restrictions
  - Investor eligibility and next-step requirements, once confirmed
- How it works — end-to-end investor journey
- Understand the investment — what the token records, the contractual parties, rights, limitations and what it does not represent
- Fees and costs
- Risks and disclosures
- Documents and transparency
- Learn / Insights
- Transaction ID lookup — only show authoritative verification status when connected to the approved source of truth
- About Renxt
- FAQs
- Contact
- List your property — secondary supply-side pathway
- Terms, Privacy and Risk Disclosure

### 19.4 Authenticated investor workspace

- Investor overview
- My investments and investment detail
- Contractual interest / token records and related agreements
- Transactions and payment records
- Income / distribution history and statements
- Documents
- Profile, eligibility/verification status and settings
- Notifications

These are planned frontend information areas. Do not present them as live or authenticated until their services and permissions are implemented and verified.

### 19.5 Secondary owner / agent and internal administration

Owner/agent workspace:
- Overview and submission status
- Submit property (existing seven-step intake concept retained pending approved intake checklist)
- Properties and property details
- Requested changes and resubmission
- Owner/agent profile, authority and documents

Renxt admin/reviewer workspace:
- Dashboard
- Property submissions and review
- Owner/agent records
- SPV/company records only where confirmed by the final structure
- User and role management
- Offering/token records
- Transaction records
- Distribution records
- Settings and audit history

Role permissions, review statuses and the legal purpose of any SPV/entity remain client-confirmation items.

### 19.6 Investor-first homepage sequence to guide the next design stage

1. Investor-led hero: communicate the property-linked investment proposition; primary CTA is Explore properties.
2. Property discovery: browse available property opportunities by category and meaningful filters supported by real inventory.
3. Understand the contractual interest: explain the relationship between the property, contractual parties, token record and investor rights.
4. Evaluate an opportunity: property facts, offering terms, financial assumptions, fees and documents, using only approved listing data.
5. How investing works: eligibility, review, commitment, payment and record issuance only as confirmed and supported.
6. Transparency, documents and risk: make due diligence, disclosures, limitations and exit terms discoverable.
7. Investor workspace preview: explain what investors can review after investing; do not imply connected portfolio functionality.
8. Transaction records: public Transaction ID lookup only when its authoritative source is connected; otherwise label the current preview honestly.
9. FAQs and final investor CTA.
10. Owner/agent listing pathway as a secondary route near the footer.

The existing implemented homepage is a prior approved design baseline. This sequence is the new investor-first structural direction for the next design cycle; do not change the homepage code until its section design is approved through the required three-option, refinement and final-approval process.

### 19.7 Sitemap status and next step

The client said to proceed with the investor-first recommendation. Treat the audience priority, UAE launch market and cautious contractual-interest product language as confirmed working direction. The sitemap above is the approved **UX working architecture**, subject to the legal/product dependencies listed above. No direct-title ownership, guaranteed income, regulatory approval, liquidity, transferability or live service claim is approved by this decision.

**Next authorised design task:** restart the homepage at the hero using three materially different investor-first concepts, with a visual concept for each. Present the recommendation and wait for the user's selection; do not implement until the selected direction is refined and explicitly approved.


---

## 20. Investor-first reference comparison and sitemap validation — 22 December 2026

This section records the focused reference comparison and validates the existing Stage 05 architecture against the UAE launch market, the contractual-token working model and the investor-first priority. It supersedes earlier route-priority suggestions where they conflict, but does not reopen approved brand or homepage visual decisions.

### 20.1 Sitemap validation outcome

**Keep the four distinct product surfaces:** public website/marketplace, investor workspace, owner/agent workspace and Renxt admin/reviewer workspace. The architecture is directionally correct. The changes below reduce duplication and clarify launch priority rather than replacing the whole sitemap.

| Priority | Surface / route | Decision | Release condition |
|---|---|---|---|
| P0 — public investor journey | `/`, `/properties`, `/properties/[propertySlug]` | Keep as the primary path from proposition to discovery to property/offer evaluation. | Only approved, published listings and approved facts/documents may appear. |
| P0 — explain before commitment | `/how-it-works`, `/investment-model`, `/trust` | Keep one lifecycle explainer; provide a clear explanation of the contractual interest; make review evidence, fees, risk and exit information findable. | Contractual parties, rights, fees, income/distribution, term, exit and risk wording require client/legal approval. |
| P0 — public record access | `/verify-transaction`, `/verify-transaction/[transactionId]` | Retain as a public route separate from personal investor transaction history. | Do not claim a record was verified until connected to the approved source of truth and public fields have privacy approval. |
| P0 — launch/legal support | `/faqs`, `/contact`, `/legal/terms`, `/legal/privacy`, `/legal/risk-disclosure` | Keep discoverable; legal pages are required before relevant activity is offered. | Verified contact details and counsel-approved, jurisdiction-appropriate legal documents required. |
| P1 — investor account and workspace | `/login`, `/register`, `/portfolio`, `/portfolio/investments`, `/portfolio/transactions`, `/portfolio/distributions`, `/portfolio/documents`, `/portfolio/settings` | Keep as the investor's private account area. `/portfolio` is the workspace root/login gate, not a separate public marketing page. | Authentication, permissions and each data source must be implemented and verified. |
| P1 — investment commitment UI | `/properties/[propertySlug]/invest` | Retain as a planned frontend journey after public property review. | Gated by approved instrument/terms, eligibility, calculations, disclosures, payment and truthful transaction-result integrations. Do not fake a completed investment. |
| P1 — owner/agent supply route | `/list-your-property`, `/owner/*` | Retain as a secondary public CTA and separate workspace. Preserve the seven-step intake concept from the walkthrough. | Exact intake fields, required documents, authority evidence, status rules and permissions need client approval. |
| P2 — internal operations | `/admin/*` | Keep entirely separate from public navigation. Prioritise review queue and property approval; add SPV/entity, token/contractual-interest and distribution modules only where the final structure and roles require them. | Admin roles, permission matrix, legal entity model, audit requirements and workflow rules need confirmation. |

### 20.2 Public navigation and route cleanup

Recommended public navigation order:
1. Explore properties (primary).
2. How it works.
3. Understand the investment.
4. Trust / documents / risks.
5. Learn / FAQs (FAQ first; defer a content hub until real content exists).
6. Sign in / Portfolio.
7. List your property (secondary visual weight).

Route decisions:
- Consolidate the old separate `/process` and `/how-it-works` concepts into one `/how-it-works` page. Put the owner submission → Renxt review → approved publication → investor evaluation lifecycle there; avoid duplicate process pages.
- Keep `/investment-model` as the dedicated explanation of the contractual interest, issuer/obligor, relevant parties, investor rights, limitations and what the token record does or does not represent. Until approved legal wording is supplied, use only the cautious working explanation in Section 19.1.
- Use `/trust` for the actual review/evidence standard, documents available, what Renxt checks and does not check, public-record boundaries and risk/disclosure access. Do not turn it into an unsupported “trusted/secure/verified” claim page.
- Keep `/fees-and-costs` as a section within `/investment-model` and on each property detail until Renxt has enough approved fee content to justify a separate route.
- Keep `/risk-disclosure` as the formal legal document under `/legal/risk-disclosure`; surface concise risk summaries in `/trust` and property details.
- `/portfolio` is the authenticated investor workspace root. A signed-out visitor receives the account-entry gate; do not create a duplicate public Portfolio marketing page.
- Defer `/learn` or `/insights` until Renxt has an editorial owner and a useful body of approved content. Do not create an empty blog destination.
- Keep About as a secondary company-information route; it must contain verified company details only.

### 20.3 Investor journey and property-detail priority

The critical investor journey is:

`Home → Properties → Property detail → Understand the contractual interest → Inspect documents, fees and risks → Eligibility/account gate → Supported investment step → Investor workspace / public transaction record`

The property detail page is the central decision surface. Before an investor is asked to sign in or commit, show the approved public information in this order:

1. Asset identity, location, category and current status.
2. What is being offered and which contractual parties are involved.
3. What the token/record represents, and what it does not represent.
4. Approved financial terms and assumptions, each with source/date and clear historical vs projected labels.
5. Fees, deductions and total-cost explanation.
6. Income/distribution mechanics, timing and conditions only when contractually confirmed.
7. Term, lock-in, exit, redemption and transfer restrictions.
8. Due-diligence documents, valuation/title evidence and responsible-party information, with source/date and access permissions.
9. Material risks and limitations.
10. Eligibility and the actual next action.

Do not hide essential offering terms or available evidence behind an account wall. Do not show missing data as zeros, estimates or invented placeholder metrics.

### 20.4 Marketplace discovery filters

Start with the smallest filter set supported by approved inventory:
- Location / community.
- Asset category: residential, hospitality or commercial.
- Offering status, only after the status taxonomy and data source are approved.
- Investment amount / unit range, only after real terms are approved.
- Sort by an objective field such as recently published, only when timestamps are reliable.

Do not add bedroom/bathroom filters as universal controls; they are unsuitable for some commercial and hospitality assets. Defer yield/return filters until values are comparable, sourced, dated and legally approved. Map view is optional, not a launch requirement; add only if there is enough geocoded inventory and a demonstrated investor task.

### 20.5 Owner/agent and admin priority

- Owner/agent remains a real workflow, not a generic contact form: listing entry, owner-vs-agent role, account/profile, seven-step property submission, document slots, review status, requested changes and resubmission. It is secondary in public navigation and follows the investor discovery path in the design/implementation sequence.
- Admin/reviewer remains a separate operational portal. Start with the property review queue and property approval lifecycle. Do not make SPV Management a fixed requirement until Renxt confirms an SPV structure. Use “offering / contractual-interest records” as neutral planning language until the final token/legal terminology is approved.
- The final admin module list and permissions must follow the approved role matrix, not the reference walkthrough alone.

### 20.6 What remains unchanged / not approved

- The four-surface product architecture remains.
- The UAE launch market, contractual-token category and investor-first audience priority remain confirmed working decisions.
- The existing approved brand identity and homepage section approval gates remain unchanged.
- This validation does not approve a new homepage visual, a new design system, page copy publication, legal classification, investment terms, integrations or code implementation.
- Live inventory, authentication, KYC, uploads, investment execution/payment, portfolio data, distributions and authoritative Transaction ID lookup remain disconnected unless separately implemented and verified.

### 20.7 Stage result and next authorised step

**Result:** The current sitemap is directionally sound, with route consolidation and explicit P0/P1/P2 priorities added. No wholesale sitemap replacement is needed.

**Next stage:** define the page-by-page content and data requirements from this validated architecture. List the exact fields, documents, sources, states and client/legal inputs needed for each P0 page before detailed design-system work. Stop at that stage; do not begin wireframes or redesign without the user's next instruction.
