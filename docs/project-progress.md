# Renxt — Project Progress

**Updated:** 18 December 2026  
**Branch:** `stage`  
**Baseline HEAD before this update:** `0c46bb10088d5902b713093729e2b8db25116b4a`

| Workstream | Current status |
|---|---|
| Company discovery | Partial. Marketplace workflow confirmed; entity, geography and legal/commercial model unconfirmed. |
| Market / competitor research | Detailed dated research exists in `docs/02-research-and-competitors.md`; geography remains provisional. |
| Brand identity | Clarity-before-commitment direction and editable Renxt logo assets exist; legal brand clearance remains open. |
| UX / sitemap / flows | Existing Stage 05/07 documents cover public, investor, owner/agent and admin roles. |
| High-fidelity design | Partial. Figma contains foundations and key public/investor screens; 39 supplemental SVGs exist. Complete Owner/Admin Figma and rendered review remain open. |
| Motion | CSS motion specification and reduced-motion baseline exist. |
| Application | Next.js App Router + React + TypeScript frontend with the public site and role-based route templates. |
| Backend | Not connected and outside this frontend-only build. |
| QA | Earlier 52-route and selected interaction/responsive checks were positive. Strict axe found serious contrast findings. The latest hero browser run did not find the expected hero marker. |
| Launch | Not ready: legal, content, services, domain, SSO-aware browser QA and manual QA remain open. |

## Existing application coverage
Home; properties; property detail and investment review; how it works/process; trust; Transaction ID lookup/result; list your property; FAQs/about/contact; gated Terms/Privacy/Risk Disclosure; login/register/recovery/account type; investor portfolio; owner/agent property wizard and workspace; admin/reviewer management views.

## This update
- Changed mobile-access copy to avoid claiming mobile-app availability without official evidence.
- Added Open Graph and Twitter summary metadata without guessing canonical URL or social image.
- Corrected README's stage-alias/SSO instructions.
- Added project brief, company discovery, competitor, design, legal/claims, audience/UX, sitemap/flow, content, technical, QA, and deployment handoff crosswalk files.
- Updated implementation notes, QA report, decision register and chat continuity summary.

## Baseline verification
- [Frontend CI run 50248839170](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50248839170) passed install, lint, production build and TypeScript on `0c46bb10088d5902b713093729e2b8db25116b4a`, before the current edits.
- [Hero browser QA run 50248498358](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50248498358) failed: HTTP 200 but no Discovery marker. Vercel SSO protection is recorded in project handoff notes; rendered QA is unresolved.
- The supplied live reference URL refused the connection from this environment.
- The uploaded file was the Markdown prompt; no homepage screenshot asset accompanied it.

## Client inputs still required
Official name/entity and jurisdictions; investor instrument and title-holder; rights/restrictions and regulatory status; actual launch categories and approved inventory; fees, minimums, distributions and exit terms; app availability/links; authentication and permissions; uploads/storage rules; transaction source and public-field whitelist; approved legal copy; canonical domain and hosting access/approval.

## Next authorised step
Check new-commit frontend CI and Vercel deployment, then perform authenticated rendered/browser/accessibility QA. Do not launch publicly before client/legal approvals.
