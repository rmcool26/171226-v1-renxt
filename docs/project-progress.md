# Renxt — Project Progress

**Updated:** 18 December 2026  
**Branch:** `stage`  
**Implemented website commit:** `055fa3dcc258c907602ebecc1072c5d4502be36a`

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
| QA | Frontend CI passed for commit 055fa3d. Authenticated Vercel HTML checks passed on ten representative routes; anonymous remote Chromium cannot see the SSO-protected stage page. Browser matrix is being switched to test the local production build. Strict axe/manual QA remain open. |
| Launch | Not ready: legal, content, services, domain, SSO-aware browser QA and manual QA remain open. |

## Existing application coverage
Home; properties; property detail and investment review; how it works/process; trust; Transaction ID lookup/result; list your property; FAQs/about/contact; gated Terms/Privacy/Risk Disclosure; login/register/recovery/account type; investor portfolio; owner/agent property wizard and workspace; admin/reviewer management views.

## This update
- Changed mobile-access copy to avoid claiming mobile-app availability without official evidence.
- Added Open Graph and Twitter summary metadata without guessing canonical URL or social image.
- Corrected README's stage-alias/SSO instructions.
- Added project brief, company discovery, competitor, design, legal/claims, audience/UX, sitemap/flow, content, technical, QA, and deployment handoff crosswalk files.
- Updated implementation notes, QA report, decision register and chat continuity summary.

## Verification for the implementation commit
- [Frontend CI run 50258171725](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50258171725) passed install, lint, production build and TypeScript on `055fa3dcc258c907602ebecc1072c5d4502be36a`.
- Vercel deployment `dpl_2ZfkcKBXxwXF8NCJcYQ9SFUgD4QX` is READY for the same commit. The stage branch alias serves the Discovery hero and Open Graph/Twitter metadata.
- Authenticated Vercel HTML checks returned HTTP 200 with a title and H1 on ten representative routes: home, properties, trust, verify-transaction, about, risk-disclosure, login, portfolio, owner dashboard and admin dashboard.
- The original remote Chromium test [run 50258171402](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50258171402) failed because anonymous GitHub Actions received HTTP 200 but the expected hero marker was not in the returned page. The generated preview alias is protected by Vercel SSO; this result does not contradict the authenticated HTML fetch.
- The browser QA workflow is being changed to start the built production app locally in CI and run the full hero variant/state/theme/viewport matrix against that app. It will not bypass or weaken Vercel SSO.
- The supplied live reference URL refused the connection from this environment; the requested screenshot asset did not accompany the Markdown prompt.

## Client inputs still required
Official name/entity and jurisdictions; investor instrument and title-holder; rights/restrictions and regulatory status; actual launch categories and approved inventory; fees, minimums, distributions and exit terms; app availability/links; authentication and permissions; uploads/storage rules; transaction source and public-field whitelist; approved legal copy; canonical domain and hosting access/approval.

## Next authorised step
Check new-commit frontend CI and Vercel deployment, then perform authenticated rendered/browser/accessibility QA. Do not launch publicly before client/legal approvals.


## Browser-suite correction — 18 December 2026
The stage browser workflow now builds and starts the production Next.js app inside GitHub Actions, then runs Playwright/Chromium against `127.0.0.1:3000`. This is the appropriate place to exercise all 48 review combinations because the Vercel preview is access-protected. The authenticated Vercel connector is used for deployed HTML smoke checks; no SSO protection has been changed.


## Local production-build browser QA — 18 December 2026

GitHub Actions run [50260116752](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50260116752) built and served the production app locally and exercised all 48 hero combinations successfully, as well as the Hospitality category interaction and 390px no-overflow check. The run still failed because the reduced-motion assertion used a computed `animationName` string that was empty for the panel, and seven React hydration errors (#418) were recorded. The screenshots were captured before the entrance sequence finished and appear faded; the test has been updated to wait for active animations and capture page-error stack/URL details. Re-run before calling this suite passed.


## Hydration timing investigation — 18 December 2026
The follow-up local Chromium run [50260637284](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50260637284) passed all 48 hero combinations, all three interaction checks (category selection, 390px no-overflow and reduced motion), and captured readable desktop/mobile screenshots. It still reported seven React #418 hydration errors. They arose during repeated full-page navigations while the suite waited only for `domcontentloaded`; this is a test-timing hypothesis, not a confirmed root cause. All page navigations now wait for `networkidle` before the next interaction/check. Inspect the next run's error URLs/stacks before treating hydration as resolved.


## 2026-12-24 — Fresh tokenization-led homepage implementation

- User requested a fresh start and a close Renxt adaptation of the PRYPCO Mint public website experience.
- Rebuilt the homepage into a tokenization-led landing page: animated editorial ticker, hero with original architectural and token illustrations, platform highlights, tokenization explainer, three-step journey, illustrative property cards, buy/sell information tabs, portfolio preview, FAQ accordion and final CTA.
- Updated public navigation, footer and homepage metadata to align with property tokenization.
- Kept existing routes, account/workspace architecture and brand logo intact. Work is isolated to `feature-gpt`; `stage` remains unchanged.
- Created original CSS/SVG graphics and motion rather than copying PRYPCO assets, wording, or distinctive artwork. External property photos are clearly labelled illustrative.
- No PRYPCO performance, regulatory, custody, ownership, liquidity or fee claims are presented as Renxt facts. Portfolio and marketplace mockups are explanatory previews, not connected services.
- Source reference: https://prypco.com/mint (reviewed 24 Dec 2026).
- Validation is pending: run lint, typecheck, production build and deployed responsive/browser QA before considering launch.
