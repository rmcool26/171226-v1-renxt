# Renxt — Investor-first sitemap

**Working architecture:** Approved to proceed, 21 December 2026  
**Launch market:** UAE  
**Product-language model:** PRYPCO Mint-equivalent direct proportional fractional property ownership registered with DLD, represented in tokenised form, per latest client clarification. Exact Renxt operating entity/provider relationships and public legal wording require agreement mapping and counsel approval.  
**Detailed architecture:** [docs/05-sitemap-and-ux-architecture.md](./05-sitemap-and-ux-architecture.md)

## Public investor website

- `/` — Investor-led homepage.
- `/properties` — Explore property-linked investment opportunities.
- `/properties/[propertySlug]` — Asset, offering terms, contractual interest, documents, financial assumptions, risks and exit/transfer information.
- `/how-it-works` — Investor journey.
- `/understand-the-investment` — Token record, contractual parties, investor rights and limitations.
- `/fees-and-costs` — Approved fee schedule and cost explanations.
- `/risks-and-disclosures` — Investment risks and required disclosures.
- `/documents-and-transparency` — Due-diligence approach, document types and responsible parties.
- `/learn` — Educational content and insights.
- `/verify-transaction` — Transaction ID lookup, only authoritative when connected to the approved source.
- `/about`, `/faqs`, `/contact`.
- `/list-your-property` — Secondary owner/agent acquisition route.
- `/terms`, `/privacy`, `/risk-disclosure`.

## Shared account entry

- `/login`
- `/register`
- `/forgot-password`
- `/verify-account`
- `/account-type`

## Investor workspace (planned frontend)

- `/investor` — Overview.
- `/investor/investments` and `/investor/investments/[investmentId]`.
- `/investor/transactions`.
- `/investor/distributions`.
- `/investor/documents`.
- `/investor/profile` and `/investor/settings`.

## Owner / agent workspace (secondary)

- `/owner` — Overview and submission status.
- `/owner/properties`, `/owner/properties/new`, property detail/edit/history.
- `/owner/profile`, `/owner/verification`, `/owner/documents`, `/owner/settings`.

## Renxt admin / reviewer workspace

- `/admin` — Dashboard.
- Property submissions and review.
- Owner/agent management.
- SPV/company records only where supported by the confirmed legal structure.
- User and role management.
- Offering/token records.
- Transaction and distribution records.
- Settings and audit history.

## Product and implementation boundaries

- The latest client clarification supersedes earlier contractual-interest-only wording. Design around direct proportional fractional property ownership registered with DLD, with tokenisation as the digital record/infrastructure layer. The registered title record and governing legal documents define the investor's rights; do not imply a token alone creates or guarantees ownership.
- Exact issuer/obligor, economic rights, distribution mechanics, fees, term, exit, transferability, custody/recording, eligibility and regulatory treatment remain **[CLIENT INPUT REQUIRED]**.
- All investor, owner and admin workspaces are planned frontend areas. Do not imply authentication, KYC, payment, investment execution, transaction verification, distributions or transfer services are live unless connected and verified.
- Only approved listings may appear as available opportunities. Never invent listing data, yields, prices, valuation or performance.
- PRYPCO Mint informs journey design only; its legal ownership model is not Renxt's.
