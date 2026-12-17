# Renxt Stage 08 — Editable vector screen artboards

These are editable SVG source artboards created to extend the high-fidelity design while the Figma Starter MCP call cap prevents further edits to the original Figma file. They are vector source, not flattened screenshots. Import the source files into Figma as frames/artboards when editing access is available.

The original Figma file remains:
https://www.figma.com/design/jRRMn5qB7BB1eb2ZaMiHlH

## Standalone artboards — 27 files

### Public and account entry
- [Account entry / Login — desktop](account-entry-desktop.svg)
- [List Your Property — desktop](list-your-property-desktop.svg)
- [Marketplace — mobile](marketplace-mobile.svg)
- [Verify Transaction — mobile](verify-transaction-mobile.svg)

### Investor
- [Portfolio investments — desktop](investor-investments-desktop.svg)
- [Investment detail — desktop](investor-investment-detail-desktop.svg)
- [Transactions, distributions and documents — desktop](investor-transactions-distributions-documents-desktop.svg)

### Owner / Agent
- [Owner dashboard — desktop](owner-dashboard-desktop.svg)
- [My properties — desktop](owner-properties-desktop.svg)
- [Property wizard — desktop, Step 2](owner-property-wizard-desktop.svg)
- [Property wizard — desktop, Step 6 / Investment allocation](owner-property-wizard-step-6.svg)
- [Property submission status and history — desktop](owner-submission-status-desktop.svg)
- [Owner account and documents — desktop](owner-account-documents-desktop.svg)
- [Owner edit, activity and settings patterns — desktop](owner-edit-activity-settings-desktop.svg)
- [Property wizard — mobile](owner-property-wizard-mobile.svg)
- [Owner dashboard — tablet](owner-dashboard-tablet.svg)
- [Property wizard — tablet](owner-property-wizard-tablet.svg)

### Renxt Admin / Reviewer
- [Admin dashboard — desktop](admin-dashboard-desktop.svg)
- [Property review queue — desktop](admin-property-review-queue-desktop.svg)
- [Property review decision — desktop](admin-property-review-detail-desktop.svg)
- [Owner and SPV management — desktop](admin-owner-spv-management-desktop.svg)
- [SPV review queue — desktop](admin-spv-review-queue-desktop.svg)
- [User and property-role management — desktop](admin-user-role-management-desktop.svg)
- [Investment and distribution management — desktop](admin-investment-distribution-desktop.svg)
- [Record management patterns — desktop](admin-record-management-desktop.svg)
- [Property review — mobile](admin-review-mobile.svg)
- [Property review queue — tablet](admin-review-queue-tablet.svg)

## Composite screen atlases — 9 files / 33 grouped views

Each atlas is one editable SVG source file containing separately grouped screen vectors. These are useful for review/overview; the source elements remain vector and editable, but the individual grouped views have not been split into single-screen files.

### Account and wizard
- [Account states — Register, Forgot password, Verify account and Account type](account-states-atlas.svg) — 4 grouped screens.
- [Owner property wizard — Steps 1, 3, 4, 5 and 7](owner-wizard-steps-atlas.svg) — 5 grouped screens. Steps 2 and 6 are in the standalone artboards above.

### Investor, owner and admin
- [Investor portfolio gate and settings](investor-gate-settings-atlas.svg) — 2 grouped screens.
- [Owner profile and verification](owner-profile-verification-atlas.svg) — 1 grouped screen.
- [Admin settings and user detail](admin-settings-user-detail-atlas.svg) — 2 grouped screens.

### Mobile responsive views
- [Mobile responsive screens — Property detail, Investment review, Owner status and Investor records](mobile-responsive-atlas.svg) — 4 grouped screens.

### Owner and Admin route-specific views
- [Owner route details — Property detail/status, Submission history, Edit submission, Activity and Account Settings](owner-route-details-atlas.svg) — 5 grouped screens.
- [Admin route details and review decisions — Owner profile, SPV details, Property review, three decision dialog patterns, Investment record detail and Property role assignment](admin-route-details-and-review-atlas.svg) — 6 grouped screens / dialog board.
- [Mobile Owner/Admin record views — Owner property status, Submission history, Admin owner detail and Admin investment record detail](mobile-owner-admin-records-atlas.svg) — 4 grouped screens.

## Component and workflow state boards — 3 files / 49 specimens

These are editable SVG specimen boards for component variants and workflow feedback states. They are not interactive components.

- [Control states](component-control-states-atlas.svg) — primary/secondary/destructive/disabled/focus buttons, text-field states, status labels and document-upload states (23 specimens).
- [Workflow feedback states](workflow-feedback-states-atlas.svg) — marketplace loading/empty/error, owner submission statuses, save-draft feedback and investment processing states (17 specimens).
- [Transaction lookup states](transaction-lookup-states-atlas.svg) — initial lookup, loading, found, pending, failed, reversed/cancelled, not found, restricted and unavailable (9 specimens).

**Total:** 27 standalone SVG artboards + 9 route atlases containing 33 grouped screens + 3 component/workflow state boards containing 49 specimens = **39 SVG source files** in the repository.

## Design rules

- Approved Stage 04 palette: Pine #244B40, Ink #172723, Paper #F5F3EC, Chalk #FCFBF7, Sage #D9E3DA, Muted Green #596C63, Clay #82442F, Border #D7DED6, White #FFFFFF.
- Inter typography, 4 px spacing foundation, 3–6 px corners and thin dividers.
- Owner wizard Step 6 is labelled **Investment / allocation details** until the legal instrument is confirmed.
- Values that depend on client records use em dash, dynamic fields or [CLIENT INPUT REQUIRED].
- No property photos, legal documents, returns, transaction records or user identities have been invented.
- Only Renxt-approved published listings belong in the public marketplace.
- Public transaction lookup must exclude private identity, KYC, contact and bank/account information.
- Approve for publication, Request changes and Reject are deliberate admin actions; actual outcomes must be confirmed by the authoritative record.

## Scope and validation note

These SVGs extend the public/account, investor, owner/agent and admin/reviewer route coverage. They do not implement backend behavior, permissions, authentication, file storage, KYC, payments or record validation. Not every route or state has a dedicated screen. See [docs/08-ui-design-system.md](../../docs/08-ui-design-system.md) for exact route/state coverage and remaining checks.

The SVG files were read back from GitHub and checked for:
- A valid SVG root with explicit width and height.
- Balanced XML element nesting.
- Editable vector text/shape groups; no flattened screenshot or image element in the six new atlases.

All 39 SVG files were also re-read and checked for negative-size or out-of-viewport rectangles and approximate text extents. Four source layout issues were corrected: tablet dashboard panel geometry, tablet wizard field widths, mobile marketplace empty-state wrapping, and mobile investment-atlas intro/CTA bounds. The three route-detail atlases and three component/workflow state boards also passed the same structural and approximate bounds checks. The source audit found no remaining rectangle or estimated text-bound overflows. This remains source-level validation only; actual browser/Figma rendering and detailed visual inspection have **not** been completed. The supplemental SVGs have **not** been imported into the original Figma file because the Figma Starter MCP call limit remains active.
