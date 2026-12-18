# Renxt — Project Brief

**Prepared:** 18 December 2026  
**Repository:** `rmcool26/171226-v1-renxt` · **Branch:** `stage`  
**Working brand spelling:** Renxt (official/legal spelling remains to be confirmed)

## Purpose
Create a clear, property-led digital experience for the Renxt marketplace. Visitors should be able to understand the marketplace, browse approved listings when actual inventory is connected, review property information and terms, and check public transaction information using a Transaction ID. The frontend also represents owner/agent submission, Renxt review, investor and admin workflows.

**Approved strategic direction:** Clarity before commitment.  
**Brand line:** “Know the asset. Understand the interest.”

## Confirmed workflow
1. A property owner or an agent acting for an owner submits a listing.
2. Renxt admin reviews the submission.
3. Only listings approved for publication are published in `/properties`.
4. Visitors/investors can review the information attached to a published property and proceed through the investment frontend.
5. A public Transaction ID lookup is part of the intended experience.

These are client-confirmed workflow requirements. They do not establish the legal interest, title-holder, regulator status, payment rail, blockchain or transaction verification method.

## Scope
**Included:** public site; marketplace and property-detail templates; investment-review frontend; transaction lookup UI; account previews; investor, owner/agent and admin workspaces; responsive navigation; local preview interactions; brand assets; SEO baseline; documentation and handoff.

**Not connected:** authentication/authorisation, property database, upload/storage services, saved admin decisions, investment/payment execution, KYC/AML, wallets, blockchain, email/SMS and authoritative transaction lookup. The preview must not simulate backend success.

## Experience principles
- Put the property and supporting evidence before financial persuasion.
- Explain the exact legal interest only after it is confirmed.
- Keep submitted, reviewed, approved and published as separate states.
- Explain the limits of publication approval and Transaction ID records.
- Do not invent inventory, figures, testimonials, company credentials or legal claims.
- Design for desktop, tablet and mobile with keyboard and reduced-motion support.
- Preserve the approved Renxt palette, Inter direction and open-boundary R identity.

## Launch dependencies
Legal entity and jurisdictions; instrument and title holder; investor rights and eligibility; real approved inventory and licensed assets; fees, distributions and exit terms; Transaction ID schema and public-field whitelist; auth and permission policy; storage/security rules; counsel-approved legal pages; canonical domain and explicit client deployment approval.

## Source documents
See `docs/00-project-context.md`, `docs/company-discovery.md`, `docs/04-brand-guidelines.md`, `docs/05-sitemap-and-ux-architecture.md`, `docs/06-content-strategy-and-copy.md`, `docs/07-ux-wireframes-and-states.md` and `docs/10-technical-architecture.md`.
