# Renxt — Sitemap and UX Architecture

**Stage:** 05 — Sitemap and UX architecture  
**Status:** Provisional information architecture prepared; Stage 01 business discovery remains outstanding  
**Prepared:** 17 December 2026  
**Approved brand direction:** Clarity before commitment  
**Brand line:** “Know the asset. Understand the interest.”  
**Primary source:** docs/00-project-context.md  
**Research source:** docs/02-research-and-competitors.md  
**Strategy source:** docs/03-brand-strategy.md  
**Identity source:** docs/04-brand-guidelines.md  
**Prompt:** docs/prompts/05_SITEMAP_AND_UX_ARCHITECTURE.md

---

## 1. Scope and decision basis

The client explicitly asked to proceed to Stage 05. Stage 01 — Business Discovery and Scope — has not been completed, and docs/01-project-brief.md is not present in the repository. The business model, property geography, investor eligibility, operating status, available assets, investment terms and intended launch functionality remain unconfirmed.

This architecture is therefore a **recommended first-release structure**, not a final approved functional specification. It is deliberately designed around the only safe working assumption carried forward from Stage 00: an informational, educational and enquiry-led website until the client confirms that the investment offer and any transaction process are legally and operationally ready.

### Facts carried forward

- Client describes Renxt as a fractional real-estate business covering residential, hospitality and commercial assets.
- Client-provided wording refers to titled fractional shares, deed stewardship and quarterly rental yield. These claims are not independently verified.
- Brand strategy approved by the client: Territory A — Clarity before commitment.
- Approved brand line: “Know the asset. Understand the interest.”
- Stage 02 research found that prospective investors need clarity on the exact legal interest, title holder, property evidence, valuation, cash-flow calculation, fees, responsible parties, risks and exit terms.
- Stage 04 created a working visual identity. This stage defines no new visual styling.

### Key recommendation

**Primary website conversion:** a qualified enquiry / request to speak with the Renxt team.

**Secondary actions:** understand the process; review the actual investment structure and risk information once supplied; contact Renxt through verified contact channels.

Do not use “Invest now”, accept funds, collect KYC/source-of-funds documents, open investor accounts or suggest guaranteed exits/returns in the first-release architecture while the product, legal route and transaction capability remain unconfirmed.

### Architecture principles

1. Explain the investor's actual legal interest before asking for an investment action.
2. Explain who owns the asset and who performs each management, administration and reporting role.
3. Keep income, fees, risks and exit restrictions visible, not buried only in a footer.
4. Separate confirmed property inventory from future categories or ambitions.
5. Use an enquiry path that collects the least personal information necessary.
6. Do not create pages that imply live investments, assets, returns, regulatory approval or services that have not been evidenced.
7. Build the IA around the user's questions rather than copying a competitor's page list.

---

## 2. Primary audiences and tasks

These are category-level audience hypotheses from Stage 02, not validated Renxt customer segments. Stage 01 must confirm which of them Renxt actually serves.

| Audience hypothesis | Main task | Questions the site must answer |
|---|---|---|
| Prospective investor — first-time | Understand the model and decide whether to make an enquiry. | What is the product? What would I legally hold? How does a property generate distributable income? What are the risks and exit limits? |
| Experienced property investor | Assess the structure, asset evidence, costs and accountability. | Who holds title? Which legal entity issues the interest? What diligence and valuation are performed? What are the fees and reporting arrangements? |
| Investor comparing alternatives | Compare fractional participation with direct property ownership, listed REITs or other investments. | What is different about the legal instrument, control, costs, liquidity and risk? |
| Property owner / asset partner — conditional | Understand whether Renxt sources or manages assets from partners. | What assets does Renxt seek? What diligence and operating roles does it undertake? How can a property be considered? |

Do not design four separate journeys or audience-specific sections by default. The provisional first-release site should serve the prospective investor's education and enquiry task. A property-owner/partner path should be added only after the client confirms this is an active business-development objective.

---

## 3. Primary conversion and supporting actions

### Primary conversion: “Speak with the Renxt team”

Recommended destination: the Contact / Enquiry page, with a short form and verified alternative contact details.

The form should be limited to:
- Name.
- Email address.
- Phone number (optional unless the client confirms callbacks are the primary response method).
- Message / question.
- Clear privacy notice and an appropriate consent mechanism, reviewed for the actual jurisdiction and processing purpose.

Do not ask for investment amount, source of funds, government identity number, bank information, tax identifiers, passport, proof of address or uploaded documents in a public enquiry form.

**Conversion status:** proposed. Client must confirm the team can receive, respond to and securely manage enquiries, and supply the contact channels and privacy wording.

### Supporting actions

- **“See how it works”** — route to the process explanation.
- **“Understand the investment structure”** — route to the ownership / legal structure explanation once documented.
- **“Review risks and exit terms”** — route to the risk, fees and exit information once approved.
- **“Contact Renxt”** — persistent but not intrusive secondary route.

Do not use a financial commitment CTA until the exact product, legal eligibility, payment flow, risk disclosures and accountable operating parties have been approved.

---

## 4. Proposed sitemap

### 4.1 First-release sitemap — education and enquiry

~~~text
Renxt
├── Home
├── How It Works
│   ├── The property and selection process
│   ├── The investor's legal interest [CLIENT INPUT REQUIRED]
│   ├── Property management and stewardship [CLIENT INPUT REQUIRED]
│   └── Rental income, costs and distributions [CLIENT INPUT REQUIRED]
├── Investment Structure [LEGAL / CLIENT APPROVAL GATE]
│   ├── Who holds the property?
│   ├── What does the investor receive?
│   ├── Rights, responsibilities and restrictions
│   └── Documents and disclosures
├── Risks, Fees and Exit [LEGAL / CLIENT APPROVAL GATE]
│   ├── Key risks
│   ├── Fees and expenses
│   ├── Income assumptions and distribution conditions
│   └── Transfer / exit conditions
├── About Renxt [CLIENT FACTS REQUIRED]
├── FAQs
├── Contact / Enquiry
└── Legal and policy links
    ├── Risk Disclosure
    ├── Terms and Conditions [LEGAL REVIEW]
    └── Privacy Notice [PRIVACY / LEGAL REVIEW]
~~~

The nested items under How It Works, Investment Structure and Risks/Fees/Exit are content sections or anchors within those pages unless later content volume justifies a dedicated page. The list is not a commitment to create thin pages for every item.

### 4.2 Conditional additions — not in first-release scope

| Conditional page / feature | Add only when | Reason for exclusion now |
|---|---|---|
| Properties / Opportunities | Renxt confirms live, publishable inventory and supplies verified asset-level information and publication rights. | No asset inventory, locations, status, valuation or legal documents have been supplied. |
| Individual property detail page | Each property has an approved public disclosure set, current data owner and legal review. | Avoid publishing unsupported property and financial claims. |
| Investor login / dashboard | A real account model, permissions, secure backend, data controller and support process are approved. | No user roles, backend, security requirements or integrations are known. |
| KYC / onboarding | Eligibility, regulated onboarding obligations, identity provider, privacy and secure document handling are confirmed. | Sensitive data collection is not appropriate through a provisional marketing website. |
| Invest / payment flow | Investment instrument, offer documents, eligibility, payment provider, custody, transaction handling, compliance checks and operational ownership have been signed off. | Would imply live financial functionality and may create legal and security exposure. |
| Portfolio, distribution and reporting centre | Real investor accounts, statements, data feeds, reconciliation, access rules and support are implemented. | No verified investor operations or data model has been supplied. |
| News / Insights | The company has an editorial owner, factual review process and a useful ongoing publication need. | No content plan or publishing capacity has been confirmed. |
| Property-owner / partner portal | Renxt confirms an asset-sourcing or owner-partnership proposition and a specific conversion route. | Not established by the supplied business description. |

---

## 5. Global navigation and footer model

### Desktop navigation

Recommended primary navigation:
1. **How It Works**
2. **Investment Structure**
3. **Risks & Exit**
4. **About**
5. **Contact** — visually distinguished as the primary CTA, but not styled as a “button” in every placement.

**Home:** logo link to the homepage.

**Conditional nav item:** Properties / Opportunities should appear only if the client confirms live inventory and the listing content is approved. Do not show an empty or “coming soon” investment catalogue.

### Navigation grouping

The navigation is deliberately short. The main product questions — process, legal interest, risks/exit — should be findable without forcing visitors to browse a broad corporate menu.

If Stage 01 confirms the first release is only a pre-launch awareness site and legal structure content cannot yet be published, do not present an empty Investment Structure page. Use a clearly labelled “How It Works” explainer with a direct statement that product terms are being finalised, provided the client approves that disclosure. Revisit the menu rather than hiding a missing legal explanation behind a vague claim.

### Footer

Recommended footer groups:

**Renxt**
- Short, factually approved description.
- About Renxt.
- Contact details supplied by the client.

**Understand**
- How It Works.
- Investment Structure.
- Risks, Fees and Exit.
- FAQs.

**Legal**
- Risk Disclosure.
- Terms and Conditions.
- Privacy Notice.
- Complaints / grievance details, if applicable to the confirmed model and jurisdiction.

**Contact**
- Verified email, phone, office address and business hours only when supplied and approved.
- Social links only for official, active accounts.

Footer requirements:
- Display the actual legal entity name and registration details when confirmed and legally required.
- Do not display regulator badges, registrations, licence numbers, partner logos or association marks without verifying the specific entity, scope and permitted usage.
- Do not invent address, phone, email, social handles or legal text.
- A general investment risk notice must be approved by the appropriate legal/compliance adviser; generic copy is not a substitute for product-specific disclosures.

### Mobile navigation behavior

- Use a compact, clearly labelled menu control with an accessible name and visible focus state.
- Open navigation in a simple panel or drawer; do not hide primary destinations behind hover.
- Keep the current page identifiable.
- Ensure the menu can be operated with keyboard and touch, closes predictably, and does not trap focus incorrectly.
- Keep the primary Contact action visible or readily reachable without occupying excessive mobile screen space.
- Do not place a persistent bottom “Invest” bar on the provisional website.
- Preserve a visible path back to Home and the current page.

### Breadcrumbs

Use breadcrumbs on deeper informational/legal pages if the page inventory grows beyond the top-level pages. They are not necessary on Home, Contact or a short first-release site with a shallow hierarchy.

---

## 6. Page inventory

Priority definitions:
- **P0 — First release:** needed for the recommended education/enquiry website.
- **P0-Gated — Required before an investment offer is publicly promoted:** page content depends on legal/business documentation. It may be held from publication until approved.
- **P1 — Conditional:** add only if Stage 01 confirms the business need and content.
- **Excluded:** not part of the first release.

| Page | Priority | Purpose and audience | Entry points and user question | Required content | Primary action | Secondary actions |
|---|---|---|---|---|---|---|
| Home | P0 | Orient prospective investors and give a truthful overview of Renxt. | Search, direct visit, referral. “What does Renxt do and where should I start?” | Approved one-sentence offer; clear explanation of fractional participation using neutral wording; links to process, structure, risk and about; substantiated evidence only. | See how it works / Speak with Renxt. | Understand structure; review risks; FAQs. |
| How It Works | P0 | Explain the real property and investor lifecycle in understandable steps. | Home CTA, nav, search. “What happens from property selection to income?” | Asset sourcing and diligence; acquisition/title-holder; investor interest; property operation; rent and expense calculation; distribution; exit. Every step must match Renxt's actual model. | Understand the investment structure or make an enquiry. | Review risks and fees; FAQs. |
| Investment Structure | P0-Gated | Explain exactly what the investor receives and who owns/controls the property. | Home, How It Works, nav, FAQ, adviser/referral. “What do I legally own or hold?” | Legal entity diagram; property title-holder; investor instrument; investor rights; restrictions; documents; role of Renxt and third parties; approved registration/licence information where applicable. | Review the approved offer documents / speak with the team. | Risks and Exit; FAQs. |
| Risks, Fees and Exit | P0-Gated | Help prospective investors understand uncertainty, costs and exit restrictions before enquiry/commitment. | Home, structure page, How It Works, FAQ. “What can go wrong, what does it cost and how can I exit?” | Product-specific risk factors; fee schedule; vacancy and expense treatment; income uncertainty; lock-in; transfer and exit mechanisms; valuation and liquidity caveats; complaints route. | Speak with the team after reviewing information. | Investment Structure; FAQs; Legal disclosures. |
| About Renxt | P0 | Establish the actual company, people and accountability. | Main navigation, footer, contact page. “Who is behind this and what role do they perform?” | Legal company name; real team and biographies; actual operating role; named entities and service partners; contact details; evidence only. | Contact Renxt. | How It Works; legal disclosures. |
| FAQs | P0 | Resolve repeated questions and route users to authoritative pages/documents. | Search, page cross-links, footer. “Can I find a direct answer to my specific question?” | Answers on legal interest, process, asset diligence, income, fees, risk, eligibility, tax, documents and exit — only when approved facts exist. | Contact Renxt for an unanswered question. | Relevant structure/process/risk page. |
| Contact / Enquiry | P0 | Allow a prospective investor or interested party to ask for information. | Primary CTA, header/footer, About, FAQs. “How do I ask Renxt a question?” | Verified contact methods; simple form; privacy notice and consent; response expectations only if operationally agreed. | Submit enquiry / use verified email or phone. | Return to How It Works; FAQs. |
| Risk Disclosure | P0-Gated | Provide an accessible, approved overview of investment risks and link to product-specific disclosure documents. | Footer, Risks/Exit, any offer-related page. “Where are the formal risk details?” | Counsel-approved wording applicable to the actual product/jurisdiction; dated, versioned documents. | Read/download approved disclosures. | Investment Structure; contact. |
| Terms and Conditions | P0-Gated | Set terms for website use and any services actually offered. | Footer, enquiry/transaction points. “What terms govern my interaction?” | Client-supplied entity details and lawyer-reviewed terms; do not use boilerplate as final legal terms. | Read terms. | Privacy; contact. |
| Privacy Notice | P0-Gated | Explain what information the site collects, why, how it is used/shared/retained and how a person can exercise applicable rights. | Footer, forms and any personal-data collection. “What happens to my data?” | Actual controller/entity, categories, purposes, processors, retention, rights, contact, cookies/tracking only if used, jurisdiction-specific legal review. | Read notice / contact privacy channel. | Terms; contact. |

### Page-level content rule

A page must not be published with empty sections, fictitious examples or placeholder claims. If Renxt cannot yet supply the required legal/product information, keep the page unpublished and do not route users into an investment conversion that assumes the missing facts are known.

---

## 7. Primary user journey

### Journey A — Understand Renxt and make an enquiry

~~~mermaid
flowchart TD
    A[Visitor lands on Home] --> B{Understands the offer?}
    B -->|Not yet| C[How It Works]
    B -->|Yes| D[Investment Structure]
    C --> D
    D --> E[Risks, Fees and Exit]
    E --> F{Questions answered?}
    F -->|Yes| G[Contact / Enquiry]
    F -->|No| H[FAQs]
    H --> G
    G --> I[Complete minimal enquiry form]
    I --> J{Validation passes?}
    J -->|No| K[Show field errors; retain safe entries]
    K --> I
    J -->|Yes| L[Submit to approved enquiry endpoint]
    L --> M{Submission succeeds?}
    M -->|No| N[Show error and alternative contact route]
    M -->|Yes| O[Show confirmation; no promise of investment approval]
~~~

Important branch: A user should be able to reach Contact from any information page without being forced through every page. The diagram shows the recommended learning route, not a forced funnel.

Submission behavior is not yet specified: no endpoint, CRM, email integration or data-processing notice has been supplied. The form remains a UX requirement, not a claim of an implemented or approved integration.

### Journey B — Verify a property's evidence (only if property pages are approved)

~~~mermaid
flowchart TD
    A[Visitor opens Properties] --> B[Selects a verified property]
    B --> C[Reviews property summary and status]
    C --> D[Reviews valuation, title and diligence evidence]
    D --> E[Reads income assumptions, costs and risks]
    E --> F{Wants more detail?}
    F -->|Yes| G[Open approved property documents]
    F -->|No| H[Return to property summary]
    G --> I[Contact Renxt with a property-specific question]
    H --> I
~~~

This is a future conditional journey. It should not be implemented until Renxt has real, approved property inventory, document publication rights and an accountable data-update process.

### Journey C — Property owner / asset partner enquiry (conditional)

~~~mermaid
flowchart TD
    A[Potential asset partner visits Renxt] --> B{Does Renxt confirm an asset-partner offer?}
    B -->|No| C[No separate partner route]
    B -->|Yes| D[Read asset criteria and process]
    D --> E[Contact Renxt]
    E --> F[Submit non-sensitive initial enquiry]
    F --> G[Renxt follows up through approved process]
~~~

This route is excluded from the initial menu until the company confirms it sources property from external owners or partners.

---

## 8. Alternate routes, states and recovery

### Navigation / information states

- **Direct entry:** Every top-level page must explain its subject without assuming the user visited Home first.
- **Missing legal/product content:** Do not show fabricated detail. Hold the page from publication or provide an approved status explanation and a contact route.
- **Unknown eligibility:** Do not present an unverified “eligible / not eligible” result. Direct the visitor to a human contact route after publishing the confirmed eligibility policy.
- **Unavailable property:** If an approved listing is withdrawn, preserve a clear unavailable state and remove any invest CTA. Do not leave a stale return or availability claim.
- **Unavailable document:** Display the document title, a clear unavailable message and a contact route. Do not serve an empty/broken download link.
- **404 / moved page:** Explain that the page could not be found and provide Home, How It Works and Contact links.
- **External link failure:** Label external documents and open them accessibly; provide an alternate contact route when a critical disclosure link is unavailable.

### Enquiry form states

| State | Required behavior |
|---|---|
| Default | Clearly labelled fields; explain why each field is requested. |
| Focus | Visible keyboard focus; never remove browser focus indication without replacement. |
| Invalid | Inline error tied to the field; identify how to correct it; focus/announce a useful summary when appropriate. |
| Loading | Prevent duplicate submissions and communicate that the request is being sent. |
| Success | Confirm receipt only after the endpoint reports success; explain the next step only if Renxt has agreed it operationally. |
| Error | State that submission did not complete; retain non-sensitive inputs where safe; show verified email/phone as alternate route. |
| Offline | Explain that the request was not sent; preserve entered values locally only for the current form session where technically safe; offer direct contact. |
| Privacy | Link to the privacy notice; do not pre-check consent boxes. Any consent language and lawful basis require jurisdiction-specific review. |

Do not ask a user to attach identity or financial documents in this form. KYC belongs to a separate approved, secure onboarding service if required.

---

## 9. Content relationships and reusable content types

The IA should use a small set of reusable content types. These are content-model recommendations, not a CMS selection.

| Content type | Key fields | Relationships / use |
|---|---|---|
| Brand / company profile | Approved brand name; legal entity name; role description; verified contact details; approved team details. | Home, About, footer, legal pages. |
| Process step | Step title; purpose; responsible party; explanation; evidence/documents; caveat. | How It Works; FAQ answers. |
| Legal structure record | Jurisdiction; title holder; issuing entity; investor instrument; rights; restrictions; document links; effective date; legal reviewer/approval status. | Investment Structure; relevant FAQ; property detail pages. |
| Risk / fee / exit item | Risk or fee name; explanation; calculation/basis; applicability; date/version; source document. | Risks, Fees and Exit; disclosures; FAQs. |
| Property record — conditional | Property ID; name; location; category; status; images and licences; title-holder; valuation and date; occupancy/lease status; costs; approved financial data; documents; last reviewed date. | Properties index and property detail template only if inventory is approved. |
| FAQ item | Question; approved answer; category; related page; review date; reviewer. | FAQ page and contextual accordions/links. |
| Disclosure document | Title; document type; jurisdiction/product; version; date; file; accessible HTML summary; approval owner. | Structure page, Risks page, footer/legal section. |
| Enquiry | Name; email; optional phone; message; consent record where appropriate; created date; source page; status. | Contact process. Requires approved data controller, endpoint, access controls and retention policy. |

### Content governance

- Legal and financial content should have a named client reviewer and version/effective date.
- Property data needs a named owner and review frequency; stale data must not look live.
- All numerical figures need a definition, date and calculation basis.
- FAQs should link back to the authoritative page or document rather than create conflicting secondary explanations.
- Do not publish property or investor data in page metadata or structured data unless approved and privacy-safe.

---

## 10. Reusable page templates

1. **Information landing page:** overview, section navigation, clear explanation, evidence/related links, risk caveat where relevant and a single next action.
2. **Process explainer:** sequential steps; each step identifies what happens, who is responsible and what evidence the investor can see.
3. **Legal / disclosure page:** version and effective date; plain-language introduction; complete approved content; document links; contact route.
4. **FAQ page:** topic grouping, searchable/scan-friendly questions, accessible expanded/collapsed behavior and links to source pages.
5. **Contact page:** verified contact methods, minimal enquiry form, privacy context, validation and submission states.
6. **Property detail template — conditional:** asset facts; status and data date; legal interest; due diligence; valuation; income and expense assumptions; risks; documents; enquiry route. Do not design or publish it until a real inventory model exists.
7. **About page:** verified legal entity, actual roles, real team, credentials and accountability. No placeholders, invented biographies or generic proof strips.

---

## 11. Internal linking rules

- Home → How It Works, Investment Structure, Risks and Exit, About, Contact.
- How It Works → Investment Structure at the step describing the investor's instrument; Risks/Exit where income and exit are discussed.
- Investment Structure → Risks/Exit and approved legal documents.
- Risks, Fees and Exit → Investment Structure, Risk Disclosure and FAQs.
- FAQs → authoritative page or document for each answer; no orphan FAQ facts.
- About → Contact and relevant governance/legal information.
- Contact → FAQs and How It Works as alternatives for visitors who need more context.
- Property details, if approved → Investment Structure, Risks/Exit, relevant documents and property-specific enquiry.

Use descriptive link labels. Avoid “click here”, repeated generic CTAs and links that jump into an unexplained login or transaction screen.

---

## 12. Dependencies and approval gates

| Dependency / client input | Blocks / affects | Required before |
|---|---|---|
| Incorporation and property jurisdictions | Audience, terminology, legal pages, eligibility, regulatory route. | Stage 01 final brief; legal pages and public launch. |
| Exact investor instrument and title holder | Investment Structure page, process steps, public claims, transaction model. | Stage 06 copy approval and any offer/transaction CTA. |
| Role of Renxt and service providers | How It Works, About, stewardship claims, accountability. | Final process content and public claims. |
| Quarterly distribution policy and evidence | Income explanation, FAQ, financial examples. | Any quarterly-payment or yield claim. |
| Confirmed investor segment and eligibility | Audience priorities, enquiry qualification, onboarding scope. | Finalized conversion design and any onboarding. |
| Business status and real asset inventory | Properties section, property templates, performance/proof content. | Any public listing or track-record statement. |
| Fees, risks, holding/exit terms | Risks/Fees/Exit and legally adequate offer information. | Investment promotion and before commitment. |
| Legal entity details and counsel-approved terms | About, footer, terms and disclosure pages. | Public launch. |
| Privacy requirements, controller, endpoint and retention | Contact form and any user data collection. | Form implementation and publication. |
| Verified email/phone/address and response owner | Contact page and conversion operation. | Public launch. |
| Whether property-owner partnership is a real offer | Secondary audience and partner enquiry route. | Partner journey / nav addition. |

### High-risk exclusions

The following are not part of this stage's recommended first release:
- Investor login, portfolio dashboard or account profile.
- KYC, AML/source-of-funds workflow or identity uploads.
- Payment, investment commitment, subscription or unit purchase.
- Secondary trading, transfer matching, exit marketplace or liquidity promise.
- Live yield calculator or return projection tool.
- Property listings with unverified inventory or performance figures.
- Analytics, advertising pixels, tracking or non-essential cookies without explicit requirement and approval.

---

## 13. Open decisions for Stage 01 / client confirmation

1. Is the initial website informational/lead-generation only, or does Renxt expect a live opportunity catalogue?
2. Which country is the company registered in, and which countries/states contain the assets?
3. What legal interest does the investor receive, and which entity holds title?
4. Does Renxt directly manage the property, coordinate third-party management or only administer investor interests?
5. Is quarterly rental distribution contractual and operational today?
6. Are there live assets that can be shown publicly with approved documents?
7. Who is the primary first-release investor segment and who is not eligible?
8. Does Renxt actively seek property-owner / developer partnerships?
9. What contact channel and team owner will handle enquiries?
10. Who approves legal, risk, financial and privacy information before publication?

These are not blockers to documenting a provisional architecture. They are blockers to treating the architecture as final and to publishing or implementing offer-specific routes.

---

## 14. Stage 05 acceptance check

| Acceptance criterion | Result |
|---|---|
| Primary conversion and tasks defined from available brief | Provisional: qualified enquiry; Stage 01 approval outstanding |
| Sitemap contains only justified pages | Complete as a conservative education/enquiry proposal |
| Each page has purpose, audience, entry, question, content, actions and priority | Complete |
| Navigation, footer, page relationships and mobile behavior defined | Complete |
| Primary and conditional journeys mapped | Complete |
| Alternate routes, validation, error and recovery states considered | Complete at IA/specification level |
| Content relationships and reusable templates defined | Complete |
| Launch vs later pages/features prioritized | Complete |
| Legal/client approval requirements identified | Complete |
| No visual styling or code produced | Confirmed |

**Stage result:** Stage 05 information architecture is documented as a provisional education-and-enquiry website structure. It is not a final transaction design. Stage 01 remains outstanding; no legal structure, investor eligibility, property inventory or investment functionality has been invented.

**Not created:** page copy, wireframes, UI, visual styling, software code, CMS model or integrations.

**Next prompt:** docs/prompts/06_CONTENT_STRATEGY_AND_COPY.md — proceed only when requested. Complete Stage 01 before treating the primary conversion, page inventory and investor journeys as approved.
