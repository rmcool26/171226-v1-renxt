# Renxt Stage 08 — Editable vector screen artboards

These are standalone, editable SVG source artboards created to continue high-fidelity design work after the Figma Starter MCP call cap prevented further edits to the original Figma file. They are vector source, not flattened screenshots. Import an SVG into Figma as a separate frame/artboard when editing access is available.

The original Figma file remains:
https://www.figma.com/design/jRRMn5qB7BB1eb2ZaMiHlH

## Artboards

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

**Total:** 27 standalone SVG artboards.

## Design rules

- Approved Stage 04 palette: Pine #244B40, Ink #172723, Paper #F5F3EC, Chalk #FCFBF7, Sage #D9E3DA, Muted Green #596C63, Clay #82442F, Border #D7DED6, White #FFFFFF.
- Inter typography, 4 px spacing foundation, 3–6 px corners and thin dividers.
- Owner wizard Step 6 is labelled **Investment / allocation details** until the legal instrument is confirmed.
- Values that depend on client records use em dash, dynamic fields or [CLIENT INPUT REQUIRED].
- No property photos, legal documents, returns, transaction records or user identities have been invented.
- Only Renxt-approved published listings belong in the public marketplace.
- Public transaction lookup must exclude private identity, KYC, contact and bank/account information.
- Approve for publication, Request changes and Reject are deliberate admin actions; actual outcomes must be confirmed by the authoritative record.

## Scope note

These vector artboards extend the Owner/Agent, Admin/Reviewer, account and investor coverage beyond the initial Figma screens. They do not implement backend behavior, permissions, authentication, file storage, KYC, payments or record validation. Not every route or state has a dedicated artboard; see [docs/08-ui-design-system.md](../../docs/08-ui-design-system.md) for the precise route/state coverage and remaining checks.

The Figma file still contains the foundations and initial Public/Investor designs. The supplemental SVGs have been saved in the repository but **have not been imported into the Figma file** because the Figma MCP Starter call limit remains active.
