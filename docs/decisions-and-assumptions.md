# Renxt — Decisions and Assumptions Register

**Last updated:** 19 December 2026  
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
| C07 | Frontend product model | Property marketplace with owner/agent submission, Renxt admin approval, public publication after approval, investor journey and public Transaction ID lookup. | Client-confirmed, 17 Dec 2026. |
| C08 | Public property route | Marketplace route is /properties. | Client-confirmed, 17 Dec 2026. |
| C09 | Portal walkthrough | Supplied meeting recording visually demonstrates owner, SPV, property, review, token and distribution portal areas. | User-supplied workflow reference; sample values and legal details are not treated as Renxt facts. |

## 2. Stage decisions and workflow status

| ID | Decision / item | Record | Status |
|---|---|---|---|
| W01 | Prompt-pack workflow | Follow the repository's numbered prompt pack; deliver one stage at a time and do not silently produce later-stage work. | Confirmed by repository instructions |
| W02 | Stage order | Stage 00 completed, then user explicitly requested Stage 02 before Stage 01. Stage 02 was completed with that sequencing limitation recorded. Stage 01 remains outstanding. | Observed / user-directed sequence |
| W03 | Brand strategy approval | Client approved Territory A — Clarity before commitment — and the line “Know the asset. Understand the interest.” on 17 Dec 2026. Legal/business facts remain unconfirmed. | Approved strategic direction; conditional details remain pending |
| W04 | Stage 05 information architecture | Initial IA was revised after the client clarified the frontend marketplace and role-based portal requirements. Current Stage 05 includes public marketplace, owner/agent, investor, admin and transaction verification interfaces. | Revised and documented in docs/05-sitemap-and-ux-architecture.md, 17 Dec 2026 |
| W05 | Repository instructions path | The active instruction file is at docs/AGENTS.md rather than the root recommended by START_HERE. It was not moved to avoid unrequested restructuring. | Observed |
| W06 | Stage 06 content strategy and copy | Draft copy, page outlines, interface microcopy, metadata, reusable content requirements and client-input dependencies are recorded in docs/06-content-strategy-and-copy.md. | Completed as a draft; factual and legal review remains open |
| W07 | Stage 07 UX wireframes and interaction specification | Low-fidelity Markdown wireframes, desktop/mobile structures, tablet behavior, interactions, responsive rules, component states and accessibility requirements are recorded in docs/07-ux-wireframes-and-states.md. | Completed; high-fidelity UI not started |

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
| U01 | Frontend scope | Build the visible public marketplace and role-based frontend experiences; backend systems/services are out of scope for frontend design. | Confirmed by client, 17 Dec 2026 |
| U02 | Public marketplace | Public property listing page at /properties; only Renxt-admin-approved listings are visible. | Confirmed by client, 17 Dec 2026 |
| U03 | Owner / agent listing | Either an owner or an agent can submit a property listing; Renxt admin approval is required before public publication. | Confirmed by client, exact authority/verification fields pending |
| U04 | Investor journey | Visitors can browse approved listings and proceed through the investment frontend. | Confirmed by client; investment instrument and transaction terms pending |
| U05 | Transaction transparency | Any visitor can submit a Transaction ID to inspect the corresponding public transaction record. | Confirmed by client; public fields, transaction source and verification semantics pending |
| U06 | Portal roles | Frontend screen areas include owner/agent, investor and Renxt admin/reviewer; SPV and token/distribution UI are based on the supplied walkthrough. | Confirmed scope direction; exact role matrix and legal labels pending |
| U07 | Property intake | Use a seven-step wizard based on the walkthrough: Owner Identity, Property Identification, Property Details, Legal & Encumbrance, Property Valuation, Investment/Tokenization, Declarations. | UX recommendation from visual walkthrough; exact intake checklist pending |
| U08 | Transaction privacy | Public verification must not expose KYC, identity, bank, contact or other private investor data. | Recommended privacy boundary; confirm public record fields with client/legal review |
| U09 | Stage 01 dependency | Geography, ownership instrument/title-holder, investor eligibility, current status, exact listing fields, terms, role permissions and transaction attributes are not confirmed. | [CLIENT INPUT REQUIRED] |

## 8. Working assumptions

| ID | Assumption | Why it is safe/reversible | Revisit when |
|---|---|---|---|
| A01 | Frontend scope includes public property marketplace, owner/agent listing screens, investor journey, admin/reviewer portal and public transaction verification. Backend services are outside the frontend design scope. | Directly follows the client's clarification; keeps UI scope separate from backend engineering. | Revisit only if the client changes the frontend scope. |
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
5. Exact investment instrument, transaction method, payment/wallet step and investor eligibility requirements for the frontend flow.

### Brand and identity approvals

6. Official spelling and intended pronunciation: Renxt or ReNxt.
7. Territory A — Clarity before commitment — approved by the client on 17 Dec 2026.
8. Strategic line “Know the asset. Understand the interest.” — approved by the client on 17 Dec 2026.
9. Confirm the role behind “we steward the deed” and provide evidence supporting a stewardship promise.

## 10. Change log

| Date | Change |
|---|---|
| 17 Dec 2026 | Created during Stage 03 to capture Stage 00 client inputs, Stage 02 research observations and Stage 03 provisional brand recommendations. |
| 17 Dec 2026 | Recorded user approval of Territory A and the strategic line; recorded Stage 04 logo, palette, typography, SVG assets and tokens. |
| 17 Dec 2026 | Recorded initial Stage 05 sitemap and education/enquiry assumptions. |
| 17 Dec 2026 | Client clarified frontend marketplace and owner/agent/admin/investor requirements, /properties route and public Transaction ID lookup. Stage 05 revised and prior enquiry-only assumption superseded. |


## 11. Stage 06 content decisions

| ID | Decision / item | Record | Status |
|---|---|---|---|
| C10 | Working public product description | Describe Renxt as a property marketplace with owner/agent submissions, Renxt review before publication, approved public listings and Transaction ID lookup. Do not frame it as enquiry-only. | Based on client-confirmed frontend scope; documented in Stage 06 |
| C11 | Legal terminology | Use “investment interest” only as temporary neutral wording. The exact legal instrument, title holder and investor rights remain unknown. | Working copy guardrail; [CLIENT INPUT REQUIRED] |
| C12 | Token terminology | “Token Requests” and “Token Management” remain internal working labels derived from the walkthrough. Do not present tokenization as Renxt's legal product until confirmed. | Pending legal/product confirmation |
| C13 | Listing approval language | Public copy says “approved for publication by Renxt”; it does not equate this status with legal/title verification, valuation assurance or investment approval. | Content guardrail |
| C14 | Transaction lookup privacy | Public Transaction ID copy is limited to approved public attributes and excludes investor identity, KYC documents, contact details, bank details and private account information. | Required privacy boundary; final public field list needs approval |
| C15 | Returns, fees and eligibility | Do not publish yield, distribution frequency, fees, minimum investment, returns, holding period, exit terms or investor eligibility until supported by approved records and legal/product input. | [CLIENT INPUT REQUIRED] |
| C16 | Stage 06 readiness | Page-level content framework is complete for the approved sitemap; legal and commercial pages remain blocked from publication pending client and counsel input. | Draft complete; launch copy not yet fully approved |

## 12. Change log

| Date | Change |
|---|---|
| 17 Dec 2026 | Added Stage 06 content strategy, page copy, interface microcopy, SEO metadata, content inventory and client-input requirements. |


## 13. Stage 07 UX wireframe decisions

| ID | Decision / item | Record | Status |
|---|---|---|---|
| UX10 | Wireframe source of truth | Stage 07 wireframes follow Stage 05 Revision 2 and Stage 06 copy. The earlier enquiry-only architecture remains superseded. | Confirmed by project history |
| UX11 | Wireframe delivery format | Use editable Markdown with text wireframes, route-level structure, interaction tables and responsive/state specifications. This is the format chosen for Stage 07; no high-fidelity Figma/HTML prototype was created. | Completed |
| UX12 | Owner-facing step 6 terminology | Label the wizard step “Investment / Allocation Details” until Renxt confirms tokenization as the correct legal/product term. | Reversible wording recommendation |
| UX13 | Mobile tables | Prefer labelled record cards on small screens; avoid compressed wide tables. | UX recommendation |
| UX14 | Investment confirmation | Show legal interest, price/amount/units, fees, risks and disclosures before confirmation; only authoritative transaction outcomes may produce pending/success/failure states. | UX requirement; underlying rules pending |
| UX15 | Admin decisions | Approve for publication, Request Changes and Reject are deliberate actions with confirmation; change/reject require explanation and permission. | UX requirement; exact role policy pending |
| UX16 | Public transaction privacy | Keep personal identity, KYC, contact, bank and private account data out of the public lookup. | UX privacy boundary; final public field list needs approval |

## 14. Change log

| Date | Change |
|---|---|
| 17 Dec 2026 | Added Stage 07 low-fidelity wireframes, responsive behavior, interactions, state inventory and accessibility requirements. |


## 15. Stage 08 UI design decisions and delivery status

| ID | Decision / item | Record | Status |
|---|---|---|---|
| UI17 | UI visual direction | Translate Territory A — Clarity before commitment — into one restrained editorial, architectural and information-first website system. Keep the property, evidence, source/date and status hierarchy ahead of decoration. | Working Stage 08 direction; follows approved Stage 03/04 |
| UI18 | Figma design file | Create one Figma file, “Renxt — High-Fidelity UI & Design System”, with three pages to fit the current Starter plan limit: Foundations & Components, Public & Investor, Owner & Admin. | Created; file: https://www.figma.com/design/jRRMn5qB7BB1eb2ZaMiHlH |
| UI19 | Foundations | Create 31 editable variables across colour, spacing and radius collections, 10 Inter text styles and a reusable starter component set for buttons, status tags, text fields and property listing cards. | Saved and foundations specimen visually inspected |
| UI20 | Figma typeface fallback | Inter Display was not present in the available Figma font catalogue. Use Inter consistently for the editable Figma type styles; keep the approved master SVG wordmark unchanged. | Environment limitation; actual website font setup remains per Stage 04 |
| UI21 | Public / investor frames | Save 11 editable high-fidelity frames: desktop and mobile home; desktop marketplace, property detail, investment review, How It Works, Trust, Transaction verification, supporting public templates, and desktop/mobile investor portfolio. | Saved; full frame-by-frame visual QA remains |
| UI22 | Property and transaction content | Keep unknown property, pricing, legal, investment and transaction values dynamic or marked [CLIENT INPUT REQUIRED]. Use explicit client-image slots; do not represent stock or demo imagery/data as Renxt inventory. | Required content/design guardrail |
| UI23 | Owner/Admin high-fidelity coverage | 27 standalone SVG vector artboards were added under design/stage-08/ to extend public/account, investor, Owner/Agent and Admin/Reviewer coverage after Figma MCP access was blocked. These are editable vectors in GitHub, not imported Figma pages. | Partial coverage saved; route/state and rendered QA remain |
| UI24 | Tablet and route coverage | Selected tablet/mobile SVGs and further account/investor/public route artboards were saved. Remaining routes, per-step wizard screens and dedicated settings/detail states are listed in docs/08-ui-design-system.md. | Partial; not complete |
| UI25 | Figma tool-limit fallback | Keep the original Figma design file intact. Save additional screens as standalone SVG artboards in the repository rather than claiming the blocked Figma writes succeeded. SVGs are source masters and can be imported later. | Implemented; Figma Starter MCP cap remains active |
| UI26 | SVG validation | Read back all 27 standalone SVG artboards and check root tags, balanced element nesting and viewport dimensions. This is structural validation only; it is not rendered visual QA. | Structural checks passed; visual inspection outstanding |
| UI31 | SVG source-level layout bounds audit | All 39 SVG files were read back and checked for negative-size/out-of-viewport rectangles and approximate text extents. Four defects were corrected in the tablet owner dashboard, tablet property wizard, mobile marketplace and mobile investment atlas; the post-fix scan found no remaining geometry/text-bound flags. | Source-level bounds scan passed; rendered visual QA not completed |

| UI27 | Supplemental route SVG atlases | Nine composite route SVG source files were added under `design/stage-08/`, containing 33 separately grouped editable screen views across account states, all owner wizard steps, investor Portfolio gate/Settings, owner verification, Owner/Admin route details, review dialogs and mobile routes. These are repository SVG sources, not Figma imports. | Saved to GitHub; rendered QA outstanding |
| UI28 | Wizard step coverage | The five missing owner wizard layouts (Steps 1, 3, 4, 5 and 7) were added in `owner-wizard-steps-atlas.svg`; existing standalone artboards cover Steps 2 and 6. Field-level validation, upload, save, confirmation and error states remain incomplete. | Seven step designs represented; state coverage incomplete |
| UI29 | New mobile route coverage | A mobile atlas was added for property detail, investment review, owner changes-requested status and investor transaction/distribution/document views. | Saved to GitHub; rendered QA outstanding |
| UI30 | SVG atlas validation | The six initial route atlases were read back and structurally checked for SVG root, explicit dimensions, balanced XML element nesting and absence of image/foreignObject flattening. The three subsequent route atlases and three state boards passed the same structural/source-bounds checks. | Structural checks passed; no rendered visual QA |
| UI32 | Owner/Admin route-specific detail views | Added Owner property detail/status, Submission history, Edit submission/resubmission, Activity and Account Settings. Added Admin Owner profile, SPV details, Property review, Investment record detail and Property role assignment, with distinct Approve/Request changes/Reject dialog patterns. Saved in three composite SVG atlases. | Saved to GitHub; structural/source bounds checks passed; rendered QA outstanding |
| UI33 | Mobile Owner/Admin record coverage | Added mobile Owner property status, submission history, Admin Owner detail and Admin investment record detail views. | Saved to GitHub; structural/source bounds checks passed; rendered QA outstanding |
| UI34 | Reusable control-state specimens | Added an editable SVG board for primary/secondary/destructive/disabled/focus buttons, text field states, text-labelled status badges and document upload states. | Saved to GitHub; structural/source bounds checks passed; rendered QA outstanding |
| UI35 | Workflow feedback-state specimens | Added an editable SVG board for marketplace loading/empty/error, owner submission status, save-draft feedback and investment processing/pending/failed states. Success remains authoritative-record driven. | Saved to GitHub; structural/source bounds checks passed; rendered QA outstanding |
| UI36 | Public Transaction ID lookup-state specimens | Added an editable SVG board for initial, loading, found/confirmed, pending, failed, reversed/cancelled, not found, restricted and unavailable states, preserving the public/private data boundary. | Saved to GitHub; structural/source bounds checks passed; rendered QA outstanding |
| W08 | Stage 08 result | Stage 08 remains partially delivered. Figma foundations and 11 initial Public/Investor frames remain saved; 27 standalone SVG artboards, nine route atlases (33 grouped screens) and three component/workflow state boards (49 specimens) extend account, investor, Owner/Agent, Admin/Reviewer and mobile coverage. All 39 SVGs now pass structural and source-level bounds checks after four layout fixes. Figma import, final permission/component variants and rendered visual QA remain outstanding. | In progress; acceptance not passed |

### Stage 08 change log

| Date | Change |
|---|---|
| 17 Dec 2026 | Created the Renxt Figma design file, foundations variables/styles/components and initial Public/Investor high-fidelity frames. |
| 17 Dec 2026 | Recorded the Figma Starter three-page limit and MCP call cap; documented outstanding Owner/Admin, tablet and visual-QA work. |
| 17 Dec 2026 | Added docs/08-ui-design-system.md as a partial Stage 08 design-system specification and delivery checklist. |
| 17 Dec 2026 | Added 27 standalone editable SVG screen artboards under design/stage-08/ to extend account, investor, Owner/Agent, Admin/Reviewer, mobile and tablet coverage. |
| 17 Dec 2026 | Read back all 27 standalone SVG artboards and confirmed valid SVG roots, balanced tags and explicit viewport dimensions; rendered visual QA remains outstanding. |
| 17 Dec 2026 | Scanned the initial 33 SVG files for source-level viewport bounds and approximate text extents; fixed four tablet/mobile layout issues and confirmed no remaining bounds flags. Rendered visual QA remains outstanding. |
| 17 Dec 2026 | Re-read the expanded 39-file SVG set, including the Owner/Admin route atlases and 49 component/workflow state specimens; source-level geometry and text-bound checks found no new flags. |
| 17 Dec 2026 | Added six initial composite SVG atlases containing 18 grouped account, wizard, investor, owner/admin and mobile screen views; all six files passed structural read-back checks. |
| 17 Dec 2026 | Added three additional route atlases containing 15 grouped Owner/Admin detail, review-dialog and mobile record views; all three passed structural/source bounds checks. |
| 17 Dec 2026 | Added three component/workflow state boards containing 49 specimens for controls, workflow feedback and public Transaction ID lookup; all passed structural/source bounds checks. |



## 16. Stage 09 motion and interaction decisions

| ID | Decision | Record | Status |
|---|---|---|---|
| M01 | Motion direction | Use restrained, functional motion that supports navigation, disclosure and feedback. Keep the property, evidence, legal/investment information and transaction record ahead of decoration. | Specified in docs/09-motion-specification.md |
| M02 | Motion tokens | Use a shared 0/100/140/180/220/280 ms duration scale, two controlled easing curves, 4/12/16 px maximum movement and no default stagger. | Specified; reserved for Stage 11 implementation |
| M03 | Reduced motion | Respect the system reduced-motion preference. Remove non-essential transitions while retaining state text, focus, validation and status announcements. | Specified; implementation and browser QA outstanding |
| M04 | High-consequence feedback | Do not animate or optimistically show investment, transaction, listing approval/publication, reviewer decision or role-change success before an authoritative response. | Required interaction guardrail |
| W09 | Stage 09 result | Motion and interaction specification is complete in docs/09-motion-specification.md. It includes 19 interaction patterns, motion tokens, interruption behavior, keyboard/touch parity and reduced-motion rules. No frontend code or animation dependency was added. Stage 08 remains partially delivered; its Figma import and rendered visual QA are deferred. | Complete — specification only |

### Stage 09 change log

| Date | Change |
|---|---|
| 17 Dec 2026 | Created the Stage 09 motion and interaction specification from the approved brand, UX, design-system and state inventories. |
| 17 Dec 2026 | Recorded the shared motion scale, 19 interaction patterns, reduced-motion behavior and the no-optimistic-success rule for high-consequence actions. |


## 17. Stage 10 technical architecture and build decisions

| ID | Decision | Record | Status |
|---|---|---|---|
| T01 | Current repository architecture | Live main branch inspection found no application framework, package manifest, lockfile, route tree, TypeScript configuration or deployment setup. Existing documentation, brand assets and design sources are to be preserved. | Verified 17 Dec 2026; recorded in docs/10-technical-architecture.md |
| T02 | Frontend stack recommendation | Use one Next.js App Router application with React, TypeScript, npm and custom CSS tokens/CSS Modules. Separate public, account, investor, owner/agent and admin route layouts. | Recommended for Stage 11; no implementation or approval-sensitive installation performed |
| T03 | Styling/dependency restraint | Reuse public/brand/renxt-tokens.css, approved SVG logo assets and Stage 08 visual references. Prefer native CSS motion, native forms and small custom components; no Tailwind, UI kit, animation library, CMS or global-state library is required initially. | Recommended |
| T04 | Frontend-only data boundary | Use local component state only for preview interactions. No real APIs, backend, database, authentication, file storage, payment, wallet, KYC or blockchain integration is in scope. No fabricated property/investor/transaction fixtures. | Required scope boundary |
| T05 | Preview-mode truthfulness | Role workspaces may be navigable for a client demonstration, but must be labelled preview-only. Login, upload, listing submission, admin decisions, investment and transaction lookup must not claim a real successful outcome. | Required UX guardrail |
| T06 | Hosting and commercial plan | Vercel Pro is the preferred managed Next.js route if the client approves a commercial deployment and cost. Vercel Hobby is restricted to non-commercial personal use. Pricing was checked on 17 Dec 2026: Pro is listed at US$20/month with monthly usage credit; taxes and excess usage may apply. | Recommendation only; no account or paid plan created |
| W10 | Stage 10 result | Technical architecture and build plan complete in docs/10-technical-architecture.md. Includes stack trade-offs, folder/route/component model, frontend data boundaries, SEO/accessibility/privacy, hosting cost, proposed dependencies and two-day implementation priorities. No application code or services were created. | Complete — plan only |

### Stage 10 change log

| Date | Change |
|---|---|
| 17 Dec 2026 | Inspected the live repository, confirmed no application framework/package setup and documented the Next.js App Router frontend recommendation. |
| 17 Dec 2026 | Added route, component, view-model, preview-mode, SEO, accessibility, privacy, hosting/cost and implementation milestone guidance. |
| 17 Dec 2026 | Verified the exact Stage 11 prompt file: docs/prompts/11_WEBSITE_IMPLEMENTATION.md. |


## 18. Stage 11 frontend implementation decisions

| ID | Decision | Record | Status |
|---|---|---|---|
| I01 | Application foundation | Created the first Next.js App Router, React and TypeScript application using custom CSS and the existing Renxt brand tokens. The existing docs/, public/brand/ and design/ source files are preserved. | Implemented in the repository |
| I02 | Public preview boundary | Public pages, property detail and investment templates are navigable, but no real property inventory, pricing, valuation, returns, fees, legal terms or property photography is fabricated. | Required preview constraint |
| I03 | Workspace coverage | Investor, owner/agent and Renxt admin route shells and page templates are implemented. Workspace links are visual preview navigation only and are not authentication or authorization. | Implemented in the repository |
| I04 | Owner wizard | Added a seven-step, locally interactive property wizard using provisional Stage 06 candidate fields. It does not autosave, upload, submit or assert unapproved validation rules. | Implemented as preview only |
| I05 | Transaction lookup | Added a public Transaction ID form and result template. No lookup request occurs; the UI does not claim that an ID exists, is verified or settled. | Implemented as disconnected preview |
| I06 | Account forms | Login, registration and recovery pages show the account form layout and explicitly state that no account service is connected. Do not enter real credentials. | Implemented as preview only |
| I07 | Private-route metadata | Account and workspace areas are noindex; robots disallows portal/account routes. Public sitemap URLs are emitted only after NEXT_PUBLIC_SITE_URL is configured. | Implemented in source; domain not supplied |
| I08 | Motion and responsive foundation | Applied the Stage 09 reduced-motion baseline, restrained transitions, responsive route shells, keyboard-operable controls and active workspace navigation. | Implemented in source; rendered/browser QA pending |
| I09 | Dependency discipline | Added only Next.js, React, TypeScript, ESLint and type packages. No UI kit, animation dependency, backend, analytics, CMS or integration SDK was added. | Implemented; npm lockfile still needs generation |
| I10 | Build checks | GitHub Actions run 49998698752 on commit ee4358ec555cd14207445274661ce311dcaefcb8 passed npm install, lint, production build and TypeScript check using Node 22.18.0 / npm 10.9.3. The dependency audit reported zero vulnerabilities. | Verified 17 Dec 2026; browser/accessibility QA remains pending |
| W11 | Stage 11 result | Frontend application source, public/account/workspace route templates, preview interactions, setup README and docs/11-implementation-notes.md are committed. GitHub Actions install, lint, production build and type-check passed in run 49998698752. Browser rendering, visual/responsive review, accessibility audit and end-to-end interaction QA remain incomplete. | Partially delivered — CI verified; Stage 12 QA pending |

### Stage 11 change log

| Date | Change |
|---|---|
| 17 Dec 2026 | Scaffolded the Next.js App Router, React and TypeScript frontend in the existing documentation/design repository. |
| 17 Dec 2026 | Added public marketplace, property/investment templates, transaction lookup, account entry, investor/owner/admin workspace templates and the local seven-step owner wizard. |
| 17 Dec 2026 | Added preview-mode boundaries, responsive CSS, reduced-motion handling, SEO/private-route metadata, README setup instructions and a GitHub Actions checks workflow. |
| 17 Dec 2026 | Recorded that local install/build and browser QA could not be verified; added docs/11-implementation-notes.md with implementation coverage and known limitations. |
| 17 Dec 2026 | GitHub Actions run 49998698752 passed install, lint, production build and type-check on commit 86fb7e12fc855117856e26e675486ea71bcd62d7. Updated implementation notes, README and handoff; browser, visual and accessibility QA remain for Stage 12. |

## 19. Stage 12 QA, accessibility and deployment findings

| ID | Decision / finding | Record | Status |
|---|---|---|---|
| Q01 | Deployed staging URL | The project owner supplied https://v1-171226stage.vercel.app/ for deployed QA. Treat it as a staging preview, not the canonical production domain. | Supplied 17 Dec 2026 |
| Q02 | Automated route QA | Playwright/Chromium tested 52 public, account, investor, owner/agent and admin routes. All returned HTTP 200 with title and H1; no uncaught page errors were recorded. | Passed in run 50001037051 |
| Q03 | Preview interaction safeguards | Mobile menu Escape/focus behavior passed. Transaction lookup and login did not submit data; the owner wizard did not submit. The tested interactions issued zero POST requests. | Passed in run 50001037051 |
| Q04 | Responsive baseline | Ten representative pages had no horizontal overflow at 390px. Expanded checks at 320px and 768px and same-origin link crawl were added to the runner; five selected routes at each responsive width passed and 38 sampled same-origin links resolved in run 50003313276. | 390px passed; expanded run 50002419079 pending at report preparation |
| Q05 | Accessibility contrast | axe reported serious color-contrast issues in small hero/footer/workspace labels across representative public and workspace pages. A correction to #53645a was committed in src/app/globals.css. | Fixed in source; Vercel URL still serves prior colour values |
| Q06 | QA acceptance logic | The browser QA runner was changed to fail on any axe violation, rather than only critical violations. It also waits for the expected updated CSS to appear on the staging URL before accepting the deployment. | Implemented in scripts/qa/deployed-browser.mjs |
| Q07 | Visual and anti-slop review | Selected desktop/mobile screenshots were inspected. Targeted generic phrase searches found no hits for the common phrases specified in the audit. No redesign changes were justified by the sample review. | Sample review complete; not a full Figma comparison |
| Q08 | SEO baseline | robots.txt and sitemap.xml returned HTTP 200. The sitemap depends on the approved NEXT_PUBLIC_SITE_URL; canonical domain, complete sitemap contents, Open Graph, structured data and full performance review remain outstanding. | Partial |
| Q09 | Privacy/security boundary | Tested preview interactions issued no POST requests. Targeted code searches found no local/session storage, fetch/axios submission path or common analytics SDK references. | Targeted checks only; not a penetration test |
| W12 | Stage 12 result | QA evidence, issue log and screenshot/report artifact are recorded in docs/11-qa-and-test-report.md. Run 50003313276 passed 52 routes, 320/390/768px samples, 38 internal links and preview safeguards. Strict axe found six serious contrast violations (zero critical); the source colour fix is committed but the Vercel staging URL still serves old values. Manual keyboard/screen-reader/zoom, full SEO and performance checks remain open. | Partially delivered — Vercel redeploy and manual checks required; do not sign off production readiness |

### Stage 12 change log

| Date | Change |
|---|---|
| 17 Dec 2026 | Added a deployed Playwright/Chromium QA workflow and checked 52 deployed routes, representative preview interactions, 390px mobile behavior and axe accessibility. |
| 17 Dec 2026 | Identified serious colour-contrast findings in small muted labels. Committed darker secondary colours to the source; the supplied Vercel URL continued to serve previous values during the no-cache deployment check. |
| 17 Dec 2026 | Tightened the test runner to fail on any axe violation; added 320px/768px responsive checks, internal-link crawling and a check for the expected deployed CSS. |
| 17 Dec 2026 | Created docs/11-qa-and-test-report.md and updated the implementation notes/README with the deployed QA status and blockers. |



## 20. Homepage investor-trust presentation refinement — 17 December 2026

| ID | Decision | Record | Status |
|---|---|---|---|
| H01 | Homepage purpose | Lead with the property marketplace and a clear investor review path; do not use a blank/disconnected data panel as the main hero visual. | Implemented on feature branch |
| H02 | Visual treatment | Use an original architectural line illustration in the approved Renxt palette. Label it as illustrative, not as a live property asset. | Implemented on feature branch |
| H03 | Investor information hierarchy | Put the property, legal interest, numbers and exit conditions in an easy-to-scan review sequence. This is a due-diligence checklist, not evidence that Renxt currently publishes every field. | Implemented on feature branch |
| H04 | Marketplace process | Present submission, Renxt review, publication and investor review as separate steps. Keep the publication-approval limitation visible. | Implemented on feature branch |
| H05 | Web and mobile | Present distinct web and mobile access routes. Do not fabricate app screenshots, store badges or store links. The web sign-in is a preview; mobile app links are awaiting client input. | Implemented on feature branch; URLs outstanding |
| H06 | Cross-category experience references | Review Groww, CoinDCX and Zerodha Kite as product/UX references only. Take information hierarchy, separate trust/security/education destinations, unified device access and contextual risk cues as principles; do not copy claims, branding or asset-specific practices. See new Section 13 in docs/02-research-and-competitors.md. | Recorded |
| H07 | Reference PDF | Use the six-page PRYPCO Mint PDF supplied by the client for information architecture observations (app routes, journey/process, marketplace explanation, FAQs and policy footer); do not copy crypto/token styling or unverified Dubai/legal claims. | Recorded |
| H08 | Branch safety | Make the homepage changes on feature/homepage-investor-trust-refresh; leave main unchanged until review/approval. | Branch created |
| H09 | No new packages | Do not install additional npm dependencies or irrelevant Figma/Adobe skills for this Next.js source change. The available skill catalogue was inspected (67 entries); none of the plugin-specific skills were required for the code edits. | Followed |

### Still required from the client

- Confirm operating entity and property jurisdictions.
- Confirm the actual investor instrument, title holder, investor rights and applicable regulatory status.
- Confirm live/pre-launch status and target investor eligibility.
- Provide approved property imagery and supporting property data/documents.
- Provide official web application URL and Android/iOS app-store links, with supported platforms.
- Confirm fees, minimum investment, distribution model, holding/transfer/exit terms and counsel-approved disclosures.

These inputs remain necessary before the homepage can be converted from an honest frontend preview into a live investment acquisition experience.


## 21. Section-by-section product design and agent skill setup — 18 December 2026

| ID | Decision | Record | Status |
|---|---|---|---|
| S01 | Working branch | Use `stage` for direct user-authorized edits. | Adopted |
| S02 | Design sequencing | Work one page and one section at a time. Do not proceed until the user has reviewed and selected the current section. | Adopted |
| S03 | Hero variants | Compare structure-led Asset first, Investor brief, and Marketplace first options through `?__variant=`. | Implemented |
| S04 | Default behavior | The existing homepage defaults to Asset first; the other variants are review-only and selected by query parameter. | Implemented |
| S05 | Variant interactions | Investor Brief uses four topic tabs; Marketplace First uses property-type tabs. Their content is educational UI copy, not live listing data. | Implemented |
| S06 | Skill source | Install the 17 skill instructions from jakubkrehel/skills under `.agents/skills/` and preserve source attribution. | Implemented |
| S07 | Competitor assets | Keep screenshot previews and sources under `competitors/references.md`. Local full-page screenshots are deferred because browser capture and direct image file download are unavailable in this environment. | Partial |
| S08 | Deployment truth | The user's Vercel URL could not be browser-inspected in this environment. Do not claim it was visually checked. | Open |
| S09 | UpSkill history limitation | No complete local session transcript store is exposed; the full required upskill evidence count cannot be computed. | Open |

### Next approval gate

Review the three hero directions before the next homepage section is changed. No later homepage section is approved by this work.


## 22. One-shot website implementation reconciliation — 18 December 2026

| ID | Decision | Record | Status |
|---|---|---|---|
| O01 | Repository | Continue in `rmcool26/171226-v1-renxt`, branch `stage`; preserve the Next.js application and approved assets. | Adopted |
| O02 | Scope | The uploaded one-shot brief requests end-to-end implementation and handoff. It supersedes the earlier hero-only stop point for this assignment. | Adopted for this request |
| O03 | Homepage visual | Keep Marketplace Discovery as the public default. The category switcher is explanatory; its original line art is illustrative and not a real listing. | Selected |
| O04 | Mobile wording | Do not state that a mobile app is available until official availability, supported devices and store links are supplied. | Corrected |
| O05 | SEO metadata | Add Open Graph and Twitter summary metadata, but no canonical URL or social image until the canonical domain and approved image are supplied. | Implemented |
| O06 | Deployment | Do not promote the stage alias to production, change DNS or disable Vercel SSO. | Not authorised |
| O07 | Preview boundary | Keep authentication, property inventory, submissions, admin decisions, investment/payment and Transaction ID verification disconnected and clearly labelled. | Preserved |
| O08 | Research handoff | Added summary/crosswalk documents based on existing Stage 00–12 sources; no new interviews or unverified legal research are claimed. | Implemented |
| O09 | Reference screenshot | `references/renxt-homepage-reference.webp` is absent from the repository and task upload. Document the dependency; do not substitute unrelated imagery. | Open |

See `docs/company-discovery.md`, `docs/legal-and-claims-register.md` and `docs/deployment-handoff.md` for the complete client/legal inputs required before launch.


---

## 23. Editorial Asset Canvas + Marketplace Discovery homepage hero — 19 December 2026

| ID | Decision | Record | Status |
|---|---|---|---|
| H10 | Approved homepage hero | User approved the uploaded full-size concept: editorial serif-led message at left, architectural visual with three overlapping property/investment/documents cards at right, marketplace discovery and a Discover / Understand / Review sequence. | Approved 19 Dec 2026 |
| H11 | Hero headline and actions | Use “See the property. Understand the investment.” with “Go beyond the listing”, Explore properties and How it works. Preserve the existing global site navigation. | Implemented |
| H12 | Evidence-card interaction | The Property / Your Interest / The Documents cards are selectable buttons. Selection updates the active card and explanatory copy; no unverified property data is shown. | Implemented |
| H13 | Marketplace handoff | Hero search carries a query to `/properties?q=...`; Residential, Hospitality and Commercial links carry `type` to the marketplace route. The destination echoes the selection and states that live search/inventory are not connected. | Implemented — handoff only, not live search |
| H14 | Illustrative photo | The hero uses an Unsplash architectural photo for visual demonstration. It is not a Renxt property listing or a client-owned asset; use approved client photography for production where required. | Implemented — illustrative only |
| H15 | Homepage scope boundary | Change the hero only. Keep the global site header/navigation and all homepage sections below the hero unchanged. The marketplace route may show the query/type selection and the honest disconnected-inventory notice. | Preserved |
| H16 | Implementation verification | Frontend CI run 50471576036 and Chromium hero QA run 50471576070 passed. Chromium coverage: 16/16 state/theme/canvas combinations, 18 viewport widths, six interaction/accessibility-related checks, zero failures and zero browser errors. Contrast checks passed for sampled heading/body/CTA pairs in light and dark theme. | Verified 19 Dec 2026 |
| H17 | Deployment truth | The Vercel status check reported success for commit `acf45df21274fdf32b66260a6ff27c51cbcada5c`. Do not claim an authenticated manual visual review of the external stage alias or production promotion. | Vercel check green; production not promoted |
| H18 | Mobile disclaimer visibility | The illustrative-property/not-a-live-listing caption must remain visible above the layered evidence cards on narrow screens. A Chromium assertion covers the mobile layout. | Implemented and verified in run 50472039486 |

The hero is a frontend-only preview. No live listing feed, property search service, legal instrument, investor account, investment/payment flow or transaction verification was connected.




---

## 24. Reference-fidelity hero refinement and full homepage review — 19 December 2026

| ID | Decision | Record | Status |
|---|---|---|---|
| H19 | Editorial image plane | The architectural photo must read as a distinct tilted front plane, with offset backing sheets visible behind it; flat wide image treatment was rejected. | Implemented on stage |
| H20 | Evidence-card spacing | Keep three selectable Property / Interest / Documents cards, but increase their separation and reduce visual weight so the photograph remains the lead visual. | Implemented and browser-tested |
| H21 | Hero visual system | Use approved Renxt Paper/Chalk/Sage/Ink/Muted Green/Pine/Clay/Border tokens, 3–4px control/card radii and restrained elevation. Remove extra frame-corner decoration. | Implemented |
| H22 | Full homepage hierarchy | Preserve the existing content sequence below the hero after a complete desktop/mobile review; it provides a coherent path through due diligence, publication, access, transaction lookup, trust and owner submission. | Reviewed and preserved |
| H23 | Responsive composition | Stack the hero below 1100px rather than forcing the layered cards into a narrow desktop split. Keep mobile scrollable and the three slide choices readable. | Implemented; Chromium-tested |
| H24 | Product and brand integrity | Retain the official SVG wordmark and currently supported Residential, Commercial and Hospitality categories. Do not add Industrial/Land without product/route support. | Preserved |

Verification: source commit b3036fdbc7339bf80dcc3721213a0075897e5bb1; frontend CI run 50493890899 and Chromium full-homepage/hero QA run 50493890961 passed. The production/marketplace limitations documented under H13–H18 remain in force.


---

## 25. Full Editorial Marketplace homepage implementation — 19 December 2026

| ID | Decision | Record | Status |
|---|---|---|---|
| H25 | Complete homepage scope | Implement the user-approved full-page concept, not another hero-only patch. Preserve the agreed order: hero, property discovery, information to review, process, transaction lookup, investor/owner paths, FAQs, closing CTA and footer. | Implemented on stage |
| H26 | First-time visitor journey | Guide visitors through Discover → Understand → Process → Verify → Choose a route. Keep one main purpose per section and avoid repeating interchangeable card grids. | Implemented |
| H27 | Property discovery | Provide three image-led categories: Residential, Commercial and Hospitality, with direct type handoff to the existing /properties route. | Implemented; live inventory/search disconnected |
| H28 | Investment information | Explain the property, legal interest, numbers, documents and exit as four separate due-diligence topics with source/date guidance. | Implemented |
| H29 | Process explanation | Show Submit → Review → Publish → Explore as four distinct stages; preserve the distinction between publication approval and legal/investment verification. | Implemented |
| H30 | Transaction lookup | Place the existing local-only TransactionLookupForm in the homepage flow; never imply that an ID was queried or verified. | Implemented; service disconnected |
| H31 | Audience routes and FAQs | Provide separate investor and owner/agent entry points, four native FAQ disclosures and a link to the full FAQ route. | Implemented |
| H32 | Full-page visual rhythm | Use category photography, asymmetric architecture/evidence storytelling, a process timeline, a transaction panel, split audience paths with FAQ and a closing CTA. Do not reuse the same card composition in every section. | Implemented |
| H33 | Responsive art containment | Keep the rotated hero orbit, property-plan layers and closing CTA artwork within their section boundaries; document width must not exceed the viewport. | Corrected and browser-tested |
| H34 | Preview truth | Property imagery is illustrative; inventory/search, authentication, upload, payment/investment and authoritative Transaction ID lookup remain disconnected. Do not invent property or investment facts. | Preserved |
| H35 | Production boundary | Implement and verify on stage only. No production promotion or live-service integration without a separate instruction. | Preserved |

Verification on code commit c39c4f5f48abeaf5a3783434dce22d63b4175d74: Frontend CI run 50516418650 and Chromium homepage/hero QA run 50516418685 passed. Coverage: 16 hero variants, 21 hero viewport widths, 13 full-homepage widths and 13 interaction/accessibility checks; zero failures, browser errors or failed image assets. See docs/11-implementation-notes.md Section 10.3 and docs/11-qa-and-test-report.md Section 17.


## 7. UAE launch and contractual-interest direction — 21 December 2026

| ID | Item | Current record | Status |
|---|---|---|---|
| C10 | Launch market | UAE. | Confirmed by client, 21 Dec 2026. |
| C11 | Token model category | Contractual. Client identifies PRYPCO Mint as a same-model product reference. | Confirmed category only; exact instrument and rights pending. |
| C12 | Audience priority | Investors interested in tokenized property are primary; owners/agents are secondary. | Confirmed by client, 21 Dec 2026. |
| A01 | Working token explanation | A token is a digital record of an investor's contractual interest in a property-linked investment; the investment agreement defines rights and obligations. Do not describe it as a registered property share or direct title ownership. | Approved working UX language; not legal classification. |
| R07 | PRYPCO Mint reference boundary | Use its investor journey and information hierarchy as UX inspiration. Its published direct-property-ownership/DLD registration claims are specific to its own model and must not be reused as Renxt claims. | Observed reference boundary. |
| P01 | Public navigation | Investor-first: Explore properties, How it works, Understand the investment, Learn/FAQs, About, Sign in; Explore properties is primary CTA; List a property is secondary. | Approved to proceed as UX architecture. |
| P02 | Homepage sequence | Investor-led hero; discovery; contractual-interest explanation; opportunity evaluation; investment process; documents/risks; investor workspace preview; transaction records; FAQs/final CTA; secondary owner/agent route. | Approved to proceed as structural direction; visual design approval remains separate. |
| L11 | Exact contractual instrument and parties | Issuer/obligor, legal instrument, rights against issuer/entity, governing law and investor remedies not supplied. | [CLIENT INPUT REQUIRED] / UAE-qualified legal review. |
| L12 | Economic rights | Rental/income entitlement, sale proceeds, deductions, fees, payment waterfall, term, redemption/exit and transferability not supplied. | [CLIENT INPUT REQUIRED] / legal and commercial confirmation. |
| L13 | Custody and record | Token issuance, register, custody, ledger/network, reconciliation and authoritative transaction source not supplied. | [CLIENT INPUT REQUIRED]. |
| L14 | UAE regulatory and eligibility | Licensing/authorisation, offering restrictions, eligible investor categories, residency and marketing limitations not supplied or verified. | [CLIENT INPUT REQUIRED] / UAE-qualified legal review. |

The UAE and contractual category are client-confirmed. The working token explanation and sitemap do not determine legal classification, create investor rights or establish regulatory approval. Do not publish legal or financial claims until supported by Renxt's own agreements and qualified review.


---

## 6. User-confirmed product-model update — 21 December 2026

| ID | Decision | Record | Status |
|---|---|---|---|
| C10 | Launch market | UAE. | Confirmed by user. |
| C11 | PRYPCO Mint model equivalence | User explicitly confirmed Renxt uses the same underlying legal structure, ownership rights, regulated entity, licence arrangements and operational providers as PRYPCO Mint. | User-confirmed project requirement; exact Renxt/PRYPCO entity relationship and legal wording still require agreement mapping/counsel sign-off before publication. |
| C12 | Ownership/token model | Latest clarification supersedes the earlier contractual-interest-only wording. Prototype around PRYPCO Mint's published model: direct proportional fractional property ownership registered with DLD, with tokenisation as the digital record/infrastructure layer. | Confirmed as intended product model by user; do not publish provider/licence claims until Renxt's agreements and approved wording are mapped. |
| D08 | Design system | Retain Stage 04 brand palette and Inter/Inter Display; lock 12-column desktop grid, 1240px content width, 4px spacing base, restrained 3–8px radii and financial-product information patterns. | Approved to use as concept baseline. |
| D09 | Full-page prototypes | Compare three complete standalone HTML concepts before selecting and implementing the homepage. | User-directed and underway. |

### 6.1 PRYPCO reference evidence reviewed 21 December 2026

- PRYPCO Mint terms: https://prypco.com/mint/terms-and-conditions
- Third-party providers: https://prypco.com/mint/third-party-providers
- Broker-dealer disclosure: https://prypco.com/mint/broker-dealer-disclosure
- VA standards: https://prypco.com/mint/virtual-asset-standards
- Complaints policy: https://prypco.com/mint/complaint-handling-policy

The PRYPCO Mint terms state that investors directly own proportional property interests registered with DLD and describe the tokenized ownership record. The reference documents name specific regulated and operational entities. Those published facts describe PRYPCO Mint. Renxt's confirmed equivalence is a client instruction; final copy must reflect the actual Renxt contractual relationship and not imply that PRYPCO's licence is a separate Renxt licence or that a regulator endorses investment outcomes.
