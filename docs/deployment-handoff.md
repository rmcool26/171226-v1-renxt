# Renxt — Deployment and Client Handoff

**Environment:** Frontend preview only. No production deployment is authorised or completed.

## Repository and preview
- Repository: [`rmcool26/171226-v1-renxt`](https://github.com/rmcool26/171226-v1-renxt)
- Branch: `stage`
- Current stage branch alias: [https://171226-v1-renxt-git-stage-rmcool26s-projects.vercel.app/](https://171226-v1-renxt-git-stage-rmcool26s-projects.vercel.app/)
- Generated preview aliases are protected by Vercel SSO; authorised project access may be required.
- Do not use `https://171226-v1-renxt.vercel.app/` as proof of the latest stage code; project records identify it as an older deployment.
- Canonical public domain and client-owned hosting approval remain unconfirmed.

## Run locally
Requirements: Node.js 20.9+ and npm.
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.
```bash
npm run lint
npm run typecheck
npm run build
```
No environment variable is required for the preview. Set `NEXT_PUBLIC_SITE_URL` only after the canonical domain is approved. Do not commit secrets.

## Preview limitations
Do not enter real passwords, identity information, bank/source-of-funds details or real transaction IDs. Authentication, registration, file uploads, listing submission, admin decisions, investments/payments, KYC and authoritative Transaction ID lookup are not connected. Workspace routes are previews, not access controls.

## Before production
1. Confirm legal entity, jurisdictions, title-holder and investment instrument.
2. Obtain counsel-approved Terms, Privacy Notice and Risk Disclosure.
3. Supply approved listings, licensed imagery, source documents and dates.
4. Approve eligibility, fees, distribution, transfer and exit disclosures.
5. Implement and secure authentication, permissions, uploads and authoritative transaction records under a separately approved scope.
6. Confirm official web and mobile app availability/URLs.
7. Confirm canonical domain, Vercel account ownership, SSO policy and hosting plan/cost.
8. Complete authenticated browser, accessibility, security, SEO and performance QA.
9. Obtain explicit production deployment approval.

No DNS, production alias, payment processor or production data has been changed.
