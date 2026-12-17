# Renxt — Technical Architecture and Build Plan

**Stage:** 10 — Technical architecture and build plan  
**Status:** **Complete — recommendation and build plan only**  
**Prepared:** 17 December 2026  
**Repository:** https://github.com/rmcool26/171226-v1-renxt  
**Branch inspected:** main  
**Approved brand direction:** Territory A — Clarity before commitment  
**Brand line:** “Know the asset. Understand the interest.”  
**Source of truth:** docs/AGENTS.md, docs/00-project-context.md, docs/02-research-and-competitors.md, docs/03-brand-strategy.md, docs/04-brand-guidelines.md, docs/05-sitemap-and-ux-architecture.md, docs/06-content-strategy-and-copy.md, docs/07-ux-wireframes-and-states.md, docs/08-ui-design-system.md and docs/09-motion-specification.md

---

## 1. Executive recommendation

Build Renxt as a **frontend-only Next.js application using the App Router, React and TypeScript**, with a custom CSS design system based on the approved Renxt tokens. Use one application with separate public, account, investor, owner/agent and admin route layouts. Host a commercial preview/production deployment on Vercel Pro only after the client approves the cost and account ownership.

This recommendation is based on the actual product scope: a public property marketplace and content-led pages sit alongside several role-based portal experiences, dynamic property/transaction URLs, complex forms, record tables and responsive review workflows. One route/layout system is preferable to several disconnected microsites.

The immediate client delivery should be a **navigable frontend demonstration**, not a claimed live investment platform. Since backend work is explicitly out of scope and no authoritative data/services or business rules have been supplied, the UI must be honest about its preview-only state. It may demonstrate page navigation, field validation, menus, filters, wizard progression and dialogs using local interaction state. It must not claim that an account was authenticated, a file was uploaded, a listing was submitted, an admin decision was saved, an investment was placed or a Transaction ID was verified.

**No application code, dependencies, hosting project, paid service or deployment was created in Stage 10.** This document is the build plan for Stage 11.

## 2. Repository and implementation constraints

### 2.1 Current repository audit

The live GitHub repository was inspected on 17 December 2026. Its default branch is main.

- Repository: rmcool26/171226-v1-renxt.
- Repository metadata reports main as its default branch.
- The repository contains project documentation, the Stage 04 brand assets/tokens and the Stage 08 editable SVG design sources.
- No package.json, package lockfile, pnpm/yarn lockfile, Next.js/Vite config, TypeScript config, root README, root AGENTS.md, application route tree or test setup was found at the expected paths.
- The project-wide instruction file is docs/AGENTS.md. It was read and treated as binding.
- No existing framework, dependency set, application structure or deployment setup is present to preserve.

**Conclusion:** This is a documentation/design repository awaiting its first frontend application. Stage 11 may scaffold the recommended application in the repository root, but should preserve existing docs/, public/brand/ and design/ files.

### 2.2 Non-negotiable scope

Confirmed frontend experiences:

1. Public company website and approved property marketplace at /properties.
2. Property detail and investment review frontend.
3. Public Transaction ID lookup.
4. Investor portfolio and record views.
5. Owner/agent property submission and listing management.
6. Renxt admin/reviewer workspace for property, owner, SPV, role, user, investment/token and distribution records.

Backend scope remains excluded. Do not build databases, server APIs, authentication services, authorization enforcement, payment rails, wallet connections, KYC/AML vendor connections, file storage, email/SMS, smart contracts, blockchain infrastructure, scheduled jobs or automated review services.

The client has not approved the final legal instrument, title-holder model, property jurisdictions, commercial terms, intake checklist, full permission matrix or transaction record semantics. These must remain explicit dependencies rather than implementation guesses.

### 2.3 Existing visual sources

Use these repository assets as the visual foundation:

- public/brand/logo-primary.svg and the other approved logo variants.
- public/brand/renxt-tokens.css.
- docs/04-brand-guidelines.md.
- docs/08-ui-design-system.md.
- design/stage-08/README.md and its 39 editable SVG artboards/route/state boards.

Preserve the original logo artwork and aspect ratio. Do not redraw the symbol or recreate the wordmark in HTML text. Use the approved palette and typography. The Stage 08 SVGs are design references and editable source files, not production components and not proof of rendered visual QA.

Stage 08 is still partial: Figma import and rendered screen-by-screen inspection are deferred. The implementation should translate the available approved system and the saved SVG references into responsive components, then perform actual browser QA in Stage 12.

---

## 3. Stack recommendation and alternatives

### 3.1 Recommended stack

| Layer | Recommendation | Reason |
|---|---|---|
| Framework | Next.js App Router | File-system routes and nested layouts suit one public site plus multiple workspaces; supports dynamic URL segments and page-level metadata. |
| UI | React | Reusable page templates, forms, menus, tables, dialogs and role-specific shells. |
| Language | TypeScript | Typed route models, form state and record shapes help keep the large multi-role UI consistent. |
| Styling | Plain CSS with CSS custom properties and CSS Modules | Reuses the existing Renxt CSS tokens; avoids adding a visual framework or introducing a competing design system. |
| Typography | Inter / Inter Display | Follows Stage 04. Use the properly licensed, unmodified font files once supplied/downloaded with licence notices. |
| Icons | Small consistent inline SVG/approved icon set | Avoids mixed icon libraries and crypto/house motifs. |
| Motion | Native CSS transitions | Stage 09 explicitly avoids a new animation dependency. |
| Forms | Native HTML controls plus focused React state | Keeps the first frontend understandable; the final field schemas and validation policy are still pending. |
| Package manager | npm with package-lock.json | Straightforward install and reproducible dependency resolution. |
| Runtime | Node.js version supported by the selected stable Next.js release | Confirm the exact supported LTS version when scaffolding; the official Next.js installation documentation currently lists Node.js 20.9 as its minimum. |
| Hosting | Vercel Pro for a commercial preview/production deployment, subject to client approval | Direct Next.js deployment path and Git-connected preview workflow. No deployment is part of this stage. |

**Why Next.js App Router:** the product has SEO-relevant public routes, detail pages with dynamic slugs, and separately laid out investor/owner/admin experiences. The App Router provides file-system route segments, nested layouts and a Server Component default with Client Components reserved for interactions. Keep pages server-renderable where possible and isolate client state to interactive components. Official reference: https://nextjs.org/docs/app and https://nextjs.org/docs/app/getting-started/server-and-client-components.

### 3.2 Realistic alternatives

| Option | Advantages | Trade-offs for Renxt | Decision |
|---|---|---|---|
| Next.js App Router | Route/layout architecture, public-page metadata and good fit for dynamic property pages and role-based workspaces; can use server or static deployment models. | More framework conventions than Vite; must avoid adding server/API work outside the brief. | **Recommend.** |
| Vite + React + React Router | Smaller mental model for a client-only UI prototype; fast development; simple static hosting. | Public routes are a client-rendered SPA by default; SEO/prerendering and future server rendering need extra decisions/packages. | Viable for a disposable interaction demo, but not the preferred base for the complete marketplace website. |

Do not build separate applications for public, investor, owner and admin. Do not introduce a CMS until the client confirms who will maintain pages, properties, FAQs and legal documents and how approved content will be published.

### 3.3 Styling and component-library decision

Use the existing brand CSS as the base. Add UI-specific semantic tokens and component rules around it, not a replacement palette.

Do not add Tailwind, Bootstrap, Material UI, shadcn/ui, Framer Motion, GSAP or a large component kit by default. These are not needed to implement the current visual system and would add styling/behavior conventions that Stage 08/09 do not specify.

Keep the UI components custom and small: buttons, fields, selects, status labels, notices, property cards, tables, stepper, accordion, tabs, drawer, dialog, upload row and workspace navigation.

---

## 4. Application architecture

### 4.1 Application shape

One Next.js application with route groups and shared components:

- Public shell: public navigation/footer and editorial content.
- Account shell: focused sign-in/register/recovery views.
- Investor shell: portfolio navigation and private-record layout.
- Owner/agent shell: listing wizard, properties, documents and activity.
- Admin shell: review queues, records and permissions UI.

Route groups organise layouts without changing public URLs. A public route and a portal route must not accidentally inherit the wrong navigation, header, footer or page metadata.

### 4.2 Recommended folder structure

The following is the recommended Stage 11 structure. It is a plan, not a set of files created in Stage 10.

~~~text
/
├── docs/
│   ├── AGENTS.md
│   ├── 00-project-context.md
│   ├── 02-research-and-competitors.md
│   ├── 03-brand-strategy.md
│   ├── 04-brand-guidelines.md
│   ├── 05-sitemap-and-ux-architecture.md
│   ├── 06-content-strategy-and-copy.md
│   ├── 07-ux-wireframes-and-states.md
│   ├── 08-ui-design-system.md
│   ├── 09-motion-specification.md
│   ├── 10-technical-architecture.md
│   └── decisions-and-assumptions.md
├── design/
│   └── stage-08/
├── public/
│   ├── brand/
│   └── assets/
│       ├── property/           # only approved/licensed client assets
│       └── documents/          # only approved public documents
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx
│   │   │   ├── properties/
│   │   │   ├── how-it-works/
│   │   │   ├── process/
│   │   │   ├── trust/
│   │   │   ├── verify-transaction/
│   │   │   ├── list-your-property/
│   │   │   ├── about/
│   │   │   ├── faqs/
│   │   │   ├── contact/
│   │   │   └── legal/
│   │   ├── (account)/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── forgot-password/
│   │   │   ├── verify-account/
│   │   │   └── account-type/
│   │   ├── (investor)/
│   │   │   └── portfolio/
│   │   ├── (owner)/
│   │   │   └── owner/
│   │   ├── (admin)/
│   │   │   └── admin/
│   │   ├── not-found.tsx
│   │   ├── error.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── ui/
│   │   ├── public/
│   │   ├── investor/
│   │   ├── owner/
│   │   └── admin/
│   ├── content/
│   │   ├── public-copy.ts
│   │   └── faq-content.ts
│   ├── data/
│   │   ├── contracts/
│   │   └── preview/
│   ├── hooks/
│   ├── lib/
│   │   ├── formatters/
│   │   ├── validation/
│   │   └── route-config.ts
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── motion.css
│   │   └── utilities.css
│   └── types/
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
~~~

Keep files close to their feature when this makes the route/component easier to understand. Do not create empty directories or placeholder code solely to match this tree. The existing docs/ and public/brand/ directories must be preserved.

### 4.3 Rendering and client-state boundaries

- Public content pages and static page structure should render on the server by default.
- Client Components are limited to search/filter controls, tabs, accordions, drawers/dialogs, wizard inputs, local validation, copy actions and other genuine interactions.
- Keep browser-only APIs inside Client Components and effects.
- Keep business records and user-entered private information out of URL query strings, public HTML, static assets and browser logs.
- Avoid a global state library. Use local React state for isolated UI; use URL search parameters for shareable marketplace filters only where appropriate.
- Do not introduce client-side cache/query libraries until there is a confirmed service to fetch from.

---

## 5. Route implementation map

The authoritative route list remains docs/05-sitemap-and-ux-architecture.md. Preserve its public URLs and role areas.

### 5.1 Public routes

| Route | Implementation template / behavior | Priority |
|---|---|---|
| / | Editorial homepage with the approved positioning and routes to Properties, Trust and List Your Property. | P0 |
| /properties | Marketplace shell, search/filter/sort controls and approved-inventory empty/loading/error states. Never populate unapproved properties. | P0 |
| /properties/[propertySlug] | Property detail template with image slots, facts, evidence, terms, risks and availability sections. No real listing until client data/assets arrive. | P0 |
| /properties/[propertySlug]/invest | Investment review frontend; amount/units and terms only when approved. Final commitment is unavailable in preview. | P0, gated |
| /how-it-works | Submission → review → publication → visitor/investor → transaction-record explainer. | P0 |
| /trust | Public evidence and Transaction ID explanation, including limits of what the public record proves. | P0 |
| /verify-transaction | Public Transaction ID input and preview-only disconnected state. | P0 |
| /verify-transaction/[transactionId] | Public-safe result template; no real lookup or record status without the authoritative source. | P0 |
| /list-your-property | Owner/agent choice and listing-start guidance. | P0 |
| /faqs | Approved FAQ groups; legal/financial answers remain content-gated. | P0 |
| /process | Operational process page; publish only confirmed steps. | P1 |
| /about | Verified entity/team/responsibility details only. | P1 |
| /contact | Verified public contact channels only. | P1 |
| /risk-disclosure, /terms, /privacy | Counsel-approved legal pages only; keep draft/gated until supplied. | P0 launch blocker |

### 5.2 Shared account routes

| Route | Template / behavior |
|---|---|
| /login | Sign-in form shell; preview says authentication is not connected. |
| /register | Account creation screen; preview cannot create an account. |
| /forgot-password | Recovery form shell; do not reveal whether an account exists. |
| /verify-account | Verification instruction/state screen; no real OTP/email verification. |
| /account-type | Account type selection shell; selection does not grant a role or confirm eligibility. |

### 5.3 Investor routes

| Route | Template |
|---|---|
| /portfolio | Sign-in gate or investor overview shell. |
| /portfolio/investments | Investment record list and empty state. |
| /portfolio/investments/[investmentId] | Investment detail and approved document links. |
| /portfolio/transactions | Investor transaction list and empty state. |
| /portfolio/distributions | Distribution records and empty state. |
| /portfolio/documents | Private document list and empty state. |
| /portfolio/settings | Investor profile/settings form shell. |

### 5.4 Owner / agent routes

| Route | Template |
|---|---|
| /owner/dashboard | Owner overview and current property-status summaries. |
| /owner/properties | My Properties list and empty state. |
| /owner/properties/new | Seven-step property submission wizard. |
| /owner/properties/[propertyId] | Property detail, review status and next actions. |
| /owner/properties/[propertyId]/edit | Edit/resubmission workflow. |
| /owner/properties/[propertyId]/history | Submission history and reviewer comments. |
| /owner/profile | Owner/agent profile. |
| /owner/verification | Identity/business verification status and document slots. |
| /owner/documents | Uploaded/required document list. |
| /owner/activity | Listing activity/transaction references where supplied. |
| /owner/settings | Account preferences. |

Wizard navigation must use “Investment / Allocation Details” until the legal/product label is confirmed. Required fields, file rules, authority evidence and declarations remain [CLIENT INPUT REQUIRED].

### 5.5 Admin / reviewer routes

| Route | Template |
|---|---|
| /admin/dashboard | Review workload and record overview; no fabricated counts. |
| /admin/owners and /admin/owners/[ownerId] | Owner list and detail. |
| /admin/spvs and /admin/spvs/[spvId] | SPV list and detail. |
| /admin/properties and /admin/properties/[propertyId] | Property list and detail. |
| /admin/reviews/properties | Property review queue and review detail. |
| /admin/reviews/tokens | Provisional investment-structure/token request queue. |
| /admin/reviews/spvs | SPV review queue. |
| /admin/roles | Property role assignment/permission matrix view. |
| /admin/users and /admin/users/[userId] | User list and detail. |
| /admin/tokens and /admin/tokens/[tokenId] | Provisional investment/token record management. |
| /admin/distributions | Distribution record table. |
| /admin/settings | Settings shell. |

“Token” labels remain internal/provisional only until the client confirms the legal product. Admin actions remain inactive in preview mode; the frontend must not report saved approval, rejection, role changes or publication.

---

## 6. Component architecture

Build components around repeated UI patterns and role contexts, not one giant component per page.

### 6.1 Shared foundations

- BrandLogo: uses the exact approved SVG variant.
- PublicHeader / PublicFooter.
- WorkspaceHeader / WorkspaceSidebar / MobileNavDrawer.
- PageHeader / Breadcrumbs / SectionHeading.
- Button: primary, secondary, tertiary, destructive, loading and disabled.
- TextField / TextArea / Select / Checkbox / RadioGroup.
- StatusTag / Notice / InlineError / EmptyState / LoadingState.
- Dialog / Drawer / Accordion / Tabs.
- DataTable / RecordCard / FilterBar / SearchField.
- FilePickerRow / DocumentRow / UploadState.
- Stepper / WizardActions / FormSection.
- PropertyCard / PropertyGallery / PropertyFacts.
- TransactionIdField / PublicTransactionSummary.
- PreviewModeBanner.

### 6.2 Feature templates

**Public**
- MarketplacePage, PropertyCardGrid, PropertyDetailPage, InvestmentReviewPage, TrustPage and TransactionLookupPage.
- A property detail page must distinguish property facts, source/date, publication status, legal interest, investment terms and risk information.

**Investor**
- PortfolioOverview, InvestmentList, InvestmentDetail, TransactionList, DistributionList and InvestorDocuments.
- All personal records require an authenticated account in a real product. In the prototype they remain empty/preview-only.

**Owner/agent**
- OwnerDashboard, PropertyList, PropertyWizard, WizardStep, PropertyStatusPanel, SubmissionHistory, OwnerDocuments and ProfileSettings.
- Reuse one wizard shell for the seven steps; use step-specific field groups only when the approved field schema exists.

**Admin**
- AdminDashboard, ReviewQueue, ReviewDetail, OwnerDetail, SpvDetail, UserTable, RoleAssignment, InvestmentRecord and DistributionTable.
- Keep high-impact decision dialogs separate: Approve for publication, Request Changes and Reject. Each needs the correct consequence and a reason/comment where applicable.

### 6.3 Navigation and role shell behavior

The public, investor, owner and admin layouts must be distinct. The app may render a “Preview mode” role navigation so the client can inspect the screens without a real account system, but that switch is a visual demonstration control only. It is not authentication, authorization or a secure route guard.

---

## 7. Frontend data contracts and integration boundaries

### 7.1 Principle

Define frontend types from the fields already recorded in the Stage 05 content relationships. Do not create an invented database schema or assume an external API. The frontend should be easy to connect to an approved source later without coupling every component to a guessed response format.

### 7.2 Recommended view-model domains

| Domain | Minimum UI fields described in the sitemap | Unknowns to keep unresolved |
|---|---|---|
| Property listing | Property reference, title, location, category, approved images, status, approved price/unit fields, publish date, update date. | Actual property records, category taxonomy, data sources, public field permissions and pricing. |
| Property detail | Listing identity, facts, legal/ownership explanation, valuation and source/date, public documents, terms, risks, availability. | Legal instrument, title holder, valuation provider/basis, documents, fees, eligibility and investment terms. |
| Owner/agent | Account type, approved profile fields, verification status, authority/association and linked properties. | Required identity/business data, agent authority rules, verification stages and document list. |
| SPV/company | Entity name/type, jurisdiction, incorporation, representative, owner/property association and review status. | Legal form, jurisdiction, required registration/licence documents and responsible roles. |
| Review request | Request type, linked record, submitter, date, reviewer, status, comments and decision history. | Reviewer permissions, SLA, status transitions and final approval policy. |
| Investment record | Property, client-approved instrument label, quantity/units, price/amount, fees, status, Transaction ID and timestamp. | Exact instrument, calculations, fees, taxes, limits, eligibility and settlement rules. |
| Transaction record | Transaction ID, public type, timestamp, public status, related property and approved public references. | ID format/source, authoritative status mapping, external ledger/network and public whitelist. |
| Distribution record | Related property/investment, period, gross/deduction/net fields, status and record date. | Distribution policy, frequency, formulas, payment source and status semantics. |
| Document | Type, related record, upload date/version, visibility and review status. | File policy, storage, size limits, virus scanning, retention, permissions and public/private rules. |
| FAQ/disclosure | Topic, approved copy, jurisdiction/product scope, effective date and version. | Final legal/counsel-approved wording and owner of updates. |

Use TypeScript interfaces/unions as frontend contracts when implementing. Keep unknown values optional/null and label them as unavailable in the UI; do not invent defaults for price, availability, returns, fees, dates or identity.

### 7.3 Data-provider boundary

Stage 11 should keep data access behind a small feature-level interface, for example:

- Properties: list approved public properties; load one approved property.
- Transactions: look up a Transaction ID and receive only the public-safe projection.
- Owner workspace: load current user's own listing summaries and details.
- Admin workspace: load only records and actions allowed by the service.
- Investor workspace: load the authenticated investor's own records.

No real provider exists in this stage. Do not implement fetch URLs, API endpoints, fake network calls, database access or local JSON property fixtures. In the first preview, pages should render authored copy, non-factual visual placeholders and explicit empty/disconnected states. Replace each preview adapter only after the client supplies an authoritative integration contract.

### 7.4 Public transaction privacy contract

The public Transaction ID result must use a strict allowlist of approved public attributes. It must never receive or render investor name, email, phone, identity/KYC documents, bank/source-of-funds data, private account information, wallet balances or private portfolio records.

A Transaction ID is not itself proof of identity, title ownership, legal compliance, suitability, payment settlement or guaranteed performance. Do not describe it as a blockchain hash/verification unless Renxt supplies the actual public network, transaction hash and validation rule.

### 7.5 Preview-mode action behavior

| Feature | Allowed preview interaction | Must not claim |
|---|---|---|
| Login/register/recovery | Field entry and local validation. | Authenticated, registered, verified or recovered account. |
| Property filters | Local filtering only against genuine approved content; otherwise empty state. | A live inventory result. |
| Owner wizard | Step navigation, validation presentation and temporary in-memory field values. | A saved draft, uploaded file or submitted property. |
| File control | Show a selected filename within the current page session if user chooses a file. | Uploaded, stored, scanned or approved document. |
| Transaction lookup | Validate required input/format and show a clear service-not-connected preview state. | Found, verified, not found or completed transaction unless an authoritative response exists. |
| Investment review | Navigate to review and display only approved terms. | Reserved units, payment, wallet confirmation, investment or transaction success. |
| Admin review | Open the decision dialog and show a preview explanation. | Approved/published/rejected record or saved reviewer comment. |
| Role selector | Navigate between preview workspaces. | Real role assignment or enforced access. |

Do not persist personal or document data in localStorage/sessionStorage. Do not use fake sample names, amounts, properties, investor portfolios or transaction IDs. If the client later provides demo fixtures, label the entire experience “Demonstration data — not live Renxt records” and record approval before adding them.

---

## 8. State management and form behavior

### 8.1 State approach

- React local state for open menus, accordion state, dialogs, selected tabs, current wizard step and local validation display.
- URL query parameters for marketplace filters/search where a user should be able to share or refresh the filtered view.
- No Redux, Zustand, TanStack Query or SWR at this stage. Add state/query tooling only when a confirmed service or cross-route state requirement makes it necessary.
- Do not encode private form fields, account values or transaction data into shareable URLs.

### 8.2 Form rules

- Native HTML form semantics; persistent labels; help and error descriptions linked to fields.
- Validate required/format constraints only where already confirmed. Do not invent owner/legal field requirements.
- Preserve typed values during local validation and step navigation in the current session.
- Do not pre-check legal/disclosure acknowledgements.
- Do not infer upload type/size constraints; they remain [CLIENT INPUT REQUIRED].
- No autosave or local persistence until a safe retention model is confirmed.
- Show the preview-mode notice before any final action that would normally submit, upload, approve, pay or verify.
- Prevent duplicate clicks while a local interaction is transitioning; do not imitate a real network pending state.

### 8.3 Wizard sequence

Use the current seven-step sequence:

1. Owner Identity.
2. Property Identification.
3. Property Details.
4. Legal & Encumbrance.
5. Property Valuation.
6. Investment / Allocation Details.
7. Declarations and review.

Continue validates only the known UI requirements for that step. Back preserves current in-memory input. The final action is non-submitting in preview mode and explains that no listing has been sent.

---

## 9. SEO, accessibility, performance and privacy

### 9.1 SEO foundations

- Define unique title/description metadata for public routes using the approved Stage 06 copy.
- Use one H1 per page, semantic heading order, descriptive links and alt text for real approved property imagery.
- Add robots and sitemap metadata routes after the production domain and indexable routes are confirmed.
- Do not include signed-in investor, owner or admin routes in public indexing. Use noindex metadata for account and portal surfaces.
- Do not index draft, private or unpublished property records.
- Do not add fabricated structured data, review ratings, price/availability, location, organisation addresses or regulatory identifiers.
- Do not configure a canonical production domain until the client confirms domain ownership and final host.

Next.js provides route metadata and sitemap/robots conventions in the App Router. Official references: https://nextjs.org/docs/app/api-reference/file-conventions/metadata, https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap and https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots.

### 9.2 Accessibility

Build to the documented Stage 07/08 requirements; do not claim conformance before testing.

- Semantic links/buttons/forms/tables and logical headings.
- Visible focus on every interactive element; correct focus order.
- Full keyboard support for navigation, dialogs, drawers, accordions, tabs, wizard steps and tables.
- Focus containment and restoration for dialogs; keyboard dismissal where safe.
- Touch targets at least 44 × 44 px for primary mobile interactions.
- Text labels for every status and form error; never communicate by colour alone.
- Error summary/first-invalid-field focus after failed validation.
- Polite live announcements for meaningful state changes.
- Reflow at mobile widths and browser zoom; no accidental horizontal page overflow.
- Respect prefers-reduced-motion using docs/09-motion-specification.md.

### 9.3 Performance

- Prefer server-rendered public content and small interactive client islands.
- Load only the fonts and image sizes required; avoid remote image sources until their origin/licence is confirmed.
- Use responsive images and explicit dimensions to reduce layout shift.
- Avoid large UI kits, animation libraries and unneeded state libraries.
- Avoid autoplay media, background video and heavy scroll effects.
- Check bundle/build output and real browser performance in Stage 12.

### 9.4 Security and privacy

The frontend is not a security boundary.

- Do not place API secrets, private keys, service credentials or tokens in client-side variables or source code.
- Do not build client-only route guards and call them authorization. Real authorization must be enforced by the future service.
- Do not store actual PII, KYC files, bank/source-of-funds data or investor records in browser storage or static source files.
- Keep all private pages noindex and avoid leaking private records into HTML, metadata, logs or error messages.
- Do not implement live account creation, uploads, investment/payment flows or role administration without the approved service contracts and security review.
- Add a real data-retention, consent, security and privacy design only after client/legal input.

### 9.5 Error and unavailable states

Use distinct UI states for empty, no results, permission denied, restricted, unavailable, validation error and service error. Do not convert a disconnected service into “not found”; these states mean different things. Preserve user-entered text when it is safe to do so and explain the next available action.

---

## 10. Hosting, preview and cost recommendation

### 10.1 Preferred route: Vercel Pro, only after approval

Use Git-connected Vercel deployments for preview and production once an owner-controlled Vercel account and client approval exist. A branch/PR preview keeps work separate from the production domain; production deployment remains a separate approval.

Important commercial-use restriction: Vercel states that Hobby is for non-commercial personal use, and its Fair Use Guidelines define commercial usage to include a deployment created for financial gain by anyone involved in the project, including a paid employee or consultant. A commercial Renxt client deployment should therefore not be placed on Hobby on the assumption that it is allowed. Vercel's current pricing page lists Pro at **US$20/month**, with $20 monthly usage credit; taxes and usage beyond included allocations may add cost. Confirm the account-specific current price and usage limits before enabling it.

References:
- https://vercel.com/docs/plans/hobby
- https://vercel.com/docs/limits/fair-use-guidelines
- https://vercel.com/pricing
- https://vercel.com/docs/deployments/environments

**Stage 10 does not authorize a paid subscription, project linking, custom domain, production release or spend.** Obtain client approval and use a client-owned billing account before deployment.

### 10.2 Lower-cost static-preview fallback

If a static demo is acceptable and no runtime/server features are required, Next.js can generate static HTML files with output export and those files can be served by a static host. However, static export does not support request-time features such as cookies, redirects, headers, proxy/middleware, ISR, Server Actions or dynamic routes that cannot be pre-generated with known parameters. A static demo would therefore be a constrained presentation build, not the final route/data architecture.

Reference: https://nextjs.org/docs/app/guides/static-exports.

Do not select a free hosting plan solely because it is advertised as free. Check whether the provider permits commercial client work, what its build/bandwidth limits are, whether dynamic routes behave correctly and whether custom domain/SSL requirements are met. No alternate host has been verified or selected in this stage.

### 10.3 Domain and environment rules

- Development: local machine, no external services.
- Preview: non-production branch/PR deployment, clearly labelled preview mode.
- Production: only after client sign-off, legal content/assets, domain ownership, privacy and service readiness are confirmed.
- Store public deployment URL as a non-secret environment setting once known.
- Keep any future server-only integration secrets out of NEXT_PUBLIC_* variables.
- No environment secrets are needed for the disconnected Stage 11 preview.

---

## 11. Proposed packages and tools

No packages were installed in Stage 10. Install current stable versions only when Stage 11 is authorized, and commit the lockfile.

| Package/tool | Type | Purpose | Decision |
|---|---|---|---|
| next | Required runtime | Application framework, routing, layouts and page rendering. | Proposed |
| react | Required runtime | UI composition and interactions. | Proposed |
| react-dom | Required runtime | Browser rendering. | Proposed |
| typescript | Development | Static type checking. | Proposed |
| eslint + eslint-config-next | Development | Code-quality checks aligned with Next.js. | Proposed |
| @types/node, @types/react, @types/react-dom | Development | Type declarations for the project. | Proposed |
| Playwright | QA tooling | Browser-level route, responsive and interaction verification in Stage 12. | Proposed for QA stage; not install now |
| axe-core / @axe-core/playwright | QA tooling | Automated accessibility checks as one input to a manual review. | Proposed for QA stage; not install now |

Not proposed initially: Tailwind, Bootstrap, component frameworks, Framer Motion/GSAP, icon megabundles, Redux, React Query, Zod, React Hook Form, analytics, cookie-consent tooling, CMS, authentication SDK or payment SDK. Revisit only when a confirmed requirement justifies a dependency.

---

## 12. Implementation plan and acceptance criteria

The two-day client deadline should be managed as a narrow, demonstrable frontend slice first. It is not realistic to imply that every portal module, integration and legal/commercial requirement can be made production-ready in that period.

### Milestone 1 — Frontend foundation

- Scaffold Next.js App Router with TypeScript and npm.
- Preserve all existing docs/, design/ and public/brand/ assets.
- Add the approved Renxt token system and typography.
- Build public and workspace shells, shared navigation and core UI components.
- Add preview-mode banner and route-level page metadata.
- Acceptance: app starts locally, all main layouts render, brand assets/tokens load and no existing project files are lost.

### Milestone 2 — Public client demonstration

- Home page and navigation.
- /properties marketplace with honest empty state until approved inventory is supplied.
- Property detail template and investment-review frontend.
- How It Works and Trust.
- Transaction ID input with a clear disconnected-preview state.
- List Your Property entry and FAQ template.
- Acceptance: the visitor can navigate the core marketplace journey on desktop/mobile; no invented properties, legal claims, prices, returns, contact details or transaction outcomes appear.

### Milestone 3 — Role-based portal demonstration

- Investor portfolio/sign-in gate and record templates.
- Owner dashboard, My Properties and seven-step wizard shell.
- Admin dashboard, property review queue/detail and confirmation-dialog patterns.
- Account entry templates.
- Shared empty, restricted and unavailable states.
- Acceptance: a reviewer can navigate between the role previews and inspect the main task flows; every unsupported action clearly says it is not connected and no fake success is shown.

### Milestone 4 — Responsive and interaction completion

- Implement search/filter state, mobile drawers, dialogs, accordions, tabs, wizard navigation and field feedback.
- Apply the Stage 09 motion tokens and reduced-motion rules.
- Review 1440 px desktop, 768–1024 px tablet and 390 px mobile widths plus intermediate reflow.
- Acceptance: primary interactions work with mouse, touch and keyboard; no hover-only action; no obvious overflow/clipping; reduced-motion mode retains function and state information.

### Milestone 5 — Build verification and preview handoff

- Run install, lint, type-check and production build.
- Smoke-test all P0 routes and deep links.
- Check broken asset paths and browser console errors.
- Perform keyboard and mobile checks.
- Deploy a preview only after the client approves the provider/account/cost. Do not release production from this milestone without separate approval.
- Acceptance: checks are reported from actual runs; preview URL is verified; unsupported services and unresolved client inputs are documented.

### Two-day prioritisation

**Day 1:** scaffold, design tokens, public shell, home, marketplace, property detail, how-it-works, trust and transaction lookup.  
**Day 2:** investment-review gate, account entry, investor overview, owner dashboard/wizard, admin review templates, responsive pass and local build verification.

If time becomes constrained, prioritise the public marketplace journey and the owner/admin review story. Use reusable route templates for lower-priority record screens rather than creating inconsistent, half-finished page-specific UI. Full production-grade portal operations, backend integrations and legal/financial launch readiness are not part of this two-day prototype.

---

## 13. Risks and client inputs required

| Risk / dependency | Impact | Required action |
|---|---|---|
| Stage 08 Figma import and rendered QA remain incomplete. | Developers are implementing from the saved design specification and editable SVG sources rather than a fully validated Figma library. | Treat the SVGs as references; perform actual browser QA in Stage 12 and revisit Figma import after access resets if needed. |
| No approved property photos/data. | Marketplace and property-detail pages cannot truthfully show inventory. | Supply client-owned/licensed property photos, facts, status, sources and publication permission. Until then show a designed empty state or explicitly labelled image slot. |
| Legal instrument/title holder/jurisdiction unknown. | Public investment/ownership claims and step 6 field model are blocked. | Obtain client/legal-approved wording and required documents before publishing those claims or enabling commitments. |
| Pricing, fees, eligibility, returns, allocation and exit terms unknown. | Investment CTA cannot become a live commitment flow. | Supply signed-off product terms, calculation rules, minimum/maximum and disclosure documents. |
| Authentication and role matrix absent. | Investor/owner/admin areas cannot be securely protected. | Treat route switching as preview only; connect real authentication and authorization only after the approved role/service contract exists. |
| Transaction ID source and public field whitelist unknown. | No real public lookup or “verified” claim can be made. | Supply ID format, authoritative source/status mapping, public field whitelist and privacy approval. |
| File upload/storage and retention rules unknown. | Upload controls cannot be connected or shown as successful. | Confirm accepted types/sizes, storage, retention, access, malware scan and visibility policy. |
| Contact and legal copy not approved. | Public contact/legal pages cannot be considered launch-ready. | Supply verified channels and counsel-approved documents. |
| Hosting cost/account ownership. | Commercial preview/production cannot be deployed for free on Vercel Hobby. | Client chooses/owns a suitable account and approves paid plan/usage or a compliant alternative. |

### Outstanding business/legal inputs inherited from Stage 01

Stage 01 remains uncompleted. Key unresolved facts include official company/legal name and pronunciation, company/property jurisdictions, investor instrument and title-holder relationship, investor eligibility, legal responsibilities, current operating status, property/owner evidence, review authority, commercial terms, distributions, transaction record semantics, support contacts and counsel-approved legal documents.

These are not blockers for a labelled frontend preview, but they are blockers for claiming the product is fully operational or launch-ready.

---

## 14. Stage 10 acceptance check

| Criterion | Result |
|---|---|
| Live repository and current framework/package setup inspected. | Complete — no app/framework/package manifest present at expected paths; existing docs/assets preserved. |
| A frontend stack is recommended with trade-offs. | Complete — Next.js App Router, React, TypeScript, custom CSS tokens. |
| Frontend-only boundary and non-goals are explicit. | Complete |
| Route/layout and component architecture is mapped to Stage 05. | Complete |
| Frontend view-model domains and service boundaries are defined without inventing a backend. | Complete |
| SEO, accessibility, performance, privacy and error behavior are specified. | Complete |
| Hosting and cost implications are recorded; no plan or deployment is purchased/created. | Complete |
| Proposed dependencies are listed; none are installed. | Complete |
| Implementation milestones and acceptance criteria are defined. | Complete |
| Production implementation or backend services were created. | No — explicitly out of scope for Stage 10. |

**Stage 10 result:** Complete — technical architecture and build plan saved. No implementation, package installation, API/backend build, external account linking, paid service or deployment was performed.

**Next prompt:** docs/prompts/11_WEBSITE_IMPLEMENTATION.md — verify the exact filename in the prompt pack before starting Stage 11. The existing prompt sequence identifies Stage 11 as Website Implementation; do not create a guessed prompt filename. Stage 11 can be started when the user authorizes implementation.
