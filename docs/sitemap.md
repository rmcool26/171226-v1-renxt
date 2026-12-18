# Renxt — Sitemap

Detailed IA remains in [`docs/05-sitemap-and-ux-architecture.md](./05-sitemap-and-ux-architecture.md).

## Public
`/`; `/properties`; `/properties/[propertySlug]`; `/properties/[propertySlug]/invest`; `/how-it-works`; `/process`; `/trust`; `/verify-transaction`; `/verify-transaction/[transactionId]`; `/list-your-property`; `/about`; `/faqs`; `/contact`; `/risk-disclosure`; `/terms`; `/privacy`.

## Account entry
`/login`; `/register`; `/forgot-password`; `/verify-account`; `/account-type`.

## Investor preview
`/portfolio`; `/portfolio/overview`; `/portfolio/investments` and detail; `/portfolio/transactions`; `/portfolio/distributions`; `/portfolio/documents`; `/portfolio/settings`.

## Owner / agent preview
`/owner`; `/owner/dashboard`; `/owner/properties`; `/owner/properties/new`; `/owner/profile`; `/owner/verification`; `/owner/documents`; `/owner/activity`; `/owner/settings`; dynamic property detail/edit/history templates.

## Admin / reviewer preview
`/admin`; `/admin/dashboard`; property, owner, SPV, user and role management; property/token/SPV review queues; investment/token and distribution records; settings and detail templates.

All account/workspace routes are visual previews, not authentication or authorisation enforcement.
