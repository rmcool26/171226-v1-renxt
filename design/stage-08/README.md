# Renxt Stage 08 — Editable vector screen artboards

These are source SVG artboards created to continue the high-fidelity design work when the Figma Starter MCP call cap prevented further edits to the Figma file. They are editable vector source, not flattened screenshots. Import each SVG into Figma as a separate frame/artboard when the file can be edited again.

## Artboards

### Owner / Agent
- [Owner dashboard — desktop](owner-dashboard-desktop.svg)
- [My properties — desktop](owner-properties-desktop.svg)
- [Property wizard — desktop, Step 2](owner-property-wizard-desktop.svg)
- [Property wizard — desktop, Step 6 / Investment allocation](owner-property-wizard-step-6.svg)
- [Property submission status and history — desktop](owner-submission-status-desktop.svg)
- [Owner account and documents — desktop](owner-account-documents-desktop.svg)
- [Property wizard — mobile](owner-property-wizard-mobile.svg)
- [Owner dashboard — tablet](owner-dashboard-tablet.svg)
- [Property wizard — tablet](owner-property-wizard-tablet.svg)

### Renxt Admin / Reviewer
- [Admin dashboard — desktop](admin-dashboard-desktop.svg)
- [Property review queue — desktop](admin-property-review-queue-desktop.svg)
- [Property review decision — desktop](admin-property-review-detail-desktop.svg)
- [Record management patterns — desktop](admin-record-management-desktop.svg)
- [Property review — mobile](admin-review-mobile.svg)
- [Property review queue — tablet](admin-review-queue-tablet.svg)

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

These artboards complete a portion of the Owner/Agent and Admin/Reviewer visual coverage missing from the initial Figma file. They do not implement backend behavior, permissions, authentication, file storage, KYC, payments or record validation. The Figma file still contains the foundations and initial Public/Investor designs: https://www.figma.com/design/jRRMn5qB7BB1eb2ZaMiHlH

See [docs/08-ui-design-system.md](../../docs/08-ui-design-system.md) for the full design system, remaining screen/state coverage and client inputs.
