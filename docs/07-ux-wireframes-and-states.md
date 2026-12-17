# Renxt — UX Wireframes and Interaction Specification

**Stage:** 07 — UX wireframes and interaction specification  
**Status:** Low-fidelity structure and interaction specification complete; detailed legal/product rules remain conditional  
**Prepared:** 17 December 2026  
**Approved brand direction:** Territory A — Clarity before commitment  
**Approved brand line:** “Know the asset. Understand the interest.”  
**Authoring format:** Editable Markdown wireframes using labelled text layouts, route maps, interaction tables and Mermaid journey diagrams. This is the low-fidelity wireframe deliverable for this stage; it is not a high-fidelity visual design or coded prototype.  
**Primary inputs:** docs/05-sitemap-and-ux-architecture.md (Revision 2), docs/06-content-strategy-and-copy.md, docs/04-brand-guidelines.md, docs/decisions-and-assumptions.md, docs/00-project-context.md and 171226_chat_summary.md  
**Active prompt:** docs/prompts/07_UX_WIREFRAMES.md

---

# 1. Purpose and design boundary

This document translates the approved Renxt sitemap, user journeys and Stage 06 copy into practical low-fidelity page structures and interaction rules.

The product being designed is a **property marketplace with connected role-based frontend portals**. It is not an enquiry-only or brochure-only website.

The frontend scope represented here includes:

- Public company website and property marketplace.
- Property detail and investment journey.
- Public Transaction ID lookup and results.
- Investor account and portfolio.
- Property owner and agent submission/management portal.
- Renxt admin/reviewer portal covering owner, SPV, property, role, user, review, investment/token and distribution screens.

The user explicitly limited the work to frontend design/implementation and said to ignore backend work. This stage therefore specifies only visible structures, controls, interactions, states, responsive behavior and accessibility requirements.

## 1.1 Not included

This stage does not define or implement:
- Backend services, APIs, database schemas or data models.
- Authentication provider or access-control enforcement.
- KYC/AML providers or their rules.
- Payment, custody, settlement, wallets or banking.
- Smart contracts, blockchain networks, token standards or indexing.
- Automated admin review or approval services.
- Distribution calculations, accounting or reconciliation.
- Email/SMS delivery, notifications infrastructure or scheduled jobs.
- High-fidelity UI, final component styling, motion artwork or production code.

Where a service is needed, the wireframe shows the frontend state and information slot only. It must never manufacture a successful result.

## 1.2 Evidence categories used in this document

| Label | Meaning |
|---|---|
| **Confirmed** | Explicitly supplied by the user or present as an approved project decision. |
| **Observed** | Visible in the supplied portal walkthrough; informs task structure, not legal/product fact. |
| **Recommended** | A reversible UX recommendation for clarity or usability. |
| **[CLIENT INPUT REQUIRED]** | A fact, rule, field, status, permission or policy that Renxt must confirm. |

## 1.3 Source-of-truth hierarchy

1. The user's latest explicit clarification and approvals.
2. docs/AGENTS.md.
3. Stage 05 Revision 2 — docs/05-sitemap-and-ux-architecture.md.
4. Stage 06 copy — docs/06-content-strategy-and-copy.md.
5. Stage 04 identity guidelines — docs/04-brand-guidelines.md.
6. The portal recording as a workflow reference only.

The initial Stage 05 enquiry-only architecture has been superseded. Do not reintroduce it.

---

# 2. Confirmed experience model

## 2.1 Primary public journey

~~~text
PUBLIC VISITOR
    |
    +--> Explore properties (/properties)
    |       |
    |       +--> Open approved property (/properties/:propertySlug)
    |               |
    |               +--> Review property details, documents and terms
    |                       |
    |                       +--> Investment journey (/properties/:propertySlug/invest)
    |                               |
    |                               +--> Account / eligibility gate
    |                               +--> Review and confirmation
    |                               +--> Authoritative transaction outcome
    |                               +--> Transaction ID
    |
    +--> Verify transaction (/verify-transaction)
    |       |
    |       +--> Public record result (/verify-transaction/:transactionId)
    |
    +--> List property (/list-your-property)
            |
            +--> Owner or agent
                    |
                    +--> Account and profile
                            |
                            +--> Seven-step property submission
                                    |
                                    +--> Renxt review
                                            |
                                            +--> Approved for publication
                                            +--> Changes requested
                                            +--> Rejected
~~~

**Confirmed rule:** Only listings approved by Renxt admin are published in the public marketplace. Draft, submitted, under-review, changes-requested and rejected submissions must not appear as public property listings.

## 2.2 Role-based workspaces

| Experience | Main user task | Entry |
|---|---|---|
| Public | Browse approved properties, understand the service and check a transaction. | Public header / direct URL |
| Investor | Review personal investment, transaction, distribution and document records. | Portfolio / sign-in |
| Owner | Submit and manage a property owned by the account holder. | List Your Property / owner workspace |
| Agent | Submit and manage property listings on behalf of an owner, subject to approved authority. | List Your Property / agent workspace |
| Admin / reviewer | Review submissions and manage visible platform records within assigned permissions. | Admin workspace |
| SPV/company representative | Provide information for an entity associated with a property structure, if this account type is confirmed. | Conditional account type |

A user may have multiple roles only if Renxt's permissions policy permits it. A role switcher is shown only when the authenticated account has more than one approved workspace.

## 2.3 Common structural rule

The same information may appear in different contexts, but its visibility changes by role:
- Public property information: approved fields from published listings only.
- Owner/agent information: own or assigned submission details and review comments.
- Investor information: personal holdings and records within an authenticated account.
- Admin information: records and documents allowed by the user's assigned permissions.
- Public transaction information: an approved subset of a transaction record only.

A hidden navigation item is not security. The connected service must enforce access; the frontend must accurately reflect its result.

---

# 3. Low-fidelity conventions and layout rules

## 3.1 What the wireframes represent

These wireframes intentionally use labelled boxes and text blocks, not visual styling. They define:
- Page hierarchy and content order.
- Placement of navigation, titles, content, forms, side panels and actions.
- Desktop and mobile structural changes.
- Entry, continuation, cancellation and recovery paths.
- Information that must be visible before a user makes a decision.
- Relevant component states and accessibility behavior.

The high-fidelity palette, typography, logo use, icon style, spacing tokens, borders and other visual treatment remain governed by Stage 04 and will be applied in Stage 08.

## 3.2 Shared public shell — desktop

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ RENXT LOGO      Properties  How It Works  Trust  Verify Transaction         │
│                                           Portfolio  List Your Property  Log in│
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│                         PAGE CONTENT                                        │
│                                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ Explore             Participate             Verify             Company      │
│ Properties          List Your Property      Verify Transaction  About        │
│ How It Works        Portfolio                How checks work     Contact      │
│ Process             FAQs                                      Legal links   │
│ Trust                                                                        │
├──────────────────────────────────────────────────────────────────────────────┤
│ Risk / legal note [approved wording only]       © Renxt [legal entity input] │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Header rules:
- Properties is the primary marketplace destination.
- "List Your Property" is the owner/agent entry CTA.
- "Verify Transaction" must be directly findable from the public header.
- Portfolio routes a signed-out visitor to the sign-in gate and an authorised investor to their portfolio.
- Log in becomes an account/workspace menu after authentication.
- Do not add unapproved navigation sections or hide /properties under a generic Opportunities label.

## 3.3 Shared public shell — mobile

~~~text
┌──────────────────────────────┐
│ RENXT LOGO            [Menu]  │
├──────────────────────────────┤
│                              │
│ PAGE TITLE                   │
│ Supporting introduction     │
│                              │
│ Primary action               │
│ Secondary action             │
│                              │
│ PAGE CONTENT                 │
│ (single-column sequence)     │
│                              │
├──────────────────────────────┤
│ Footer: Explore              │
│        Participate           │
│        Verify                │
│        Company / Legal        │
└──────────────────────────────┘
~~~

Mobile menu opens a labelled navigation panel. It must expose all header destinations, support keyboard/touch dismissal and return focus to the menu trigger when closed.

## 3.4 Shared authenticated portal shell — desktop

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ RENXT LOGO                                            Account / Workspace ▼   │
├───────────────────┬──────────────────────────────────────────────────────────┤
│ WORKSPACE NAV     │ Breadcrumbs                                              │
│                   │ PAGE TITLE                         [Primary page action]  │
│ Dashboard         │ Supporting description                                  │
│ Section links     │                                                          │
│                   │ Main content area                    Optional side panel │
│                   │                                      / contextual help   │
│                   │                                                          │
│                   │                                                          │
└───────────────────┴──────────────────────────────────────────────────────────┘
~~~

Portal shell rules:
- Keep role/workspace context visible.
- Use breadcrumbs for nested property, investment, user and SPV records.
- Keep the main action near the page title or at the end of the task flow.
- Do not show an action as available if the user's assigned role cannot perform it.
- Show account identity only to the signed-in user and authorised reviewers.

## 3.5 Shared authenticated portal shell — mobile

~~~text
┌──────────────────────────────┐
│ RENXT LOGO        [Menu] [Me]│
├──────────────────────────────┤
│ Breadcrumb / Back            │
│ PAGE TITLE                   │
│ Supporting description       │
│ Primary action                │
├──────────────────────────────┤
│                              │
│ Main content                 │
│ (stacked sections/cards)     │
│                              │
├──────────────────────────────┤
│ Contextual action area       │
└──────────────────────────────┘
~~~

Mobile behavior:
- Sidebar becomes a navigation drawer.
- Tables become labelled record cards or compact lists; do not force a wide table beyond the viewport.
- Long forms become one logical group/step per screen.
- High-impact admin decisions are never placed beside a destructive action without separation and confirmation.
- Contextual action bars must not cover content, error text, disclosures or keyboard focus.

---

# 4. Public website wireframes

## 4.1 Home — /

**User task:** Understand the marketplace, choose the relevant journey and find a property or transaction check.  
**Primary CTA:** Explore properties.  
**Secondary actions:** How it works, Verify a transaction, List your property.

### Desktop wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PUBLIC HEADER                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ [Eyebrow: PROPERTY MARKETPLACE]                                               │
│                                                                              │
│ KNOW THE ASSET.                                                              │
│ UNDERSTAND THE INTEREST.                 [Real Renxt property image or       │
│ Supporting copy from Stage 06             approved editorial asset]          │
│ [Explore properties]  [How it works]                                        │
│ Verify a transaction                                                        │
├──────────────────────────────────────────────────────────────────────────────┤
│ START WITH THE PROPERTY.                                                     │
│ Introductory copy                                                           │
│ [Featured approved listings only — only if real inventory exists]           │
│ [Property card] [Property card] [Property card]                              │
│ [Browse all properties]                                                     │
├──────────────────────────────────────────────────────────────────────────────┤
│ FROM SUBMISSION TO PUBLIC LISTING                                            │
│ [01 Property submitted] → [02 Renxt review] → [03 Approved listing]          │
│ [04 Visitor reviews information]                                             │
│ [See the full process]                                                      │
├──────────────────────────────────────────────────────────────────────────────┤
│ HAVE A TRANSACTION ID?                                                       │
│ Explanation                                 [Transaction ID input] [Verify]  │
├──────────────────────────────────────────────────────────────────────────────┤
│ HAVE A PROPERTY TO SUBMIT?                                                   │
│ Owner/agent explanation                    [List your property]              │
├──────────────────────────────────────────────────────────────────────────────┤
│ CLOSING CTA: Review the details before you decide.                           │
│ [Explore properties] [Verify a transaction]                                  │
├──────────────────────────────────────────────────────────────────────────────┤
│ PUBLIC FOOTER                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile wireframe

~~~text
┌──────────────────────────────┐
│ PUBLIC HEADER                │
├──────────────────────────────┤
│ PROPERTY MARKETPLACE         │
│ KNOW THE ASSET.              │
│ UNDERSTAND THE INTEREST.     │
│ Supporting copy              │
│ [Explore properties]         │
│ [How it works]               │
│ Verify a transaction         │
│ [Approved property image]   │
├──────────────────────────────┤
│ START WITH THE PROPERTY.     │
│ [Property card]              │
│ [Property card]              │
│ [Browse all properties]      │
├──────────────────────────────┤
│ FROM SUBMISSION TO LISTING   │
│ 01 Property submitted        │
│ 02 Renxt review              │
│ 03 Approved listing          │
│ 04 Visitor reviews           │
│ [See the full process]       │
├──────────────────────────────┤
│ HAVE A TRANSACTION ID?       │
│ [Transaction ID input]       │
│ [Verify]                     │
├──────────────────────────────┤
│ HAVE A PROPERTY TO SUBMIT?   │
│ [List your property]         │
├──────────────────────────────┤
│ CLOSING CTA                  │
│ [Explore properties]         │
│ [Verify a transaction]       │
├──────────────────────────────┤
│ FOOTER                       │
└──────────────────────────────┘
~~~

### Structure and behavior

1. Hero leads with the approved brand line and a clear marketplace CTA.
2. Hero imagery must be real approved Renxt photography or an explicitly commissioned editorial asset. Do not imply a stock image is a live Renxt property.
3. Featured properties are conditional. If there are no approved listings, omit the featured-property module and use the marketplace empty state; do not create sample cards.
4. The submission-to-publication sequence explains the confirmed workflow without claiming that Renxt guarantees title, value or returns.
5. Transaction lookup is an immediate utility, not a hidden footer-only action.
6. Owner/agent CTA routes to /list-your-property.
7. Closing CTA repeats only actions with working destinations.

### Interaction specification

- Header links navigate to their approved routes.
- Featured listing cards open the corresponding public property detail.
- Transaction ID input has a visible label, accepts pasted text and submits by button or Enter.
- Empty submission shows “Enter a Transaction ID.” Invalid input shows format guidance once the format is confirmed.
- Do not show a successful verification message until a public record result is returned.
- Header menu behavior follows the shared shell rules.

### Content mapping

Use Stage 06 sections: Home hero, Marketplace introduction, How the marketplace works, Transaction record section, For owners and agents, Closing CTA. Do not create unapproved statistics, testimonials, customer logos or return figures.

---

## 4.2 Properties / Marketplace — /properties

**User task:** Browse and compare approved public property listings.  
**Primary CTA:** View property.  
**Important gate:** Only Renxt-admin-approved and published listings appear.

### Desktop wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PUBLIC HEADER                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ EXPLORE PROPERTIES                                                           │
│ Browse listings approved for publication by Renxt.                          │
│                                                                              │
│ [Search by property name or location____________________] [Search]           │
│                                                                              │
│ Filters: [Location ▼] [Property type ▼] [Status ▼] [Investment amount ▼]    │
│ Sort: [Newest first ▼]                               {{resultCount}} results│
├──────────────────────────────────────────────────────────────────────────────┤
│ ┌───────────────────┐ ┌───────────────────┐ ┌───────────────────┐            │
│ │ Approved image   │ │ Approved image   │ │ Approved image   │            │
│ │ Property name    │ │ Property name    │ │ Property name    │            │
│ │ Location         │ │ Location         │ │ Location         │            │
│ │ Category/status  │ │ Category/status  │ │ Category/status  │            │
│ │ Updated date     │ │ Updated date     │ │ Updated date     │            │
│ │ [View property]  │ │ [View property]  │ │ [View property]  │            │
│ └───────────────────┘ └───────────────────┘ └───────────────────┘            │
│                                                                              │
│ [Pagination / Load more — only if supported]                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ No-results / no-inventory / error region replaces the results when relevant.│
├──────────────────────────────────────────────────────────────────────────────┤
│ PUBLIC FOOTER                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile wireframe

~~~text
┌──────────────────────────────┐
│ PUBLIC HEADER                │
├──────────────────────────────┤
│ EXPLORE PROPERTIES           │
│ Supporting intro             │
│ [Search________________]     │
│ [Search]                     │
│ [Filters] [Sort ▼]           │
│ {{resultCount}} properties   │
├──────────────────────────────┤
│ ┌──────────────────────────┐ │
│ │ Approved property image  │ │
│ │ Property name            │ │
│ │ Location                 │ │
│ │ Category / status        │ │
│ │ Updated date             │ │
│ │ [View property]          │ │
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │ Next property card       │ │
│ └──────────────────────────┘ │
│ [Load more / pagination]     │
├──────────────────────────────┤
│ FOOTER                       │
└──────────────────────────────┘
~~~

### Filter drawer — mobile

~~~text
┌──────────────────────────────┐
│ Filters                 [X]  │
├──────────────────────────────┤
│ Location                     │
│ [Choose location ▼]          │
│ Property type                │
│ [Choose type ▼]              │
│ Listing status               │
│ [Choose status ▼]            │
│ Investment amount            │
│ [Only if approved data]      │
├──────────────────────────────┤
│ [Clear filters] [Apply]      │
└──────────────────────────────┘
~~~

### Interaction specification

- Search is submitted by Enter or the Search action. Preserve the query when opening/closing filters.
- Filters use only fields present in the approved public listing data.
- Investment amount filter and price sorting remain hidden until the underlying field and comparable rules are confirmed.
- Filters can be combined; selected filters are announced and removable.
- Clear filters returns the full approved result set.
- Sort is a labelled select control. Do not introduce yield/popularity sorting without approved data and a user need.
- Listing cards have one clear primary link and a logical reading order.
- Only approved image alt text/captions are used.
- No-results: “No properties match your search. Try changing your search or filters.”
- No inventory: “There are no properties available to view right now. Please check again later.” Include List Your Property.
- Loading: skeletons with stable dimensions; do not show fabricated card values.
- Error: “We couldn't load the property listings. Please try again.” Retry action available.

### Responsive behavior

- Desktop: three-column card grid when content width permits; keep filters in one row or a compact filter area.
- Tablet: two-column cards; filters wrap or collapse into one filter control if needed.
- Mobile: one-column cards; filter drawer; sort remains visible; no horizontal overflow.
- Do not use a fixed/sticky filter bar that consumes excessive viewport height.

### Content mapping

Use Stage 06 Marketplace heading, intro, search/filter labels, result count, property-card fields, empty states and error copy. Never populate cards with demo data.

---

## 4.3 Property detail — /properties/:propertySlug

**User task:** Understand the asset and the legal/investment information before continuing.  
**Primary CTA:** Continue to investment review, only when an approved offer is available.  
**Secondary CTA:** Contact Renxt / review documents.

### Desktop wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PUBLIC HEADER                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ Breadcrumb: Properties / {{property.title}}                                  │
│                                                                              │
│ ┌─────────────────────────────────────────┐ ┌────────────────────────────┐  │
│ │                                         │ │ {{property.title}}         │  │
│ │       Property image gallery            │ │ Location / category        │  │
│ │       (approved assets only)            │ │ Public listing status      │  │
│ │                                         │ │ Last updated               │  │
│ └─────────────────────────────────────────┘ │ [Continue to investment]   │  │
│                                             │ [Ask a question]            │  │
├─────────────────────────────────────────────┴──────────────────────────────┤
│ ABOUT THIS PROPERTY                                                         │
│ Description and verified property facts                                      │
├──────────────────────────────────────────────────────────────────────────────┤
│ PROPERTY DETAILS                                                            │
│ Label/value rows with units, source and date where relevant                 │
├──────────────────────────────────────────────────────────────────────────────┤
│ LEGAL AND INVESTMENT STRUCTURE                                               │
│ Investor interest | Title holder | Issuer/entity | Jurisdiction              │
│ Investor rights | Transfer/exit terms | Linked legal documents               │
├──────────────────────────────────────────────────────────────────────────────┤
│ VALUATION AND SUPPORTING INFORMATION                                         │
│ Valuation | Date | Source/valuer | Report | Review scope                     │
├──────────────────────────────────────────────────────────────────────────────┤
│ INVESTMENT DETAILS                                                          │
│ Instrument | Price | Minimum | Availability | Fees | Risks | Terms            │
│ [Continue to investment review]                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ PROPERTY DOCUMENTS                                                          │
│ Document name / source / date / visibility / [View] [Download]              │
├──────────────────────────────────────────────────────────────────────────────┤
│ BEFORE YOU CONTINUE: risk and fee links                                     │
│ QUESTIONS ABOUT THIS PROPERTY? [Contact Renxt]                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ PUBLIC FOOTER                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile wireframe

~~~text
┌──────────────────────────────┐
│ PUBLIC HEADER                │
├──────────────────────────────┤
│ Properties / Back            │
│ [Property image gallery]     │
│ {{property.title}}           │
│ Location / category          │
│ Status / last updated        │
│ [Continue to investment]     │
│ [Contact Renxt]              │
├──────────────────────────────┤
│ ABOUT THIS PROPERTY          │
│ Description                  │
├──────────────────────────────┤
│ PROPERTY DETAILS             │
│ Label                        │
│ Value                        │
│ Source/date where relevant   │
├──────────────────────────────┤
│ LEGAL AND INVESTMENT         │
│ STRUCTURE                    │
│ Interest / title holder      │
│ Entity / jurisdiction        │
│ Rights / terms               │
├──────────────────────────────┤
│ VALUATION AND EVIDENCE       │
├──────────────────────────────┤
│ INVESTMENT DETAILS           │
├──────────────────────────────┤
│ DOCUMENTS                    │
├──────────────────────────────┤
│ RISK AND FEES                │
├──────────────────────────────┤
│ QUESTIONS? [Contact Renxt]   │
│ FOOTER                       │
└──────────────────────────────┘
~~~

### Structure and interaction

- Gallery appears before property facts. On mobile, it is a swipeable gallery only if the control has clear previous/next buttons and accessible names; never rely on swipe alone.
- Title, location, category, public status and update date remain visible before financial detail.
- Facts use a label/value layout with units, source and date as supplied.
- Legal structure is a dedicated section and must not be hidden inside an FAQ or footnote.
- Investment CTA is displayed only when the property is approved, published, open and has an approved offer. If not, replace it with the relevant neutral status.
- A closed/unavailable listing has no active investment CTA.
- Legal interest, title holder, issuer, jurisdiction, investor rights and transfer/exit terms are [CLIENT INPUT REQUIRED]. Do not display invented placeholder data as real content.
- Approval message: “This listing has been approved for publication by Renxt.” It is not a legal/title assurance.
- Documents show document name/type, source, date and allowed action. Restricted files require an access gate; do not expose private documents via a public URL.
- Risk and terms are placed before or adjacent to the investment action.
- Public property page links to Trust and transaction verification where relevant.

### Responsive behavior

- Desktop: gallery and summary may sit side by side; content sections follow a single readable column or a constrained two-column fact layout.
- Tablet: gallery may span full width with a compact summary underneath.
- Mobile: stack all sections; no narrow side-by-side financial tables; place a single clear investment action after essential terms. Do not use a sticky CTA that overlays disclosures or obscures the last content row.

### Content mapping

Use Stage 06 Property Detail sections: identity, overview, property facts, legal interest/title, valuation, investment information, documents, risk/fees and support. Data source/date and claim status are part of the page, not decorative metadata.

---

## 4.4 Investment / allocation — /properties/:propertySlug/invest

**User task:** Review the exact offer and confirm the next step only when eligible and informed.  
**Primary CTA:** Confirm and continue, only when product/legal and transaction requirements are approved.  
**Status:** Conceptual frontend wireframe; cannot be treated as launch-ready.

### Desktop wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PUBLIC / ACCOUNT HEADER                                                      │
├──────────────────────────────────────────────────────────────────────────────┤
│ Breadcrumb: Property / Review investment                                     │
│ REVIEW THIS INVESTMENT                                                       │
│ Check the property, legal interest, amount and terms.                        │
├───────────────────────────────────────────────┬──────────────────────────────┤
│ STEP / FORM AREA                              │ REVIEW SUMMARY               │
│                                               │ Property name                │
│ 01 Property and offer                         │ Legal instrument              │
│    Selected property                          │ Quantity / amount             │
│                                               │ Price                         │
│ 02 Allocation                                 │ Fees and taxes                │
│    [Amount or units input — instrument TBD]    │ Total                         │
│                                               │                               │
│ 03 Eligibility / account                      │ [View offer documents]        │
│    Sign in / eligibility gate                 │ [Risk disclosure]             │
│                                               │                               │
│ 04 Disclosures                                │                               │
│    [Required acknowledgements]                │                               │
│                                               │                               │
│ 05 Final review                               │                               │
│    Confirm selected details                   │                               │
│                                               │                               │
│ [Back]                            [Continue / Confirm]                        │
├───────────────────────────────────────────────┴──────────────────────────────┤
│ Processing / pending / success / failure result replaces form after response│
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile wireframe

~~~text
┌──────────────────────────────┐
│ ACCOUNT HEADER               │
├──────────────────────────────┤
│ REVIEW THIS INVESTMENT       │
│ Step 01 of 05                │
│ [Progress indicator]         │
├──────────────────────────────┤
│ CURRENT STEP                 │
│ Property / allocation /      │
│ eligibility / disclosure /   │
│ final review                 │
│                              │
│ [Form controls]              │
│                              │
│ REVIEW SUMMARY               │
│ [Expandable summary]         │
│                              │
│ [Back]                       │
│ [Continue / Confirm]         │
└──────────────────────────────┘
~~~

### Interaction requirements

1. Property selection is read-only and shows the listing status.
2. Allocation control is either amount or quantity/units. The choice depends on the legally approved instrument. Do not show both by default.
3. Minimum, maximum, increment, available allocation and price validations are shown only when actual rules are supplied.
4. Calculation summary must be sourced from approved calculation rules and display unit, currency, fees, taxes and total.
5. Eligibility/account gate explains why sign-in is required; do not imply every registrant is eligible.
6. Disclosure links open the correct versioned document. Acknowledgement is never preselected.
7. Final review presents property, legal interest, quantity/amount, total, fees and key terms before confirmation.
8. Confirm action requires deliberate user activation. Disable while processing to prevent duplicate submission, but preserve a clear status.
9. Pending, success, failed, cancelled, expired and uncertain outcomes must come from the authoritative transaction response. The frontend must not manufacture a successful payment or investment.
10. If the response is uncertain, tell the user to check the Transaction ID or contact support before retrying.

### Mobile and content rules

- One step per screen; review summary collapses behind an explicit disclosure control.
- Keep total cost and legal instrument visible before final confirmation.
- No dense side-by-side amount breakdown on mobile.
- Avoid a sticky footer if it would overlap a keyboard, error message or legal disclosure.
- Do not display performance projections unless the product and disclosure methodology are approved.

### Blocking inputs

[CLIENT INPUT REQUIRED: instrument, amount/unit model, pricing, allocation rules, minimum/maximum, fees, taxes, eligibility, offer documents, payment/transaction method, status mapping and approved confirmation wording.]

---

## 4.5 How It Works — /how-it-works

**User task:** Understand the end-to-end high-level marketplace flow.  
**Primary CTAs:** Explore properties / List your property.

### Desktop wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PUBLIC HEADER                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ A CLEAR PATH FROM PROPERTY SUBMISSION TO PUBLIC LISTING                      │
│ Short introduction                                                           │
│ [Explore properties] [List your property]                                    │
├──────────────────────────────────────────────────────────────────────────────┤
│ OWNER / AGENT: SUBMIT THE PROPERTY INFORMATION                               │
│ Description + link to listing requirements                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ RENXT REVIEWS THE SUBMISSION                                                 │
│ Review outcomes: approved / changes requested / rejected                     │
│ Boundary note about publication approval                                     │
├──────────────────────────────────────────────────────────────────────────────┤
│ APPROVED LISTINGS APPEAR IN THE MARKETPLACE                                  │
│ Explanation + [Browse properties]                                            │
├──────────────────────────────────────────────────────────────────────────────┤
│ REVIEW THE INVESTMENT INFORMATION                                            │
│ Legal interest, amount, fees, risks and terms; all product-specific fields   │
│ depend on approved documents.                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ CHECK A TRANSACTION BY ITS ID                                                │
│ [Verify a transaction]                                                       │
├──────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile

Single-column sequence using numbered/labelled sections. Keep submission, review, publication, investment review and transaction record in this order. CTAs appear after the section that explains the action.

### Interaction

- Primarily editorial; links navigate to /properties, /list-your-property and /verify-transaction.
- Do not present the five/six phases as completed real-world steps for every property; they describe the interface/process model.
- If a status diagram is used, text labels must accompany every state.

---

## 4.6 Process — /process

**User task:** Understand each visible operational stage in more detail.  
**Primary CTAs:** Explore properties / List your property.

### Desktop wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PUBLIC HEADER                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ SEE EACH STEP BEFORE YOU BEGIN                                               │
│ Introductory explanation                                                     │
├──────────────────────────────────────────────────────────────────────────────┤
│ 01 PROPERTY SUBMISSION                                                       │
│ Owner/agent submits details and supporting information                      │
│ [List your property]                                                         │
├──────────────────────────────────────────────────────────────────────────────┤
│ 02 RENXT REVIEW                                                              │
│ Review explanation + possible status outcomes                               │
├──────────────────────────────────────────────────────────────────────────────┤
│ 03 PUBLICATION                                                               │
│ Only approved submissions are published                                    │
│ [Explore properties]                                                        │
├──────────────────────────────────────────────────────────────────────────────┤
│ 04 PROPERTY AND INVESTMENT REVIEW                                            │
│ Review evidence, legal interest, fees, risks and terms                       │
├──────────────────────────────────────────────────────────────────────────────┤
│ 05 TRANSACTION RECORD                                                        │
│ Public Transaction ID lookup                                                │
│ [Verify a transaction]                                                       │
├──────────────────────────────────────────────────────────────────────────────┤
│ 06 ONGOING ACCOUNT RECORDS                                                   │
│ Investor account records only where the platform supplies them              │
├──────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile

Stack each process phase as a full-width section. No horizontal scrolling timeline. Do not connect steps with arrows that imply title transfer, rent collection or distributions unless those operating steps are verified.

### Content conflict note

Stage 05 includes ongoing investor and distribution views, but actual distribution cadence and process are unknown. The section must use conditional language and remain unpublished or reduced to a neutral portal description until confirmed.

---

## 4.7 Trust — /trust

**User task:** Understand which facts and records can be checked and what the checks mean.  
**Primary CTA:** Verify a transaction.

### Desktop wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PUBLIC HEADER                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ KNOW WHAT A RECORD TELLS YOU                                                 │
│ Review property information and transaction status.                         │
│ [Verify a transaction]                                                       │
├──────────────────────────────────────────────────────────────────────────────┤
│ WHAT RENXT APPROVAL MEANS                                                    │
│ Publication approval definition + explicit limits                           │
├──────────────────────────────────────────────────────────────────────────────┤
│ CHECK THE SOURCE AND DATE                                                    │
│ Example content pattern: source / date / document type / figure status       │
│ [Property documents / linked records only if publicly available]             │
├──────────────────────────────────────────────────────────────────────────────┤
│ CHECK A TRANSACTION ID                                                       │
│ Explanation + [Verify a transaction]                                         │
├──────────────────────────────────────────────────────────────────────────────┤
│ PUBLIC RECORDS AND PRIVACY                                                   │
│ Public fields vs private identity/KYC/contact/bank information               │
├──────────────────────────────────────────────────────────────────────────────┤
│ WHO IS RESPONSIBLE?                                                         │
│ Named entity and documented duties [CLIENT INPUT REQUIRED]                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile

Stack the five trust topics in the same order. Keep limitations beside the related claim, not hidden in a distant legal footer.

### Interaction and proof requirements

- Links to documents show title, source, date and version where provided.
- Transaction lookup link routes to /verify-transaction.
- The responsibilities section must not render until responsible entities and contractual duties are confirmed.
- Do not use regulator, auditor, partner or security certification logos until permission and exact status are verified.
- No generic trust badges, fake seals or invented assurance statements.

---

## 4.8 Verify a Transaction — /verify-transaction

**User task:** Enter a Transaction ID and look up its public record without signing in.  
**Primary CTA:** Verify transaction.

### Desktop wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PUBLIC HEADER                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ VERIFY A TRANSACTION                                                         │
│ Enter the Transaction ID to look up its public record and current status.   │
│                                                                              │
│ Transaction ID                                                               │
│ [Enter Transaction ID________________________________________] [Verify]      │
│ Use the ID shown on your transaction confirmation.                           │
│                                                                              │
│ Privacy note: public result excludes private investor identity and account  │
│ information.                                                                 │
│                                                                              │
│ [How to read a result / Trust page link]                                     │
├──────────────────────────────────────────────────────────────────────────────┤
│ PUBLIC FOOTER                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile wireframe

~~~text
┌──────────────────────────────┐
│ PUBLIC HEADER                │
├──────────────────────────────┤
│ VERIFY A TRANSACTION         │
│ Explanation                  │
│                              │
│ Transaction ID               │
│ [Enter Transaction ID]       │
│ [Verify transaction]         │
│ Helper text                  │
│ Privacy note                 │
│ [How results work]           │
├──────────────────────────────┤
│ FOOTER                       │
└──────────────────────────────┘
~~~

### Interaction specification

- Input has a persistent visible label; placeholder is not the only label.
- Trim accidental leading/trailing spaces without altering meaningful characters in the ID.
- Allow paste and standard text editing.
- Submit with button or Enter.
- Keep an in-progress state while lookup runs; disable duplicate submission but do not erase the entered ID.
- Invalid format, not found, restricted and service-unavailable are distinct states.
- A not-found result must not suggest fraud or expose whether a hidden/restricted record exists.
- Public lookup should not require account registration.
- Exact format, validation rule and lookup source are [CLIENT INPUT REQUIRED].

---

## 4.9 Transaction result — /verify-transaction/:transactionId

**User task:** Understand the status and public details of one transaction record.  
**Primary action:** Copy Transaction ID.  
**Secondary action:** View related property, if public.

### Desktop wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PUBLIC HEADER                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ Verify Transaction / Result                                                  │
│ TRANSACTION RECORD                                                           │
│ Status: {{transaction.public_status}}                                       │
│                                                                              │
│ Transaction ID                               [Copy Transaction ID]          │
│ {{transaction.id}}                                                          │
├──────────────────────────────────────────────────────────────────────────────┤
│ PUBLIC RECORD DETAILS                                                        │
│ Related property | Transaction type | Date/time                             │
│ Approved quantity/amount fields only                                         │
│ Last updated                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ STATUS EXPLANATION                                                           │
│ Plain-language explanation of this returned status                          │
├──────────────────────────────────────────────────────────────────────────────┤
│ RELATED PROPERTY [only if public]                                            │
│ [View property]                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ PRIVACY NOTE                                                                 │
│ Public fields only; no investor identity or private account information      │
│ [Verify another transaction]                                                 │
├──────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile wireframe

~~~text
┌──────────────────────────────┐
│ PUBLIC HEADER                │
├──────────────────────────────┤
│ TRANSACTION RECORD           │
│ Status: [status text]        │
│ Transaction ID               │
│ {{transaction.id}}           │
│ [Copy ID]                    │
├──────────────────────────────┤
│ PUBLIC RECORD DETAILS        │
│ Property                     │
│ Type                         │
│ Date / time                  │
│ Approved amount/quantity     │
│ Last updated                 │
├──────────────────────────────┤
│ WHAT THIS STATUS MEANS       │
│ Explanation                  │
├──────────────────────────────┤
│ RELATED PROPERTY             │
│ [View property]              │
├──────────────────────────────┤
│ PRIVACY NOTE                 │
│ [Verify another transaction] │
├──────────────────────────────┤
│ FOOTER                       │
└──────────────────────────────┘
~~~

### Status behavior

- Confirmed/verified: show public record and its approved state.
- Pending: explain that the record exists but is not final.
- Failed, reversed or cancelled: show the actual returned state and neutral explanation.
- Not found: show a generic no-public-record message.
- Restricted: do not reveal private record existence or contents.
- Service unavailable: provide retry.
- If a blockchain is confirmed later, show Renxt transaction ID and chain transaction hash as separate values. Do not label the record blockchain verified without actual validation.
- Do not include an investor name, email, phone, KYC reference, bank information, private wallet details or personal account balance.

### Interaction

- Copy action copies only the Transaction ID and announces “Transaction ID copied” in a status region.
- Related property link appears only if the property is public.
- “Verify another transaction” returns to /verify-transaction.
- Browser refresh and direct navigation must preserve the route ID; the route must not expose private details through client-side cached content.

---

## 4.10 Portfolio entry — /portfolio

**User task:** Reach personal portfolio if authorised, or sign in/create an account if signed out.  
**Primary CTA when signed out:** Log in.

### Signed-out desktop

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PUBLIC HEADER                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ YOUR PORTFOLIO                                                               │
│ Sign in to view your investment records, transaction history,                │
│ distribution information and documents.                                      │
│ [Log in] [Create account]                                                    │
│ Privacy note: personal investment information is available only in account. │
├──────────────────────────────────────────────────────────────────────────────┤
│ PUBLIC FOOTER                                                                │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Signed-in state

Route resolves into the investor workspace shell and portfolio overview described in section 6. The public portfolio route must not flash private content while authentication/permissions are being checked.

---

## 4.11 List Your Property — /list-your-property

**User task:** Understand the listing submission process and choose Owner or Agent.  
**Primary CTA:** Start a property submission.

### Desktop wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PUBLIC HEADER                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ SUBMIT A PROPERTY FOR REVIEW                                                 │
│ Owners and agents can submit a listing to Renxt.                             │
│ [Start a property submission] [See the submission steps]                     │
├──────────────────────────────────────────────────────────────────────────────┤
│ CHOOSE YOUR ROLE                                                             │
│ ┌────────────────────────────────┐  ┌────────────────────────────────────┐  │
│ │ I AM THE PROPERTY OWNER         │  │ I AM AN AGENT                      │  │
│ │ Short owner description         │  │ Short representation description  │  │
│ │ [Continue as owner]             │  │ [Continue as agent]                 │  │
│ └────────────────────────────────┘  └────────────────────────────────────┘  │
├──────────────────────────────────────────────────────────────────────────────┤
│ WHAT TO PREPARE                                                              │
│ Seven step names in order                                                   │
│ Required checklist / document rules [CLIENT INPUT REQUIRED]                  │
├──────────────────────────────────────────────────────────────────────────────┤
│ AFTER SUBMISSION                                                             │
│ Renxt review; approved / changes requested / rejected                         │
│ [Log in]                                                                      │
├──────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile wireframe

~~~text
┌──────────────────────────────┐
│ PUBLIC HEADER                │
├──────────────────────────────┤
│ SUBMIT A PROPERTY FOR REVIEW │
│ Intro                        │
│ [Start submission]           │
├──────────────────────────────┤
│ I AM THE PROPERTY OWNER      │
│ Description                  │
│ [Continue as owner]          │
├──────────────────────────────┤
│ I AM AN AGENT                │
│ Description                  │
│ [Continue as agent]          │
├──────────────────────────────┤
│ WHAT TO PREPARE              │
│ Step 1–7 list                │
├──────────────────────────────┤
│ AFTER SUBMISSION             │
│ [Log in]                     │
├──────────────────────────────┤
│ FOOTER                       │
└──────────────────────────────┘
~~~

### Interaction

- Role selection is explicit; the selected role is passed to account entry as a UI context only, not treated as verified authority.
- Owner choice opens account entry then owner profile/listing.
- Agent choice opens account entry then agent profile/listing and clearly identifies the owner separately.
- If user is signed in with a compatible role, continue to the appropriate workspace.
- If already signed in with a different role, explain the access requirement and offer the role/workspace switch only where permitted.
- Authority/mandate requirements are [CLIENT INPUT REQUIRED].
- Explain that submission is not approval or publication.

---

## 4.12 About — /about

**User task:** Understand who Renxt is and which entities/people are responsible.  
**Primary CTA:** Contact Renxt / Explore properties.

### Desktop structure

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PUBLIC HEADER                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ ABOUT RENXT                                                                  │
│ Working company/platform description                                        │
├──────────────────────────────────────────────────────────────────────────────┤
│ A MARKETPLACE WITH A VISIBLE REVIEW PROCESS                                  │
│ Owner/agent submission → Renxt review → approved public listing              │
├──────────────────────────────────────────────────────────────────────────────┤
│ THE PEOPLE BEHIND THE PROCESS                                                │
│ Approved names, roles and biographies only [CLIENT INPUT REQUIRED]           │
├──────────────────────────────────────────────────────────────────────────────┤
│ RESPONSIBLE ENTITIES / COMPANY DETAILS                                      │
│ Legal entity and verified responsibilities [CLIENT INPUT REQUIRED]            │
├──────────────────────────────────────────────────────────────────────────────┤
│ SPEAK WITH RENXT [Contact Renxt]                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile

Single column, no founder/team cards until real names, roles, biographies and photos are approved. Remove unpublished sections rather than showing empty profile placeholders.

### Interaction

- Editorial links route to /properties, /how-it-works or /contact.
- Do not make About a source for unverified company history, years in business, staff counts, partners, licences or assets under management.

---

## 4.13 FAQs — /faqs

**User task:** Find an answer to a specific marketplace, owner/agent, investment or transaction question.  
**Primary action:** Open a relevant route or contact Renxt.

### Desktop wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PUBLIC HEADER                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ FREQUENTLY ASKED QUESTIONS                                                   │
│ [Search FAQs________________________] (only if FAQ set is large enough)      │
├──────────────────────────────────────────────────────────────────────────────┤
│ MARKETPLACE                                                                  │
│ [Question] [Expand answer]                                                   │
│ [Question] [Expand answer]                                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ PROPERTY OWNERS AND AGENTS                                                   │
│ [Question] [Expand answer]                                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ INVESTMENT                                                                   │
│ [Question] [Expand answer — legal/financial responses gated by approval]      │
├──────────────────────────────────────────────────────────────────────────────┤
│ TRANSACTIONS AND PRIVACY                                                     │
│ [Question] [Expand answer]                                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ COMPANY AND SUPPORT                                                          │
│ [Question] [Expand answer]                                                   │
│ [Contact Renxt]                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile

- Single-column category sections.
- Accordion heading is a full-width button with a visible expanded/collapsed state.
- Expanded answer appears directly after its question.
- Avoid nested accordions.
- FAQ search, if implemented, filters visible questions and announces result count.

### Interaction and content gate

- Accordion buttons support Enter/Space, indicate expanded state and reference the answer region.
- Opening one answer does not unexpectedly close another unless an approved single-open pattern is chosen.
- Questions on legal ownership, title holder, minimum investment, yield, fees, exits, eligibility, distribution frequency and blockchain remain [CLIENT INPUT REQUIRED]. Do not display placeholder text to public users; omit the answer or label the page content as not yet published until approved.
- Link relevant answers to /properties, /list-your-property, /verify-transaction, /trust and /contact.

---

## 4.14 Contact — /contact

**User task:** Contact Renxt about a property, submission, transaction or account issue.  
**Primary CTA:** Send message.

### Desktop wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PUBLIC HEADER                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ CONTACT RENXT                                                                │
│ Intro and guidance to include a relevant reference                           │
├─────────────────────────────────────┬────────────────────────────────────────┤
│ CONTACT FORM                        │ VERIFIED CONTACT DETAILS               │
│ Your name                           │ Email [CLIENT INPUT REQUIRED]           │
│ Email address                       │ Phone [CLIENT INPUT REQUIRED]           │
│ What is your question about?         │ Address [CLIENT INPUT REQUIRED]         │
│ Reference ID (optional)              │ Support hours [CLIENT INPUT REQUIRED]   │
│ Message                             │                                        │
│ Privacy / consent text               │                                        │
│ [Send message]                      │                                        │
├─────────────────────────────────────┴────────────────────────────────────────┤
│ Success / error feedback region                                             │
├──────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile

- Form is first and full width.
- Contact details follow the form.
- Labels remain visible; do not rely on placeholders.
- Topic options are a native select/radio group with clear labels.
- On validation, move focus to an error summary or first invalid field, and associate each inline error with its control.
- Success replaces the submit area with a clear confirmation; keep the user's entered content only according to the privacy/retention policy.

### Fields and states

Fields: name, email, topic, optional reference ID, message and consent wording [CLIENT INPUT REQUIRED].
- Required name: “Enter your name.”
- Invalid email: “Enter a valid email address.”
- Missing topic: “Choose a topic.”
- Missing message: “Enter a message.”
- Loading: “Sending your message…”
- Success: “Your message has been submitted.”
- Failure: “We couldn't send your message. Please try again or use the contact details shown on this page.”

Do not claim that a form is live unless the frontend is connected to an approved service.

---

## 4.15 Legal pages — working routes /risk-disclosure, /terms, /privacy

**User task:** Read the applicable legal document.  
**Status:** Structure only; content blocked pending counsel-approved documents.

### Shared desktop/mobile structure

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PUBLIC HEADER                                                                │
├──────────────────────────────────────────────────────────────────────────────┤
│ DOCUMENT TITLE                                                               │
│ Legal entity | jurisdiction | document version | effective date              │
├──────────────────────────────────────────────────────────────────────────────┤
│ CONTENT WIDTH                                                               │
│ Table of contents (optional for long documents)                              │
│ Numbered sections and readable paragraphs                                    │
│ Linked definitions / downloadable version, if approved                       │
├──────────────────────────────────────────────────────────────────────────────┤
│ Contact / complaints route where applicable                                  │
├──────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Use a narrow readable content column.
- On mobile, a table of contents may collapse behind a labelled disclosure.
- Show document version, jurisdiction and effective date.
- Never publish generic AI-written legal boilerplate as the final legal document.
- These working route slugs originate in Stage 06; confirm the final legal route structure before implementation.
- Do not index draft pages with missing legal content.

---

# 5. Shared account entry wireframes

Private account pages are noindex. The account shell uses the Renxt public header with a focused form column and no unnecessary public marketing sections.

## 5.1 Login — /login

### Desktop

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ RENXT LOGO                                                     Back to site  │
├──────────────────────────────────────────────────────────────────────────────┤
│                               LOG IN TO RENXT                                │
│                               Enter account details                          │
│                                                                              │
│                               Email address                                  │
│                               [________________________________]             │
│                               Password                                       │
│                               [________________________________] [Show]      │
│                               [Forgot password?]                             │
│                               [Log in]                                       │
│                               New to Renxt? [Create an account]              │
│                               [Status / error region]                        │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile

Single-column form with full-width controls. Password visibility control has an accessible name and does not change the field's value.

### Behavior

- Validate required fields on submit; do not block password manager/autofill.
- Submit with Enter.
- Show generic authentication errors; do not reveal whether an email exists.
- Loading disables duplicate submit.
- After successful sign-in, return the user to the requested protected route only if their role is permitted.
- Wrong-workspace state explains that the account lacks the required access.

## 5.2 Register — /register

### Wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ RENXT LOGO                                                     Back to site  │
├──────────────────────────────────────────────────────────────────────────────┤
│ CREATE YOUR RENXT ACCOUNT                                                    │
│ Full name                                                                   │
│ [________________________________]                                          │
│ Email address                                                               │
│ [________________________________]                                          │
│ Mobile number [only if required]                                             │
│ [________________________________]                                          │
│ Password                                                                    │
│ [________________________________]                                          │
│ Confirm password                                                            │
│ [________________________________]                                          │
│ [ ] Read Privacy Notice and agree to Terms (only after approved documents)  │
│ [Create account]                                                            │
│ Already have an account? [Log in]                                           │
│ Status / validation region                                                  │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Keep optional mobile number clearly marked if not required.
- Password helper must reflect the actual password policy [CLIENT INPUT REQUIRED].
- Consent must not be preselected.
- Do not imply registration makes the user eligible to invest or authorised to submit a property.

## 5.3 Forgot password — /forgot-password

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ RENXT LOGO                                                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ RESET YOUR PASSWORD                                                         │
│ Enter the email address linked to your account.                             │
│ Email address                                                               │
│ [________________________________]                                          │
│ [Continue]                                                                  │
│ [Back to log in]                                                            │
│ Confirmation/error region                                                  │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Use a neutral confirmation that does not reveal whether an account exists.

## 5.4 Verify account — /verify-account

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ RENXT LOGO                                                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ VERIFY YOUR ACCOUNT                                                         │
│ Verification code                                                           │
│ [________]                                                                   │
│ [Verify] [Resend code]                                                      │
│ Expiry / resend guidance [CLIENT INPUT REQUIRED]                             │
│ Status / error region                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Code length, channel, expiry and resend limits depend on the actual authentication service. Do not invent them.

## 5.5 Account type — /account-type

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ RENXT LOGO                                                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ HOW WILL YOU USE RENXT?                                                      │
│                                                                              │
│ ( ) Investor                View investment records and account information │
│ ( ) Property owner          Submit and manage a property you own              │
│ ( ) Agent                   Submit listings on behalf of an owner             │
│ ( ) SPV/company representative [conditional; CLIENT INPUT REQUIRED]          │
│                                                                              │
│ [Continue]                                                                   │
│ Note: role selection is not proof of eligibility or legal authority.         │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Interaction

- Use a semantic radio group with a group label and clear descriptions.
- Selection updates the selected state but does not prove role eligibility.
- Continue validates that one role has been selected.
- After the backend returns assigned roles, the frontend renders only authorised workspaces.
- SPV/company representative option is hidden unless confirmed by Renxt.

---

# 6. Investor portal wireframes

Investor routes are private and noindex. All investor-specific records require authenticated access and role permission. The exact legal instrument and financial fields remain [CLIENT INPUT REQUIRED].

## 6.1 Investor workspace shell

### Desktop

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ RENXT LOGO                                           INVESTOR / ACCOUNT ▼    │
├──────────────────────┬───────────────────────────────────────────────────────┤
│ INVESTOR NAV         │ Breadcrumbs                                           │
│                      │ PAGE TITLE                      [Contextual action]    │
│ Portfolio overview   │                                                       │
│ My investments       │ Main content                                          │
│ Transactions         │                                                       │
│ Distributions        │                                                       │
│ Documents            │                                                       │
│ Profile & settings   │                                                       │
│                      │                                                       │
└──────────────────────┴───────────────────────────────────────────────────────┘
~~~

### Mobile

- Investor navigation becomes drawer.
- Overview summary cards stack.
- Transactions and investments become compact record cards with labels.
- Document links become full-width rows with file type and date.
- Amounts use tabular numerals and explicit currency/unit labels.

## 6.2 Portfolio overview — /portfolio

### Desktop

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PORTFOLIO OVERVIEW                                                           │
│ Review your current investment records and latest account information.      │
├──────────────────────────────────────────────────────────────────────────────┤
│ [Investments] [Transactions] [Distributions] [Documents]                    │
├───────────────────────────────────────┬──────────────────────────────────────┤
│ RECENT ACTIVITY                       │ ACCOUNT / DOCUMENTS                  │
│ Date | Event | Property | Status      │ Recent document links                 │
│ [View all transactions]               │ [View documents]                      │
├───────────────────────────────────────┴──────────────────────────────────────┤
│ If no investments: "No investment records yet" [Explore properties]          │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile

- Four summary values stack as small, labelled rows or a two-column summary only if legible.
- Recent activity is a vertical list.
- Empty state includes “Explore properties”.
- No performance chart, ROI total or invented account statistic.

## 6.3 My Investments — /portfolio/investments

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MY INVESTMENTS                                      [Approved filters ▼]     │
│ Property | Investment reference | Date | Amount | Status | View              │
│------------------------------------------------------------------------------│
│ {{property}} | {{reference}} | {{date}} | {{amount}} | {{status}} [View]      │
│------------------------------------------------------------------------------│
│ Empty: No investment records are available for your account yet.             │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Mobile turns each record into a labelled card:
- Property.
- Investment reference.
- Date.
- Amount (only if approved).
- Status.
- View investment.

Filters use actual status values only. Do not create local status values to make the UI look populated.

## 6.4 Investment detail — /portfolio/investments/:investmentId

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ My investments / {{investment.reference}}                                    │
│ INVESTMENT DETAILS                                                           │
├──────────────────────────────────────────┬───────────────────────────────────┤
│ PROPERTY / INVESTMENT                    │ TRANSACTION SUMMARY                │
│ Property title and public link           │ Amount / fees / date / status      │
│ Legal instrument [confirmed term only]   │ Transaction ID                     │
│ Quantity / units                         │ [View public transaction record]  │
├──────────────────────────────────────────┴───────────────────────────────────┤
│ DOCUMENTS                                                                    │
│ [Document row] [View / Download]                                             │
├──────────────────────────────────────────────────────────────────────────────┤
│ ACTIVITY / RECORD HISTORY                                                    │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Show only account-linked information.
- Legal instrument, units, amount and fee definitions follow approved records.
- Access-denied state must not reveal another investor's record.
- Public transaction link is shown only if a public Transaction ID is provided.

## 6.5 Transactions — /portfolio/transactions

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ TRANSACTIONS                         [Date filter] [Status filter]            │
│ Transaction ID | Property | Type | Date | Amount | Status | View             │
│------------------------------------------------------------------------------│
│ {{id}} | {{property}} | {{type}} | {{date}} | {{amount}} | {{status}} [View]  │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Mobile: each transaction becomes a stacked card. Include a View record link and, where available, a separate public verification link. Amount is omitted unless approved.

## 6.6 Distributions — /portfolio/distributions

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ DISTRIBUTIONS                       [Period] [Status]                         │
│ Property | Period | Gross | Deductions | Net | Record date | Status           │
│------------------------------------------------------------------------------│
│ {{property}} | {{period}} | {{gross}} | {{deductions}} | {{net}} | ...        │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Mobile uses a record card with gross, deductions and net in a clearly labelled stack.
- Do not show expected distribution dates, accrued amounts or projected yield without approved policies and source records.
- A record status is not a payment guarantee.

## 6.7 Documents — /portfolio/documents

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MY DOCUMENTS                             [Document type ▼]                   │
│ Document | Related property | Date | Version | Action                         │
│------------------------------------------------------------------------------│
│ {{document}} | {{property}} | {{date}} | {{version}} | [View] [Download]       │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Mobile: one document row per card, with title/type, related property, date and accessible View/Download actions. Access must be enforced by the source service; obscuring a URL is not permission enforcement.

## 6.8 Profile and settings — /portfolio/settings

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PROFILE AND SETTINGS                                                         │
├─────────────────────────────────────┬────────────────────────────────────────┤
│ Section navigation                  │ PERSONAL DETAILS                       │
│ Personal details                    │ Full name                              │
│ Contact details                     │ Email                                  │
│ Account security                    │ Mobile                                 │
│ Notifications                       │ [Save changes]                         │
│ Sign out                            │ [Success / validation / error]         │
└─────────────────────────────────────┴────────────────────────────────────────┘
~~~

Mobile: section navigation becomes a select or stacked in-page links. Only settings supported by the authentication/account service should appear. Contact changes may require verification [CLIENT INPUT REQUIRED].

---

# 7. Owner and agent portal wireframes

Owner and agent experiences share the same workspace patterns but must keep these identities distinct:
- The **property owner** is the person/entity that owns the property.
- The **submitter** is the account user creating the listing.
- The submitter may be an agent acting for an owner.
- The agent's authority and verification requirements are [CLIENT INPUT REQUIRED].

## 7.1 Owner/agent workspace shell

### Desktop

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ RENXT LOGO                                      OWNER / AGENT ACCOUNT ▼      │
├──────────────────────┬───────────────────────────────────────────────────────┤
│ OWNER / AGENT NAV    │ Breadcrumbs                                           │
│                      │ PAGE TITLE                        [Add property]      │
│ Dashboard            │                                                       │
│ My Properties        │ Main page content                                     │
│ Add Property         │                                                       │
│ Profile & Verification│                                                      │
│ Documents            │                                                       │
│ Activity             │                                                       │
│ Settings             │                                                       │
└──────────────────────┴───────────────────────────────────────────────────────┘
~~~

Mobile: navigation drawer, top-level page title and one clearly visible page action. The add-property action remains accessible on Dashboard and My Properties.

## 7.2 Dashboard — /owner/dashboard

### Desktop

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PROPERTY DASHBOARD                                        [Add property]    │
│ Track your property submissions and see what needs your attention.          │
├──────────────────────────────────────────────────────────────────────────────┤
│ [Drafts] [Submitted] [Under review] [Changes requested] [Approved/published]│
├──────────────────────────────────────────────────────────────────────────────┤
│ YOUR PROPERTIES                                                              │
│ Property | Location | Date | Status | Last updated | Action                   │
│------------------------------------------------------------------------------│
│ ACTION REQUIRED                                                              │
│ Changes-requested items and latest reviewer message                          │
├──────────────────────────────────────────────────────────────────────────────┤
│ RECENT ACTIVITY                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Mobile:
- Summary statuses become labelled stacked counts.
- Property items become cards.
- Action-required section appears before recent activity.
- Add property remains available in the header or an unobtrusive contextual action.
- Do not show zero or aggregate figures unless returned from actual records; an empty state is better than invented numbers.

## 7.3 My Properties — /owner/properties

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MY PROPERTIES                                            [Add property]      │
│ [Search________________] [Status ▼] [Property type ▼]                        │
│ Property | Location | Submitted | Status | Updated | Action                  │
│------------------------------------------------------------------------------│
│ {{property}} | {{location}} | {{date}} | {{status}} | {{updated}} [View]      │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Mobile record card:
- Property title/location.
- Submitted date.
- Status and last update.
- One permitted action: View, Edit draft, Continue submission or Review changes.

Do not show edit/resubmit controls when the current status disallows them.

## 7.4 Register Property — /owner/properties/new

**User task:** Submit the property using the seven-step sequence observed in the walkthrough and adopted provisionally in Stage 05.

### Desktop wizard wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MY PROPERTIES / REGISTER PROPERTY                                            │
│ REGISTER A PROPERTY                                                          │
│ Complete the steps below. Review your answers before submitting.             │
├───────────────────────┬──────────────────────────────────────────────────────┤
│ STEP NAV / PROGRESS   │ FORM AREA                                            │
│                       │                                                      │
│ 01 Owner Identity     │ STEP TITLE                                           │
│ 02 Property ID        │ Short explanation                                    │
│ 03 Property Details  │                                                      │
│ 04 Legal & Encumbrance│ [Field label]                                        │
│ 05 Property Valuation│ [Input / select / upload]                             │
│ 06 Investment Details│ [Helper / error text]                                 │
│ 07 Declarations      │                                                      │
│                       │                                                      │
│                       │ [Save draft] [Back] [Continue]                       │
├───────────────────────┴──────────────────────────────────────────────────────┤
│ Save / validation / upload / session state region                            │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Mobile wizard wireframe

~~~text
┌──────────────────────────────┐
│ REGISTER A PROPERTY          │
│ Step 01 of 07                │
│ [Progress bar + step label]  │
├──────────────────────────────┤
│ OWNER IDENTITY               │
│ Short explanatory text       │
│                              │
│ Field label                  │
│ [Input]                      │
│ Helper / inline error        │
│                              │
│ Upload control if required   │
│                              │
├──────────────────────────────┤
│ [Save draft]                 │
│ [Back]             [Continue]│
└──────────────────────────────┘
~~~

### Seven wizard steps and wireframe structure

#### Step 01 — Owner Identity

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ OWNER IDENTITY                                                               │
│ Tell us who owns the property and who is submitting this listing.            │
│ Owner type [Select]                                                          │
│ Owner's full name / registered entity [Input]                                │
│ Contact details [Input group, as approved]                                   │
│ Submitting as [Owner / Agent]                                                │
│ Agent / agency details [Conditional fields for agent]                        │
│ Relationship to owner [Approved options]                                     │
│ Authority evidence [Conditional upload, exact rule TBD]                      │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Clearly distinguish owner data from submitter data.
- If submitter is an agent, show owner identity section and agent/agency section separately.
- Do not imply agent authority is validated merely because the agent selects the agent option.
- Identity/contact/KYC fields and evidence: [CLIENT INPUT REQUIRED].

#### Step 02 — Property Identification

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PROPERTY IDENTIFICATION                                                      │
│ Property name / reference [Input]                                            │
│ Country [Select]                                                             │
│ State / region [Select or input per approved jurisdiction]                   │
│ City [Input/select]                                                          │
│ Full address [Address fields]                                                │
│ Postal code [Input]                                                          │
│ Property category [Approved options]                                         │
│ Plot / unit / title reference [Input if required]                             │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Do not hardcode a country, state or property-type list until the asset jurisdictions and permitted categories are confirmed.

#### Step 03 — Property Details

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PROPERTY DETAILS                                                             │
│ Property type [Approved options]                                             │
│ Land area [Value + unit]                                                     │
│ Built-up area [Value + unit]                                                 │
│ Unit configuration [Conditional]                                             │
│ Year completed [If required]                                                 │
│ Condition [Approved options]                                                 │
│ Occupancy / operating status [Approved options]                              │
│ Description [Textarea]                                                       │
│ Property photographs [Approved file upload]                                  │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Show units next to area inputs; do not assume square feet or square metres.
- Description help text should encourage factual property information, not yield/performance claims.
- Image upload requires file type, size and permission guidance [CLIENT INPUT REQUIRED].

#### Step 04 — Legal & Encumbrance

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ LEGAL AND ENCUMBRANCE                                                        │
│ Name of title holder [Input]                                                 │
│ Type of title / ownership record [Approved options]                           │
│ Title reference [Input]                                                      │
│ Encumbrances / charges [Approved options + details]                           │
│ Pending disputes or restrictions [Disclosure control + details]              │
│ Supporting documents [Upload slots by document type]                         │
│ Reminder: submission does not constitute legal verification or approval.    │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Disclosure controls should not be preselected to “No”.
- A “Yes” response may reveal a details field only if that interaction is part of the approved checklist.
- Required legal document types, title/jurisdiction fields and declarations: [CLIENT INPUT REQUIRED].
- Keep this section neutral; do not create an automated “clear title” badge or legal conclusion.

#### Step 05 — Property Valuation

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PROPERTY VALUATION                                                           │
│ Valuation amount [Number] [Currency]                                         │
│ Valuation date [Date picker]                                                 │
│ Valuer / organisation [Input]                                                │
│ Valuation basis [Approved options]                                           │
│ Valuation report [Upload]                                                    │
│ Note: valuation must be dated and attributed to its source.                  │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Currency and required valuation fields depend on geography and intake policy.
- Valuation is not presented as an independently verified Renxt value unless its source and verification are supported.
- Missing source/date errors are shown inline.

#### Step 06 — Investment / Tokenization Details (provisional)

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ INVESTMENT / ALLOCATION DETAILS                                              │
│ Proposed investment structure [Approved option list — TBD]                  │
│ Issuer / entity [Input or selected entity]                                   │
│ Total allocation [Value + currency]                                          │
│ Unit / interest type [Approved legal term]                                   │
│ Unit count [Number, if relevant]                                              │
│ Price per unit [Number, if relevant]                                          │
│ Minimum amount [Only if defined]                                              │
│ Proposed availability [Only if supported]                                    │
│ Reminder: details must match approved legal and offer documents.             │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

**Terminology blocker:** The recording showed token-related screens, but that is not confirmation that the legal product is tokenized. Keep the stage navigation label as “Investment / Allocation Details” in the intended Renxt UI unless Renxt confirms “Tokenization” as approved terminology. The legacy/demo word token may be retained in internal admin references only where needed to map the existing screen, with an explicit provisional label. Do not show token/crypto terminology on public pages without approval.

#### Step 07 — Declarations & Review

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ DECLARATIONS AND REVIEW                                                      │
│ Submission summary                                                          │
│ Owner / submitter details                                                    │
│ Property identity and facts                                                  │
│ Legal and valuation information                                              │
│ Investment / allocation details                                              │
│ Supporting document checklist                                                │
│                                                                              │
│ [ ] I confirm the information is accurate to the best of my knowledge.      │
│ [ ] Agent authority acknowledgement [only after legal approval]              │
│                                                                              │
│ [Back to edit]                          [Submit for Renxt review]             │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Review summary groups information by step and includes an Edit action for each completed group.
- Required acknowledgements are not preselected.
- Agent authority declaration appears only after Renxt/legal approves the exact wording.
- Submit confirmation describes the effect and whether the draft can still be changed.
- Success only appears after the authoritative submission service confirms the submission.
- Show submission reference only if the platform returns one.

### Wizard common interactions

- Stepper indicates current, completed and incomplete steps. On mobile it shows current step plus progress rather than a permanently expanded seven-row rail.
- Continue validates the current step before moving.
- Back preserves entered values.
- Save Draft is visible only if the platform supports it; show saved timestamp/status after authoritative confirmation.
- File selection displays chosen filename, size and upload state.
- Each upload supports progress, retry and remove/replace where permitted.
- The final Review step summarises the entire submission.
- On session expiry, preserve or restore data only if the platform supports safe draft persistence; otherwise explain that the form could not be saved.
- Do not auto-submit after the last step.

### Required form states

Draft, unsaved changes, required field error, invalid value, unsupported file type, file too large, upload in progress, upload success, upload failure, save in progress, save success, save failure, submit confirmation, submitted, under review and session expired.

---

## 7.5 Edit property — /owner/properties/:propertyId/edit

**User task:** Correct a draft or address Renxt change requests.

### Desktop

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MY PROPERTIES / {{property.title}} / EDIT                                    │
│ EDIT PROPERTY SUBMISSION                                                     │
│ Status banner: Changes requested / Draft / allowed state                     │
├──────────────────────┬───────────────────────────────────────────────────────┤
│ STEP NAV             │ FORM AREA                                             │
│ Owner Identity       │ Relevant section and fields                           │
│ Property ID          │ Reviewer comment attached to affected section          │
│ Property Details     │ [Save draft] [Review changes]                          │
│ Legal & Encumbrance  │                                                       │
│ Valuation            │                                                       │
│ Investment details   │                                                       │
│ Declarations         │                                                       │
└──────────────────────┴───────────────────────────────────────────────────────┘
~~~

- Show review comments in context next to the field/section they relate to, not only in a separate activity page.
- Preserve unaffected information.
- Resubmit requires a review summary and confirmation.
- If status does not permit editing, show a clear status explanation and remove/hide edit controls.
- Do not claim changes were submitted until the platform confirms.

## 7.6 Property detail/status — /owner/properties/:propertyId

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ MY PROPERTIES / {{property.title}}                                            │
│ PROPERTY SUBMISSION                                                          │
│ STATUS: {{status}}                                                           │
│ Status-specific explanatory message                                          │
├────────────────────────────────────┬─────────────────────────────────────────┤
│ SUBMISSION SUMMARY                 │ NEXT ACTION                              │
│ Owner / agent                      │ Edit / continue / review changes          │
│ Property information               │ View public listing if published          │
│ Documents                          │                                         │
├────────────────────────────────────┴─────────────────────────────────────────┤
│ REVIEW COMMENTS                                                              │
│ Comment | Date | Related section                                             │
├──────────────────────────────────────────────────────────────────────────────┤
│ SUBMISSION HISTORY                                                           │
│ Date | Status | Update                                                        │
│ [View full history]                                                          │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Status messages:
- Draft: This property has not been submitted yet.
- Submitted: Your property has been submitted to Renxt.
- Under review: The Renxt team is reviewing this submission.
- Changes requested: Renxt has requested changes. Review the comments and update the relevant sections.
- Approved: This property has been approved for publication.
- Published: This property is published in the marketplace.
- Rejected: This submission was not approved. Review the decision details below.
- Closed/unpublished: This listing is no longer published.

Use the real status returned by the platform. Do not invent a transition or infer published status from an approval if publication is a separate step.

## 7.7 Submission history — /owner/properties/:propertyId/history

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PROPERTY / SUBMISSION HISTORY                                                │
│ Date and time | Status | Updated by | Comment                                │
│------------------------------------------------------------------------------│
│ {{timestamp}} | {{status}} | {{actor role/name if permitted}} | {{comment}}   │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Mobile: vertical timeline of date, state and comment. Show actor details only if role/privacy policy permits. Empty and unavailable states must be distinct.

## 7.8 Owner/agent profile — /owner/profile

- Two clear groups: account holder/submitter, and owner/agency association.
- Owner account: personal or registered entity details.
- Agent account: personal details, agency details and linked owners.
- Labels: full name, registered company name, email, phone, agency name, business reference.
- Do not duplicate sensitive identity fields unnecessarily.
- Only allow editing fields supported by the account service.
- Success/error messages use Stage 06 copy.

## 7.9 Identity/business verification — /owner/verification

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ IDENTITY AND BUSINESS VERIFICATION                                           │
│ Status: {{verification_status}}                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ IDENTITY DETAILS                                                             │
│ [Fields / document list permitted for this account type]                      │
├──────────────────────────────────────────────────────────────────────────────┤
│ BUSINESS DETAILS (if applicable)                                             │
│ [Company / representative fields]                                            │
├──────────────────────────────────────────────────────────────────────────────┤
│ SUPPORTING DOCUMENTS                                                        │
│ [Upload / view / replace as allowed]                                          │
│ [Continue verification] [Submit for review]                                  │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Show what information is requested, who can see it and the status returned.
- Do not imply that Renxt frontend itself performs KYC.
- Sensitive document previews need explicit access permission and privacy controls.
- KYC provider, verification meaning and evidence requirements: [CLIENT INPUT REQUIRED].

## 7.10 Documents — /owner/documents

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PROPERTY DOCUMENTS                     [Type ▼] [Property ▼]                 │
│ Document | Related property | Uploaded on | Review status | Action            │
│------------------------------------------------------------------------------│
│ {{document}} | {{property}} | {{date}} | {{status}} | [View / Download]       │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Mobile: document cards.
- Upload action is offered only where the record is in a state that accepts documents.
- Use explicit document type and related property.

## 7.11 Activity — /owner/activity

- Filter row: All activity, Property updates, Review comments, Account updates.
- Timeline/list: timestamp, event label, related property and permitted comment.
- Empty: No recent activity is available.
- Error: We couldn't load your activity. Try again.
- Events must originate from the platform; never manufacture an approval or review event.

## 7.12 Owner/agent settings — /owner/settings

- Sections: Sign-in and security, Contact preferences, Notifications, Workspace access.
- Actions only for supported settings: Update password, Manage notifications, Sign out.
- Save/error feedback follows Stage 06.
- Do not show unsupported security or notification options as working controls.

---

# 8. Admin and reviewer portal wireframes

The admin portal is an operational workspace, not public marketing. It should prioritise clear record identity, status, evidence, review history and safe decisions.

**Important:** The admin navigation and several labels are derived from the supplied portal walkthrough. The exact Renxt permission matrix, responsible reviewer roles and legal/entity terminology remain [CLIENT INPUT REQUIRED].

## 8.1 Admin workspace shell

### Desktop

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ RENXT LOGO                                             ADMIN / ROLE ▼       │
├──────────────────────┬───────────────────────────────────────────────────────┤
│ ADMIN NAV            │ Breadcrumbs                                           │
│                      │ PAGE TITLE                     [Contextual action]     │
│ Dashboard            │ Filters / search / date controls                      │
│ Owner Management     │                                                       │
│ SPV Management       │ Main table / queue / detail                           │
│ Property Management  │                                                       │
│ Property Role Mgmt   │                                                       │
│ User Management      │                                                       │
│ Review Requests      │                                                       │
│   Properties         │                                                       │
│   Token Requests*    │                                                       │
│   SPV Requests       │                                                       │
│ Token Management*    │                                                       │
│ Distributions        │                                                       │
│ Settings             │                                                       │
└──────────────────────┴───────────────────────────────────────────────────────┘
*working internal terms; confirm before final UI
~~~

### Mobile

~~~text
┌──────────────────────────────┐
│ RENXT LOGO [Menu] [Profile]  │
├──────────────────────────────┤
│ Breadcrumb / Back            │
│ PAGE TITLE                   │
│ [Primary action]             │
│ [Search] [Filters]           │
├──────────────────────────────┤
│ Record summary card          │
│ Status / submitted date      │
│ Reviewer / action            │
│ [Open record]                │
├──────────────────────────────┤
│ Next record card             │
└──────────────────────────────┘
~~~

## 8.2 Admin dashboard — /admin/dashboard

### Desktop

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ DASHBOARD                                                                    │
│ Review current platform activity and items assigned to your role.           │
├──────────────────────────────────────────────────────────────────────────────┤
│ [Property submissions] [Owner reviews] [SPV reviews]                         │
│ [Investment structure requests] [Recent distribution records]                │
├──────────────────────────────────────┬───────────────────────────────────────┤
│ ITEMS AWAITING REVIEW                │ RECENT UPDATES                         │
│ Type | Reference | Age | Assigned     │ Date | Event | Record | Status         │
│ [Open queue]                         │ [View record]                          │
├──────────────────────────────────────┴───────────────────────────────────────┤
│ Activity / shortcuts based on assigned role                                 │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Cards show actual record counts only.
- "Age" or priority is shown only if there is a confirmed data field/rule.
- Role filters dashboard content; do not expose queues the reviewer cannot access.
- Empty queue and no recent activity have separate states.

## 8.3 Owner Management — /admin/owners and /admin/owners/:ownerId

### Owner list desktop

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ OWNER MANAGEMENT                                                             │
│ [Search by name, company or reference] [Account type ▼] [Verification ▼]     │
│ Name/entity | Type | Linked properties | Verification | Updated | Action      │
│------------------------------------------------------------------------------│
│ {{owner}} | {{type}} | {{count}} | {{verification}} | {{date}} | [View owner] │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Mobile: owner cards show name/entity, type, verification state and linked property count only if supplied; View owner opens detail.

### Owner detail

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ OWNER MANAGEMENT / {{owner}}                                                  │
│ OWNER PROFILE                                                                │
│ Account type / verification status                                            │
├──────────────────────────────────────┬───────────────────────────────────────┤
│ PROFILE INFORMATION                 │ REVIEW CONTEXT                         │
│ Name/entity and permitted contacts   │ Assigned reviewer / status             │
│ Business / identity information      │ Available reviewer actions             │
├──────────────────────────────────────┴───────────────────────────────────────┤
│ LINKED PROPERTIES                                                            │
│ Property | Status | Submitted | View                                         │
├──────────────────────────────────────────────────────────────────────────────┤
│ DOCUMENTS / REVIEW HISTORY                                                  │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Sensitive identity/contact documents appear only for authorised reviewers. Actions such as request changes or mark review complete exist only if the role and service support them.

## 8.4 SPV Management — /admin/spvs and /admin/spvs/:spvId

### SPV list

- Search by entity name/reference.
- Filters: jurisdiction, entity type, review status.
- Table fields: entity name, type, jurisdiction, linked property, status, updated date, action.
- Mobile: stacked SPV record cards.

### SPV detail

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ SPV MANAGEMENT / {{entity.name}}                                              │
│ SPV DETAILS                                                                  │
├──────────────────────────────────────────────────────────────────────────────┤
│ ENTITY INFORMATION                                                           │
│ Registered name | Type | Jurisdiction | Incorporation date                   │
│ Registration reference | Licence expiry [if applicable]                      │
├──────────────────────────────────────────────────────────────────────────────┤
│ AUTHORISED REPRESENTATIVE                                                    │
│ Name / role / permitted contact                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ LINKED OWNER / PROPERTY                                                      │
├──────────────────────────────────────────────────────────────────────────────┤
│ DOCUMENTS / REVIEW HISTORY                                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ REVIEW ACTIONS: [Approve] [Request changes] [Reject]                         │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Jurisdiction-specific fields are [CLIENT INPUT REQUIRED].
- SPV is a working entity label from the walkthrough; do not assume every Renxt property uses an SPV.
- Review actions require the user's permission and a confirmation step.

## 8.5 Property Management — /admin/properties and /admin/properties/:propertyId

### Property list

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PROPERTY MANAGEMENT                                                          │
│ [Search property / location / reference] [Type ▼] [Location ▼] [Status ▼]    │
│ Property | Location | Category | Submitter | Status | Valuation date | View  │
│------------------------------------------------------------------------------│
│ {{property}} | {{location}} | {{category}} | {{submitter}} | {{status}} [View]│
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Mobile: property cards with status, submitted-by role and a View action. Never show sensitive property or owner details in list previews beyond role permissions.

### Property detail / review

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PROPERTY MANAGEMENT / {{property.title}}                                      │
│ PROPERTY REVIEW                         Status / assigned reviewer          │
├──────────────────────────────────────┬───────────────────────────────────────┤
│ SUBMISSION SECTIONS                  │ REVIEW SUMMARY                         │
│ 01 Owner / agent                     │ Submitter identity                     │
│ 02 Property identification           │ Current status                         │
│ 03 Property details                  │ Missing / requested items              │
│ 04 Legal & encumbrance               │ Previous decision comments             │
│ 05 Valuation                         │                                       │
│ 06 Investment / allocation            │ [Approve for publication]              │
│ 07 Declarations                      │ [Request changes] [Reject]              │
│ Documents                            │                                       │
│ Review history                       │                                       │
└──────────────────────────────────────┴───────────────────────────────────────┘
~~~

Mobile:
- Summary header and status first.
- Submission sections become an accordion list or anchored navigation; open one section at a time only if content density requires it.
- Reviewer decision panel appears after the evidence sections, not as a floating button that can be triggered accidentally.
- Sticky decision controls are not recommended on mobile for this high-impact task; keep the decision button in context after review content.

### Property review interactions

- Selecting a submission section opens its field values, source/date and documents.
- Missing required documents are explicitly marked.
- Request Changes opens a dialog with required comments and optional section reference.
- Reject opens a dialog requiring a reason.
- Approve opens a confirmation dialog that says the property will be approved for publication, not that its title is legally verified.
- Confirmation dialog shows the property reference and a concise consequence.
- After confirmation, display success only if the service confirms the decision; otherwise retain the prior state and show failure.
- No approval action is available when the role lacks permission.

## 8.6 Review Requests — Properties /admin/reviews/properties

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PROPERTY REVIEW REQUESTS                                                     │
│ [Status ▼] [Submission date] [Assigned reviewer ▼] [Property type ▼]         │
│ Property | Submitted by | Submitted on | Status | Reviewer | Action           │
│------------------------------------------------------------------------------│
│ {{property}} | {{submitter}} | {{date}} | {{status}} | {{reviewer}} [Open]    │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Default sort/order is [CLIENT INPUT REQUIRED]; do not invent SLA prioritisation.
- Clicking Open review routes to the property review workspace.
- Empty queue: “There are no property submissions awaiting review.”
- No matching filters: clear filters action.

## 8.7 Review Requests — Token / investment requests /admin/reviews/tokens

**Terminology is provisional.** Stage 05 inherited “Token Requests” from the walkthrough, but Stage 06 uses “Investment structure requests” in the page heading to avoid stating that the final Renxt legal product is a token.

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ INVESTMENT STRUCTURE REQUESTS                                                │
│ [Property ▼] [Instrument type ▼] [Status ▼]                                  │
│ Property | Related entity | Instrument | Submitted | Status | Action          │
│------------------------------------------------------------------------------│
│ {{property}} | {{entity}} | {{instrument}} | {{date}} | {{status}} [Open]     │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Detail view:
- Property reference.
- Proposed instrument.
- Unit/quantity details, if applicable.
- Price/allocation, if applicable.
- Supporting documents.
- Review comments and history.
- Approve/request changes/reject actions only if role permits.

Do not expose token/crypto wording in public navigation or property copy until legal instrument and terminology are confirmed.

## 8.8 Review Requests — SPV requests /admin/reviews/spvs

- Queue heading: SPV Review Requests.
- Filters: jurisdiction, entity type, status and submitted date (only actual fields).
- Columns: entity, owner/representative, jurisdiction, submitted date, status, action.
- Open action routes to SPV detail/review.
- Mobile: entity cards with visible status and a single action.
- Empty state: “There are no SPV submissions awaiting review.”

## 8.9 Property Role Management — /admin/roles

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ PROPERTY ROLE MANAGEMENT                                                     │
│ [Search user / property] [Role ▼] [Access status ▼]                         │
│ User | Property | Role | Access status | Updated | Action                     │
│------------------------------------------------------------------------------│
│ {{user}} | {{property}} | {{role}} | {{status}} | {{date}} [View assignment]  │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Detail/assignment view should show user, property, assigned role, access scope, effective status and relevant history.
- Candidate role labels from Stage 05: Owner, Authorised representative, Agent, Reviewer, Administrator. Final role names/permissions are [CLIENT INPUT REQUIRED].
- If an edit action is available, show an explicit before/after confirmation and do not imply immediate permission change until confirmed by the service.

## 8.10 User Management — /admin/users and /admin/users/:userId

### List

- Search by name, email or user reference.
- Filters: account type, role, account status.
- Columns: user, account type, roles, status, last activity, action.
- Mobile: user cards with only data required by the admin task.

### User detail

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ USER MANAGEMENT / {{user.name}}                                               │
│ USER DETAILS                                                                 │
├──────────────────────────────────────────────────────────────────────────────┤
│ ACCOUNT INFORMATION                                                         │
│ Name | Email | Account type | Status | Created / updated                     │
├──────────────────────────────────────────────────────────────────────────────┤
│ ROLE ASSIGNMENTS                                                             │
│ Role | Scope | Access status                                                 │
├──────────────────────────────────────────────────────────────────────────────┤
│ LINKED OWNER / AGENT                                                        │
│ Linked profiles / permitted records                                          │
├──────────────────────────────────────────────────────────────────────────────┤
│ ACCOUNT HISTORY                                                             │
│ [Manage role — authorised admin only]                                       │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

Privacy rule: display only personal information needed for the current administrative task. Role management must reflect actual permission scope and must not give the admin UI power beyond the connected service's authority.

## 8.11 Token / investment record management — /admin/tokens and /admin/tokens/:tokenId

The route names are inherited from Stage 05 to preserve the visible module inventory, but the final labels are not approved.

### List wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ INVESTMENT RECORDS (working title)                                           │
│ [Search property / record / Transaction ID] [Instrument ▼] [Status ▼]       │
│ Record | Property | Instrument | Quantity | Unit price | Transaction ID     │
│ Status | Action                                                              │
│------------------------------------------------------------------------------│
│ {{record}} | {{property}} | {{instrument}} | {{qty}} | {{price}} | {{id}}     │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

### Detail wireframe

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ INVESTMENT RECORD DETAILS                                                    │
│ Record reference / status                                                    │
├──────────────────────────────────────┬───────────────────────────────────────┤
│ PROPERTY / RELATED ENTITY            │ RECORD INFORMATION                    │
│ Property                             │ Instrument label                      │
│ Entity                               │ Quantity / units                      │
│ Public property link                 │ Price / amount                        │
│                                      │ Transaction ID                        │
├──────────────────────────────────────┴───────────────────────────────────────┤
│ ACTIVITY / RECORD HISTORY                                                   │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Do not assume "token" is the legal/customer-facing instrument.
- The create/issue workflow and exact fields are not sufficiently confirmed; do not invent them in this stage.
- Stage 07 only specifies list/detail structures visible in the scope. New issuance operations require explicit client-approved process and field requirements.
- Mobile: cards for records; detail page stacks summary and history.

## 8.12 Distributions — /admin/distributions

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ DISTRIBUTION RECORDS                                                         │
│ [Property ▼] [Period ▼] [Status ▼]                                          │
│ Property/investment | Period | Gross | Deductions | Net | Date | Status       │
│ Transaction reference                                                      │
│------------------------------------------------------------------------------│
│ {{record}} | {{period}} | {{gross}} | {{deductions}} | {{net}} | {{status}}  │
├──────────────────────────────────────────────────────────────────────────────┤
│ Selected record detail: Calculation components / supporting record          │
│ Payment or record status / transaction reference                            │
└──────────────────────────────────────────────────────────────────────────────┘
~~~

- Amounts and calculations are read-only display values sourced from authoritative records.
- No calculation or payment state should be generated in the browser.
- Do not show future payment dates or mark "paid" without authoritative confirmation.
- Mobile: one distribution per card; show gross/deductions/net as labelled rows.

## 8.13 Admin settings — /admin/settings

~~~text
┌──────────────────────────────────────────────────────────────────────────────┐
│ SETTINGS                                                                     │
├──────────────────────────────────────┬───────────────────────────────────────┤
│ Section links                        │ SELECTED SETTINGS                      │
│ Profile                              │ Supported settings fields              │
│ Security                             │ Notification preferences               │
│ Notifications                        │ Approved reference data (if any)       │
│ Platform data (conditional)          │ [Save changes]                         │
└──────────────────────────────────────┴───────────────────────────────────────┘
~~~

- Only show settings supported by the service and the assigned role.
- Do not create controls that look functional but have no backend capability.
- Mobile: section list becomes a select or stacked links.

---

# 9. Shared interaction and behavior specifications

## 9.1 Navigation and route behavior

| Element | Behavior |
|---|---|
| Public header link | Navigate to the listed public route; update current-page indication and browser history. |
| Public menu button | Opens/closes labelled mobile navigation; Escape closes; focus returns to trigger. |
| Portfolio link | Signed-out visitor sees portfolio sign-in gate; signed-in investor enters permitted portfolio. |
| List Your Property | Opens public explainer and owner/agent choice. |
| Account/workspace menu | Shows only workspaces returned for the account's assigned roles. |
| Portal sidebar item | Navigates to a route permitted for the current role. |
| Breadcrumb | Navigates to the parent route; current page is indicated as text, not a redundant link. |
| Unauthorized route | Show a permission state and safe route back; never render protected data while checking access. |
| Back navigation | Preserve filter/search and form state when the platform supports it; warn before discarding unsaved changes. |
| Direct URL | Route must handle refresh/deep link without revealing private data to a public user. |

## 9.2 Forms

- Every form control has a persistent visible label.
- Required vs optional fields are stated in text, not indicated by colour alone.
- Help text is connected to the relevant control.
- Errors are connected to controls and described in text.
- Validation occurs at the appropriate time: on submit or after a field is completed/blurred, not as an intrusive error on initial render.
- Preserve data after validation errors.
- File inputs state accepted types/size only after the client confirms them.
- Submit buttons enter a loading state and prevent accidental duplicate submission.
- Success feedback appears only after authoritative confirmation.
- Error feedback explains what the user can do next.
- Before destructive/irreversible actions, show a confirmation step with consequence and record identity.
- Unsaved-change warnings must not discard data without a deliberate choice.

## 9.3 Tables and record lists

- Desktop tables use semantic headers and consistent column order.
- Sortable columns expose sort direction to assistive technology.
- Filters have visible labels and a clear/reset action.
- Row-level actions are accessible by keyboard and do not require hover.
- On mobile, use structured cards rather than tiny compressed columns.
- If a data-heavy screen requires horizontal scrolling, provide a clear scroll cue and keep the first identifier column visible where feasible; prefer card transformation if the information remains understandable.
- Empty state, no matches and service error are separate.

## 9.4 Dialogs and confirmations

Use a dialog only for a short decision that requires attention:
- Confirm property submission.
- Confirm resubmission.
- Approve for publication.
- Request changes with required comment.
- Reject with required reason.
- Confirm role/access changes, if approved.
- Confirm leaving a form with unsaved changes.

Dialog behavior:
- Focus moves into the dialog when opened.
- Tab stays within the modal while active.
- Escape closes only when safe; unsaved/required decision content may need an explicit cancel.
- Closing returns focus to the invoking control.
- Dialog title and consequence are announced.
- Destructive buttons are visually and structurally separated from cancel.
- No action is committed before explicit user confirmation.

## 9.5 Copy and status presentation

- Use Stage 06 language and labels.
- Status uses text plus a non-colour visual indicator/icon; colour is never the only cue.
- Distinguish "Approved for publication" from "Published", where the system treats them as separate statuses.
- Distinguish listing approval from legal verification, investment approval and eligibility.
- Distinguish a Renxt Transaction ID from any external ledger/hash.
- Distinguish a transaction record status from a payment or settlement guarantee.

---

# 10. Component and state inventory

The table covers states required by the sitemap and Stage 05. Do not force every state onto every component.

| Component / area | Applicable states | Behavior / recovery |
|---|---|---|
| Public header / mobile menu | Default, open, focus, active route | Escape closes; focus returns to menu trigger; menu links remain operable without hover. |
| Primary/secondary button | Default, hover, focus, active, disabled, loading | Loading prevents duplicate activation; disabled reason is conveyed where needed. |
| Text input / textarea | Empty, filled, focus, invalid, disabled, read-only | Visible label, help/error association, preserved value. |
| Select / radio group | Default, selected, focus, disabled, invalid | Group label and option descriptions; keyboard selection supported. |
| Search control | Empty, typed, submitted, loading, no-results, error | Enter submits; preserve query; retry/clear filters. |
| Filter control/drawer | Closed, open, selected, applied, cleared, focus | Mobile drawer has labelled heading and Apply/Clear controls; returns focus on close. |
| Property card | Default, focus, active, closed/unavailable | Card action opens detail; do not present closed as investable. |
| Property image gallery | Default, selected image, loading, unavailable | Previous/next controls; meaningful alt text; no swipe-only operation. |
| Document row | Available, downloading/opening, unavailable, restricted | Show title/type/date; no private document leakage. |
| Accordion / FAQ | Collapsed, expanded, focus | Button exposes expanded state and relationship to answer. |
| Login/register form | Empty, invalid, submitting, success, generic error, offline | Never reveal account existence through password reset/lookup messaging. |
| Account/role selector | Unselected, selected, submitting, unavailable | User selection is not proof of eligibility or authority. |
| Property wizard stepper | Current, completed, incomplete, blocked | Show current step and progress; preserve data when moving backward. |
| Property wizard field | Empty, filled, required error, invalid, disabled | Error is inline, actionable and associated with input. |
| File upload | Not selected, selected, uploading, uploaded, failed, rejected type/size | Filename and progress visible; retry/remove when allowed; never assume upload succeeded. |
| Save draft | Idle, saving, saved, failed | Show last saved confirmation only when returned; preserve edits. |
| Submit listing | Ready, validation error, confirming, submitting, submitted, failure | Summary and explicit confirmation; submission status from source service only. |
| Owner status banner | Draft, submitted, under review, changes requested, resubmitted, approved, published, rejected, closed/unpublished | Message and next actions map to authoritative status. |
| Admin review queue | Loading, populated, empty, no matches, error, permission denied | Filter, open review, retry; no fake queue counts. |
| Review decision dialog | Open, validation, submitting, success, failure | Approval confirms publication eligibility; change/reject requires explanation. |
| Investment selector | Empty, invalid, below/above allowed range, unavailable, updating | Only enable rules supplied by approved product logic. |
| Investment summary | Loading, calculated, stale, unavailable, error | Show currency and rule context; do not use client-side invented totals. |
| Disclosure acknowledgement | Unchecked, checked, unavailable | Never preselect; document links must open correct version. |
| Investment submission | Ready, blocked eligibility, processing, pending, success, failed, cancelled, expired, uncertain | Use authoritative transaction response; guard against duplicate submission. |
| Transaction ID lookup | Empty, invalid, loading, found, pending, not found, restricted, unavailable | Keep submitted ID; avoid disclosing restricted record existence. |
| Public transaction record | Confirmed, pending, failed, reversed, cancelled, incomplete, unavailable | Display approved fields only and explain returned state. |
| Copy Transaction ID | Ready, copied, failed (if host reports failure) | Announce result through a polite status region. |
| Investor portfolio | Loading, populated, empty, no permission, offline/error | Personal records never shown before authentication check. |
| Investor record list | Loading, populated, empty, filtered no-results, error | Use cards on small screens; do not invent financial summaries. |
| Distribution row | Pending/recorded/paid/failed only as source defines | Never infer payment from a created record. |
| Admin record detail | Loading, populated, missing data, restricted, error | Keep reviewer context, evidence and permission visible. |
| Admin role assignment | View-only, editable (if allowed), confirming, saved, failed | Require explicit confirmation for access changes. |
| Global notification/status | Success, warning, error, offline | Persistent long enough to read; use aria-live appropriately; do not rely on colour. |
| Session | Active, expired, re-authentication required | Preserve draft only if supported; never leave private content visible after expiry. |
| Permission state | Allowed, read-only, denied, revoked/expired | Actions reflect actual permission; provide safe back/help route. |

---

# 11. Accessibility requirements

These are design requirements for later implementation. This document does not claim WCAG conformance.

## 11.1 Keyboard and focus

- All links, buttons, inputs, selects, accordions, file controls, menus and dialogs must be keyboard reachable.
- Use native HTML semantics and expected keyboard behavior.
- Visible focus indicator must be distinct from hover and selected states.
- Focus order follows the visual/reading order.
- After validation failure, focus an error summary or first invalid control.
- After a dialog closes, return focus to its trigger.
- Mobile menu supports Escape, Tab navigation and focus restoration.
- No task may require pointer hover.

## 11.2 Labels and announcements

- Visible labels for all fields.
- Programmatic labels for icon-only actions.
- Helper and error content connected to controls using appropriate descriptions.
- Tables have proper header associations.
- Status changes and form submission results announced in a polite live region.
- Loading indicators have text such as “Loading property listings…”; do not rely on a spinner alone.
- Buttons use action language; links use destination language.
- Status values have text labels, not colour alone.

## 11.3 Images and media

- Property images use accurate alt text describing the actual visible property/space, not promotional phrases.
- Decorative motifs use empty alt/hidden semantics.
- Captions and source/date information are available as text.
- Do not use AI/stock generated imagery as factual proof of a Renxt property.
- Gallery controls have accessible names and are keyboard usable.

## 11.4 Reflow and content

- Pages must work at narrow mobile widths and browser zoom without horizontal body scrolling.
- Data tables must transform or provide a deliberate accessible overflow pattern.
- Long legal and investment content needs meaningful headings, lists and readable measure.
- Avoid colour-only status, tiny metadata and low-contrast secondary labels.
- Users must be able to review fees, risks and legal terms before the investment confirmation action.

## 11.5 Reduced motion

- No required motion in this low-fidelity stage.
- Later UI should use motion only for spatial understanding or feedback.
- Respect prefers-reduced-motion.
- Do not use scroll hijacking, parallax or perpetual animation.
- Any transition must not delay form submission, navigation or access to content.

---

# 12. Responsive behavior matrix

| Experience | Desktop | Tablet | Mobile |
|---|---|---|---|
| Public header | Full nav row | Condensed nav if space allows | Menu drawer |
| Home | Editorial hero + optional property feature | Stack/shift hero image below or beside copy | Single-column; CTA before image |
| Marketplace | Three-column cards; full filters | Two-column cards; wrapped/collapsed filters | One-column cards; filter drawer |
| Property detail | Gallery + summary, then evidence sections | Gallery full width or compact split | Stack; labelled fact rows |
| Investment flow | Form and review summary columns | Summary may move below or collapse | One step per view; expandable summary |
| Editorial pages | Constrained content width | Same hierarchy, shorter side-by-side spans | Single-column sections |
| Verification | Focused form and result | Same single-column form | Full-width input/button |
| Account forms | Narrow centered form | Narrow centered form | Full-width fields with page padding |
| Investor portal | Sidebar + data table | Compact sidebar or drawer; table adapts | Drawer + labelled record cards |
| Owner portal | Sidebar + wizard progress rail | Condensed stepper | One step at a time |
| Admin portal | Persistent nav, queue table and detail | Collapsible nav, compact table | Drawer, stacked records, detail-first review |

Avoid fixed pixel assumptions in this stage. Stage 08 should set exact breakpoints from content and component behavior, then validate at real viewport sizes.

---

# 13. Content density, scanability and conversion review

## 13.1 Public journeys

- The homepage has several different tasks. Keep the marketplace CTA first, transaction lookup clearly available and owner/agent entry distinct.
- Marketplace page should be dominated by actual properties and search/filter controls, not repeated marketing sections.
- Property detail is information dense by necessity. Use section headings, facts, document rows, sources and dates rather than compressing everything into a few cards.
- Place legal interest, fees, risks and exit conditions near the investment action.
- Trust page must explain what is verified and what is not; it cannot be a page of generic reassurance.
- FAQ page should answer actual recurring questions. Hide unresolved legal answers rather than displaying placeholders.

## 13.2 Owner/agent forms

- The seven-step wizard is appropriate for the visible workflow because legal, identity, valuation and property details are different information groups.
- The exact mandatory/optional fields and documents remain unconfirmed.
- Do not place all fields on one long form.
- Do not make the stepper so large on mobile that it pushes inputs below the fold.
- Show owner and submitting agent separately.
- Keep review comments attached to the relevant step/field.
- Provide a complete review summary before submission.

## 13.3 Investor journeys

- Investment is a high-consequence task. Do not shorten the process by hiding legal instrument, price, fees, eligibility or risk.
- A sticky CTA must never cover disclosure content.
- Present amount, units and total clearly with currency and units.
- Pending and uncertain transaction results need explicit next steps to prevent accidental duplicate attempts.
- Keep public transaction lookup distinct from private portfolio access.

## 13.4 Admin work

- Admins need record identifiers, current state, submitter, evidence and history before making a decision.
- Review decisions must be deliberate and auditable in the UI.
- Avoid placing Approve, Request Changes and Reject as adjacent small icon buttons.
- On mobile, use a detail-first flow; do not force a wide table as the primary interface.
- Role/permission limitations must be visible before the reviewer reaches an unavailable action.

---

# 14. Content-to-wireframe mapping

| Wireframe section | Stage 06 source |
|---|---|
| Home hero and marketplace modules | 4.1 Home |
| Marketplace list, filters and states | 4.2 Properties / Marketplace |
| Property identity, structure, evidence and investment sections | 4.3 Property detail |
| Investment steps, calculation and result states | 4.4 Investment / allocation |
| Submission/review/publication journey | 4.5 How It Works |
| Detailed operational sequence | 4.6 Process |
| Approval meaning, evidence and transaction transparency | 4.7 Trust |
| Transaction ID input and error states | 4.8 Verify a Transaction |
| Public transaction result | 4.9 Transaction result |
| Portfolio sign-in gate | 4.10 Portfolio entry |
| Owner/agent entry and role choice | 4.11 List Your Property |
| Company story and accountability | 4.12 About |
| Accordion categories and answer destinations | 4.13 FAQs |
| Contact form and feedback | 4.14 Contact |
| Login/register/recovery/account-type | Section 5 |
| Investor workspace | Section 6 |
| Owner/agent workspace and seven-step form | Section 7 |
| Admin/reviewer workspace and queues | Section 8 |

No new public route or service feature has been added by this wireframe document.

---

# 15. Conflicts, assumptions and unresolved client decisions

## 15.1 Material blockers

| Open item | Affected wireframes | What is needed |
|---|---|---|
| Legal investment instrument | Property detail, investment journey, investor portfolio, admin investment records | Exact legal instrument, title holder, issuer/entity, investor rights and approved terminology. |
| Jurisdiction | Property wizard, SPV forms, legal pages, investor eligibility | Incorporation and property jurisdictions. |
| Listing intake checklist | Owner wizard and admin review | Mandatory/optional fields, required documents, file types/sizes and rules by property type. |
| Owner/agent authority | Account type, owner profile, wizard and admin review | Agent eligibility, mandate evidence, owner association and permission rules. |
| Review policy | Owner statuses, admin queues and decision dialogs | Review scope, approvers, decision statuses, change/rejection/appeal process and publishing rule detail. |
| Transaction ID schema | Public verify form/result and portfolio | Format, source of truth, status semantics and public attributes. |
| Transaction privacy | Public result and Trust | Legal/privacy-approved public field list and hidden fields. |
| Investment amount and price rules | Investment flow and admin record screens | Unit/amount model, min/max, increment, allocation, fees and calculation rules. |
| Eligibility and account roles | Register/account type/investment gate | User categories, age/residency/jurisdiction restrictions and role matrix. |
| Payment/transaction step | Investment result states | Approved payment/wallet approach and authoritative result semantics; no backend design in this stage. |
| Distributions | Investor/admin distribution screens | Actual distribution policy, calculation components, payment status definitions and available records. |
| SPV applicability | Account type and SPV screens | Confirm whether SPVs are used for all/some assets and the exact company data requirements. |
| Public content and company identity | About/footer/legal/contact | Legal company details, approved responsibilities, contacts and counsel-approved legal docs. |

## 15.2 Reversible UX assumptions

- Use a public shell for unauthenticated pages and separate investor, owner/agent and admin shells after sign-in.
- Use a grid for marketplace cards; do not add a separate list/grid toggle because it is not required by the approved content.
- Use stacked record cards on mobile in place of compressed data tables.
- Use a one-step-at-a-time mobile property wizard with progress.
- Use a side-by-side form and review summary on desktop for investment review, then collapse summary on mobile.
- Use a neutral “Investment / Allocation Details” label rather than “Tokenization” in the owner-facing wizard until the legal instrument is confirmed.
- Keep token route inventory as a provisional legacy module label only; use neutral investment-record headings in the frontend.
- Do not display the SPV/company account option publicly unless Renxt confirms it.
- Use the current Stage 06 working legal routes /risk-disclosure, /terms and /privacy pending final route approval.

## 15.3 No questions required to complete this stage

The unresolved inputs do not prevent low-fidelity structural wireframes. They do block final wording, final field specifications, permissions and live investment behavior. Those gaps are recorded rather than guessed.

---

# 16. Stage 07 acceptance check

| Acceptance criterion | Result |
|---|---|
| Low-fidelity wireframes created for each approved page/template | Complete in editable Markdown, grouped by route and shared template |
| Desktop and mobile structure documented | Complete |
| Tablet behavior included where layout changes materially | Complete in responsive matrix |
| Hierarchy, content purpose, CTA, navigation and cross-links explained | Complete |
| Wireframes map to Stage 06 content | Complete |
| No unapproved page or feature added | Complete; conditional features are marked |
| Menus, forms, filters, accordions, dialogs and actions specified | Complete where included |
| Applicable component states inventoried | Complete |
| Keyboard, touch, focus, error recovery and reduced motion specified | Complete |
| Content density, scanability, mobile ergonomics and conversion path reviewed | Complete |
| Legal, financial and backend uncertainties remain clearly marked | Complete |
| No high-fidelity styling or production code created | Confirmed |

## Stage result

Stage 07 has translated the approved Stage 05 Revision 2 architecture and Stage 06 content into low-fidelity page structures, interaction rules, responsive behavior and accessibility requirements for the public marketplace, transaction verification, investor portal, owner/agent portal and admin/reviewer portal.

**Format used:** Editable Markdown with text wireframes, route-specific structure, tables and interaction specifications. This format is intentionally structural and can be reviewed/versioned in GitHub. A Figma/high-fidelity design file is not part of Stage 07.

**Not created:** High-fidelity UI, production components, HTML prototype, API/backend design, real-data integrations or implementation code.

**Critical remaining dependency:** Stage 01 business discovery is still outstanding. The central frontend workflow is confirmed, but the legal instrument, property jurisdictions, intake checklist, eligibility, role permissions, transaction fields and distribution rules remain [CLIENT INPUT REQUIRED].

**Next prompt:** docs/prompts/08_UI_DESIGN_SYSTEM.md — verify the exact filename in the repository before the next stage. Do not begin Stage 08 until the client instructs the next stage.
