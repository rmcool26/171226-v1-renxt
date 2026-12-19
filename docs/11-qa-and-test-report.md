# Renxt — Stage 12 QA, Accessibility, SEO and Anti-Slop Report

**Stage:** 12 — QA, accessibility, SEO and anti-AI-slop audit  
**Prepared:** 17 December 2026  
**Repository:** https://github.com/rmcool26/171226-v1-renxt  
**Branch:** main  
**Staging URL:** https://v1-171226stage.vercel.app/  
**QA runner commit:** `33c295a76816366dca55b84b35763b23140fef7e`  
**Result:** **Partial — route, interaction and baseline responsive checks pass; deployed contrast fix is not live; manual and production-readiness checks remain open.**

---

## 1. Executive result

The deployed Renxt preview was opened and exercised through a Chromium browser running in GitHub Actions. The audit confirms that the website responds across the implemented public, account, investor, owner/agent and admin route groups. The main tested interactions remain preview-only and do not submit personal data or claim a real transaction, login or property submission.

The audit found a serious text-contrast issue in muted labels and footer/workspace text. A correction was committed to the source stylesheet at commit `ec18ade90275e1642aaebd229feb909912953674`, using the darker secondary colour `#53645a`. However, the Vercel URL continued to serve the previous colour values after a 180-second no-cache check. The source fix is therefore **not verified on the hosted deployment**. The Vercel project must deploy the latest repository commit before the contrast retest can pass.

The project is not a production investment service. Authentication, property data, uploads, review decisions, investment/payment services and authoritative Transaction ID lookup are intentionally not connected.

## 2. Test environment and evidence

| Item | Evidence |
|---|---|
| Deployed site | `https://v1-171226stage.vercel.app/` |
| Browser runner | GitHub Actions, Playwright with Chromium |
| Accessibility scanner | axe-core via `@axe-core/playwright` |
| Source checks | GitHub Actions: install, lint, production build, TypeScript |
| Successful source CI after contrast patch | [Run 50001479999](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50001479999), commit `ec18ade...` |
| Latest source CI after QA-script updates | [Run 50002419113](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50002419113), commit `59af428...` |
| Latest repository CI at report completion | [Run 50003957036](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50003957036), commit `fe167995682c8165e507416809b328878b56adf3` — install, lint, build and typecheck passed |
| First completed deployed browser run | [Run 50001037051](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50001037051) |
| Contrast retest / deployment check | [Run 50001948339](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50001948339) |
| Expanded responsive/link/strict axe run | [Run 50002419079](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50002419079) — partial results passed; run stopped at the transaction form due to a client-hydration timing issue in the test runner |
| Stabilized full run | [Run 50003313276](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50003313276) — completed; route, layout, link and preview interactions passed; strict axe failed on six serious contrast findings |
| Latest screenshots and JSON evidence | [QA artifact — screenshots + qa-report.json](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50003313276/artifacts/17091718260) |

The workflow and browser test are saved as:

- `.github/workflows/deployed-browser-qa.yml`
- `scripts/qa/deployed-browser.mjs`

The test uses QA-only route references such as `QA-PREVIEW-NOT-A-REAL-ID`; these are not real records.

## 3. Functional route QA

**52 routes** were requested from the deployed URL. All returned HTTP 200 and each page had a document title and at least one H1. No uncaught browser JavaScript errors were recorded.

The checked route inventory:

- Public: `/`, `/properties`, `/properties/qa-preview-property`, `/properties/qa-preview-property/invest`, `/how-it-works`, `/process`, `/trust`, `/verify-transaction`, `/verify-transaction/QA-PREVIEW-NOT-A-REAL-ID`, `/list-your-property`, `/faqs`, `/about`, `/contact`, `/risk-disclosure`, `/terms`, `/privacy`.
- Account: `/login`, `/register`, `/forgot-password`, `/verify-account`, `/account-type`.
- Investor: `/portfolio`, `/portfolio/overview`, `/portfolio/investments`, `/portfolio/transactions`, `/portfolio/distributions`, `/portfolio/documents`, `/portfolio/settings`, `/portfolio/investments/QA-ONLY-NOT-A-RECORD`.
- Owner/agent: `/owner`, `/owner/dashboard`, `/owner/properties`, `/owner/properties/new`, `/owner/profile`, `/owner/verification`, `/owner/documents`, `/owner/activity`, `/owner/settings`.
- Admin: `/admin`, `/admin/dashboard`, `/admin/reviews/properties`, `/admin/reviews/tokens`, `/admin/reviews/spvs`, `/admin/owners`, `/admin/spvs`, `/admin/properties`, `/admin/users`, `/admin/roles`, `/admin/tokens`, `/admin/distributions`, `/admin/settings`, `/admin/properties/QA-ONLY-NOT-A-RECORD`.

The stabilized deployed browser suite (run 50003313276) reported:

| Check | Result |
|---|---:|
| Route responses | 52 / 52 passed |
| Missing title or H1 | 0 |
| Uncaught JavaScript errors | 0 |
| 390px responsive pages tested | 10 / 10 passed |
| Horizontal overflow at 390px | 0 |
| Mobile menu opens | Passed |
| Mobile menu closes with Escape | Passed |
| Focus returns to menu trigger | Passed |
| Transaction lookup does not send a request | Passed |
| Login form does not authenticate or send information | Passed |
| Seven-step property wizard reaches review | Passed |
| Property submission control remains disabled | Passed |
| POST requests from tested preview interactions | 0 |

The expanded tests checked selected routes at 320px and 768px, plus same-origin links gathered from representative public and workspace pages. All five 320px routes and all five 768px routes passed without horizontal overflow; all 38 unique same-origin links sampled resolved. The earlier run 50002419079 stopped at a client-side status wait before the form had hydrated. The runner's wait/catch was corrected, and stabilized run 50003313276 completed all checks.

The route checks establish HTTP availability and basic page structure; they do not prove that every possible link, control, browser, device or real account journey works.

## 4. Responsive and visual QA

### Completed

- Desktop full-page screenshots were captured for the homepage, properties, Transaction ID, owner listing entry, owner listing wizard and admin dashboard.
- Mobile screenshots were captured for the homepage, properties and owner wizard.
- Representative desktop, mobile homepage, admin dashboard and owner wizard screenshots were visually inspected.
- The inspected screens retain the approved editorial, architectural, information-first direction. No redesign was required based on the sampled screenshots.
- At 390px wide, ten tested pages had no document/body horizontal overflow.
- At 320px and 768px, five selected routes at each width had no horizontal overflow in run 50002419079.
- A representative crawl checked 38 unique same-origin links; all resolved.
- The responsive public navigation behaved as expected with Escape dismissal and focus restoration.

### Not completed

- No full device matrix, browser-engine matrix, 200%/400% zoom and reflow assessment or measured touch-target audit has been completed.
- No complete comparison against all Figma screens was possible. Stage 08 is still partially delivered and its Figma import/rendered review remains deferred.
- Screenshots represent selected states only, not every route and workflow state.

## 5. Accessibility

### Automated audit

The stabilized axe-core scan was run on seven representative routes in [run 50003313276](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50003313276):

`/`, `/properties`, `/verify-transaction`, `/list-your-property`, `/login`, `/owner/properties/new`, `/admin/dashboard`.

The completed strict scan reported one serious `color-contrast` violation on six of the seven audited routes (login had no violations):

| Page | Affected nodes reported |
|---|---:|
| Homepage | 13 |
| Properties | 7 |
| Verify transaction | 7 |
| List your property | 7 |
| Login | 0 |
| Owner property wizard | 2 |
| Admin dashboard | 2 |

The initial QA runner incorrectly treated serious findings as non-blocking when there were no critical findings. That acceptance logic has been corrected: the current runner fails the accessibility check when axe reports any violation. Do not use the earlier `allChecksPassed` field as accessibility sign-off.

### Source correction and deployment mismatch

The following small-text colours were darkened to `#53645a` in `src/app/globals.css`:

- `.hero-record__row span`
- `.hero-record__foot`
- `.workspace-sidebar__label`
- `.site-footer__small`
- `.footer-label`
- `.site-footer__bottom`

The calculated contrast ratios for the updated colour are above 4.5:1 on the relevant sampled surfaces: approximately 4.69:1 on `#d7e1d7`, 6.08:1 on `#fcfbf7` and 5.38:1 on `#eceee7`.

The deployed URL did not yet serve those values during run 50001948339. After waiting 180 seconds with no-cache requests, the browser still measured:

| Selector | Live computed colour | Expected source colour |
|---|---|---|
| `.hero-record__row span` | `rgb(98, 115, 106)` / `#62736a` | `#53645a` |
| `.site-footer__small` | `rgb(120, 134, 125)` / `#78867d` | `#53645a` |
| `.footer-label` | `rgb(130, 144, 134)` / `#829086` | `#53645a` |

**Status:** fixed in GitHub source; not deployed/verified at the supplied Vercel URL. The completed strict scan found six serious `color-contrast` violations (13 homepage nodes, 7 marketplace, 7 transaction lookup, 7 listing entry and 2 each in owner/admin workspaces; login had zero). The hosted contrast findings remain open until the latest source is deployed and axe returns zero violations.

### Manual accessibility not completed

- Full keyboard walkthrough of all routes and controls.
- Screen-reader testing with a supported assistive-technology/browser combination.
- Zoom/reflow and text-spacing checks.
- Complete form error/validation state review.
- Full contrast review across every route and component.

This report does not claim WCAG conformance.

## 6. SEO and technical QA

### Verified

- `/robots.txt` returned HTTP 200 and included disallow rules for account and workspace paths.
- `/sitemap.xml` returned HTTP 200.
- The shared layout defines a site title template and a default meta description.
- Account, private workspace and placeholder detail routes are configured as noindex in source where applicable.
- Sitemap generation is conditional on `NEXT_PUBLIC_SITE_URL`.

### Not verified / blocked

- The canonical production domain has not been confirmed. Do not set `NEXT_PUBLIC_SITE_URL` to the temporary Vercel preview unless Renxt explicitly approves it as canonical.
- Sitemap URL contents, canonical tags, route-by-route descriptions, Open Graph/social preview metadata and structured data have not received a complete crawl.
- No Lighthouse, Core Web Vitals, load/performance or bundle-size measurement has been performed.
- No external-link validation or production search-console submission has been performed.

## 7. Content and visual anti-AI-slop audit

### Copy review

The public homepage, marketplace, process, how-it-works, trust, FAQ, owner submission, about, contact, legal-gated pages, transaction lookup and key portal states were reviewed against the approved voice and factual boundaries.

A targeted repository search found no occurrences of common generic marketing phrases including `seamless`, `elevate`, `unlock`, `empower`, `revolutionary`, `cutting-edge`, `leverage` and `transform`.

The copy is direct and explains what a listing approval, Transaction ID and preview form do and do not establish. Missing entity, legal, contact, property and commercial facts remain explicitly gated or marked `[CLIENT INPUT REQUIRED]`. No testimonials, customer counts, asset values, yields, investment returns or regulatory claims were added.

### Visual review

The sampled screenshots use the approved Paper/Chalk, Pine/Ink and Sage/Clay system with restrained type hierarchy, dividers and purposeful information panels. The review found no arbitrary gradient backgrounds, glassmorphism, decorative blob shapes, meaningless 3D or gratuitous motion. The existing card grids correspond to actual process and role-selection content.

This is a sample visual/content review, not a complete screen-by-screen Figma comparison. Do not treat it as Stage 08 completion.

## 8. Privacy and security boundaries

Targeted repository searches found no `localStorage`, `sessionStorage`, `fetch(`, axios, common analytics SDK references (including gtag, PostHog, Mixpanel or Sentry) or the searched common credential/secret literals. The tested preview interactions issued zero POST requests.

Source inspection confirmed that:

- Transaction ID input is not sent to a service and no record is looked up.
- Login/register/reset UI does not authenticate an account or send form data.
- Owner wizard values remain local to the current page; file selection does not upload documents.
- Admin review and workspace controls do not save decisions or change roles.
- No property, investor, owner, admin, financial or transaction fixture data is fabricated.

This was a targeted source/runtime check, not a professional penetration test, dependency threat model, secret-scanner certification or legal privacy review. Keep the account warning visible and do not enter real credentials or personal data in this preview.

## 9. Issue log

| ID | Severity | Issue / evidence | Recommended action | Status |
|---|---|---|---|---|
| QA-01 | High | Serious text-contrast findings remain on the deployed Vercel URL; live CSS still serves old muted colours. | Redeploy the latest `main` source to Vercel, then rerun the strict axe audit. Confirm the expected `#53645a` computed colour. | Fix committed to source; hosted deployment pending |
| QA-02 | Medium | The responsive checks cover selected routes, not a full browser/device matrix or touch-target audit. | Extend coverage only if the final device/browser support matrix requires it; complete manual touch-target and zoom/reflow review. | Partial — 320px, 390px and 768px samples passed; full matrix open |
| QA-03 | Medium | Full keyboard, screen-reader, zoom/reflow and form-error walkthrough not completed. | Complete a human accessibility review using browser keyboard and assistive technology. | Not tested |
| QA-04 | Medium | Canonical domain, sitemap entries, Open Graph, structured data and full SEO crawl are not confirmed. | Confirm canonical domain and approved public metadata; configure `NEXT_PUBLIC_SITE_URL` only after approval. | Client input / review required |
| QA-05 | High — launch blocker | Terms, Privacy Notice and Risk Disclosure are intentionally gated pending counsel-approved content. | Obtain approved documents, entity details, jurisdiction, controller and contact information before public launch. | Blocked by client/legal input |
| QA-06 | High — launch blocker | Authentication, property inventory, file storage, admin permissions/review actions, investment/payment and Transaction ID data source are not connected. | Keep the site labelled as preview. Production functionality requires separately approved service scope and integration design. | Intentionally out of frontend scope |
| QA-07 | Medium | Inter font files are not bundled; the runtime uses the declared fallback if Inter is unavailable. | Supply the properly licensed Inter family and licence notice before final handoff. | Client asset / licence required |
| QA-08 | Medium | `package-lock.json` is not committed; CI currently uses `npm install`. | Generate and commit the lockfile before relying on deterministic installs. | Open |
| QA-09 | Medium | Stage 08 Figma import, complete Owner/Admin high-fidelity coverage and rendered visual review remain partial. | Complete the deferred design-source review before claiming design-system acceptance. | Deferred from Stage 08 |
| QA-10 | Medium | No measured Lighthouse/Core Web Vitals or broad browser matrix. | Run performance and cross-browser checks on the approved canonical deployment. | Not tested |

## 10. Fixes and repository changes

- Added `scripts/qa/deployed-browser.mjs` for deployed route, navigation, responsive, preview interaction and axe checks.
- Added `.github/workflows/deployed-browser-qa.yml` to run the tests against the staging URL and retain screenshots/report artifacts.
- Corrected the QA runner so serious axe findings cannot be misreported as a complete accessibility pass.
- Added a check that waits for the expected CSS revision to appear on the Vercel URL before treating the hosted style as current.
- Expanded responsive checks to 320px, 390px and 768px and added a representative same-origin link crawl in the current test script.
- Updated muted small-text source colours in `src/app/globals.css` to `#53645a`.

## 11. Stage 12 acceptance

| Acceptance area | Result |
|---|---|
| 52-route availability and page structure | Passed |
| Representative public/account/workspace preview interactions | Passed |
| 390px responsive sample | Passed |
| Mobile menu Escape and focus return | Passed |
| No unintended POST requests from tested preview forms | Passed |
| Screenshot capture and visual sample review | Passed; not a full Figma comparison |
| Strict axe scan | 6 serious color-contrast violations across 6 audited pages; 0 critical; login passed |
| Tablet and 320px checks | Passed on five selected routes at each of 320px and 768px in run 50003313276 |
| Full keyboard and screen-reader audit | Not tested |
| SEO/canonical/OG/performance audit | Partial / not tested |
| Anti-AI-slop copy and visual review | Sample review complete; no generic phrases found in targeted search |
| Privacy/security review | Targeted source/runtime checks complete; no penetration test |
| Production/launch readiness | Not ready; legal inputs and service integrations remain blockers |

**Stage 12 result: Partially delivered.** The route and preview interaction checks are positive, and the sampled 320px, 390px and 768px layouts plus 38 same-origin links passed. The hosted contrast defect has not cleared; the stabilized interaction/strict axe run completed in run 50003313276 and failed only the deployment-colour check and six serious contrast findings, and manual accessibility and full SEO/performance review remain outstanding. The site must not be described as production-ready or as a live investment service.

---

## 12. Next action required for this QA stage

In the Vercel project, confirm that the connected GitHub repository is `rmcool26/171226-v1-renxt` and the deployment branch is `main`. Redeploy the latest `main` branch head. Confirm that its `src/app/globals.css` includes the `#53645a` values for the six selectors listed above; the original source correction is committed in `ec18ade90275e1642aaebd229feb909912953674`. After Vercel completes that deployment, rerun the deployed browser QA workflow and confirm:

1. The homepage hero label, footer small copy and footer labels compute to `rgb(83, 100, 90)`.
2. The strict axe scan returns zero violations on all seven representative pages.
3. The 320px and 768px tests and representative internal-link crawl pass.

Do not close Stage 12 until the deployed contrast retest and the remaining manual checks are either completed or explicitly accepted as deferred.


## 8. Homepage redesign follow-up — 17 December 2026

A visual and content presentation update was implemented in a separate review branch after the user reported that the existing homepage did not feel intuitive, appealing or trustworthy for a prospective investor.

### Changes made (not yet browser-verified)

| Area | Change | QA status |
|---|---|---|
| Hero | Replaced the blank/disconnected property-record mock panel with a custom architectural line illustration, clearly labelled as illustrative. Kept approved brand line and direct marketplace CTAs. | Source updated; rendered screenshot review pending |
| Investor decision path | Added property, legal interest, numbers and exit review rows with source/date guidance. | Source updated; content/legal review still required |
| Marketplace lifecycle | Presents submission, Renxt review, publication and investor review as distinct steps. | Source updated; test links and responsive flow pending |
| Web/mobile access | Added separate web and mobile panels. Web sign-in remains a preview; mobile download route waits for official store links. | Source updated; actual URLs not supplied |
| Trust and transaction | Clarified the limits of publication approval and public Transaction ID lookup. | Source updated; legal review and backend source remain unavailable |
| Responsive design | Added dedicated CSS for tablet/mobile stacking and compact content rows. | CSS source updated; 320px/390px/768px/desktop rendered checks pending |

### Open verification work for this redesign

- Run GitHub Actions install, lint, production build and TypeScript check on the feature branch.
- Capture and inspect desktop, tablet and mobile screenshots for / and check layout/overflow at 320px, 390px, 768px, 1024px and 1440px.
- Run axe on the refreshed homepage and verify text contrast, heading order, SVG accessible name and keyboard focus.
- Check all homepage links and confirm that the mobile CTA and web sign-in labels accurately describe the preview limitations.
- Compare final rendering against the approved brand and Stage 08 design guidance. Do not close the prior deployment/contrast issue solely because source styles have changed.

**Status:** Follow-up design implementation exists on feature/homepage-investor-trust-refresh. All the above browser checks are still pending; no accessibility, responsive or visual pass is claimed for the new revision.


## 9. Hero variant workbench — 18 December 2026

### Static source checks performed
- Confirmed the `stage` homepage imports `HomeHero` from `src/components/home-hero.tsx`.
- Confirmed the homepage resolves the URL parameter `__variant`, allows only `asset-first`, `investor-brief`, and `marketplace-first`, and falls back to `asset-first`.
- Confirmed the Investor Brief variant includes a tab list and tab panel with `aria-selected`, IDs and `aria-controls`.
- Confirmed Marketplace First has a separate selectable property-type panel.
- Confirmed the variants use Renxt palette tokens and responsive CSS.

### Not verified
- Actual rendered Vercel page and screenshots: browser access unavailable here.
- Tab keyboard arrow behavior (tabs are individually focusable but custom arrow-key roving behavior has not been added).
- Console/network errors, cross-browser rendering and route navigation.
- 320px / 390px / 768px / desktop responsiveness.
- axe, contrast and 200% zoom.
- Reduced-motion behavior for all page content (the new picker transition is disabled under reduced motion; the existing site baseline also respects it).

**Result:** source implementation only. Do not mark the hero workbench as visually QA-passed or production-ready.


## 13. One-shot handoff reconciliation — 18 December 2026

### Source-level evidence
- Frontend CI [run 50248839170](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50248839170) completed successfully on baseline commit `0c46bb10088d5902b713093729e2b8db25116b4a`: install, lint, production build and TypeScript.
- The homepage copy and metadata changes in this update are newer than that CI run. Check the new commit's frontend workflow before marking this revision CI-passed.

### Rendered QA blocker
- Stage hero preview [run 50248498358](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50248498358) failed. Chromium reached the configured stage branch alias and received HTTP 200, but `[data-hero-variant="discovery"]` was not present. The test therefore did not validate the rendered page or produce meaningful hero screenshots.
- The latest handoff note records Vercel SSO protection on generated preview aliases. An authorised authenticated browser path or explicitly approved QA bypass is required. Do not disable SSO or change deployment protection without approval.
- The supplied reference endpoint `http://122.176.104.244:3016/` refused the connection from this environment; it was not inspected.

**Stage 12 remains partial.** Historical route/interaction/responsive passes relate to earlier code. They do not replace rendered verification of this updated stage deployment. The preview is not production-ready.


## 14. SSO-aware verification update — 18 December 2026

### Implementation deployment
- Commit `055fa3dcc258c907602ebecc1072c5d4502be36a` is deployed to the stage preview and Vercel reports READY.
- Authenticated Vercel HTML fetch returned HTTP 200, the Discovery hero marker, and the intended homepage content/metadata.
- Ten representative routes returned HTTP 200 with document title and H1: `/`, `/properties`, `/trust`, `/verify-transaction`, `/about`, `/risk-disclosure`, `/login`, `/portfolio`, `/owner/dashboard`, `/admin/dashboard`.

### Why the remote browser test failed
- [Run 50258171402](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50258171402) received HTTP 200 but timed out waiting for `[data-hero-variant="discovery"]`.
- The deployment has Vercel SSO protection. Anonymous GitHub Actions cannot see the authenticated app HTML from the protected branch alias. Do not weaken SSO or share a bearer access URL through source control to force the test to pass.

### Test-suite adjustment
The hero Playwright workflow is being changed to build and start the production app locally in CI and run the 48-variant/state/theme/viewport checks, category interaction, actual 390px overflow sample and reduced-motion check against localhost. This validates the committed application without depending on protected deployment access. The authenticated Vercel HTML check remains a separate deployed smoke check.

### Remaining QA
The above route fetch is an HTTP HTML smoke check, not a full visual browser matrix. Strict axe retest, keyboard/screen-reader walkthrough, zoom/reflow, broad browser matrix and Lighthouse/Core Web Vitals remain open. Stage 12 remains partial, and the preview is not production-ready.


## 15. Local production-build browser QA follow-up — 18 December 2026

The local production-build workflow [run 50260116752](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50260116752) successfully installed Playwright/Chromium, built the Next.js production app, started it on localhost and completed all 48 hero variant/state/theme/canvas checks. The category selection check and actual 390px overflow check also passed. The overall run failed on the reduced-motion assertion because the computed animation-name string was empty for the panel (the illustration returned `none`); it also recorded seven React hydration errors (#418). The saved screenshots were taken before the entrance animations finished and appear faded.

The runner is updated to wait for active CSS animations before capturing screenshots, test reduced motion using active animation objects rather than a single computed string, and record the page URL/stack for any future hydration errors. This follow-up is not yet verified; inspect the next run and its screenshot/report artifact.


## 16. Hydration timing follow-up — 18 December 2026

The second local Chromium run [50260637284](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50260637284) completed all 48 hero combinations with no attribute/state failures, and the category interaction, actual 390px overflow and reduced-motion checks all passed. Five screenshots were captured after the animation wait; the desktop and real-mobile captures are readable. Seven React #418 hydration errors remained, each recorded on review-mode/home route navigation. The runner previously used `waitUntil: "domcontentloaded"` and could navigate again before client hydration settled. It now waits for `networkidle` before each route assertion; this test-timing theory must be confirmed by the next run's error count and diagnostics.


---

## 17. Full Editorial Marketplace homepage — production-build browser QA, 19 December 2026

The user approved a complete homepage redesign. This section records homepage-specific QA using a locally started Next.js production build. It does not replace the broader deployed multi-route audit in this report, which remains partial.

### Test target and source

- Code commit: c39c4f5f48abeaf5a3783434dce22d63b4175d74.
- Frontend source checks: GitHub Actions run 50516418650.
- Local production-build Chromium run: GitHub Actions run 50516418685.
- Browser screenshot/report artifact: 17320664983.

### Homepage coverage

| Check | Result |
|---|---:|
| Hero state/theme/canvas combinations | 16 / 16 |
| Hero viewport widths | 21 |
| Full homepage responsive widths | 13 |
| Interaction/accessibility assertions | 13 / 13 |
| Failed assertions | 0 |
| Browser errors | 0 |
| Failed image responses | 0 |
| Horizontal document overflow | 0 across tested widths |

Full-homepage widths: 320, 390, 650, 768, 850, 900, 1024, 1050, 1180, 1280, 1440, 1648 and 1920px.

### Tested interactions and behaviors

- All three evidence cards synchronise with the active hero image.
- Evidence cards are operable using Enter and Space.
- Automatic image progression works; Pause/Play controls rotation.
- Search and property-category handoffs preserve the selected values in the marketplace route. The result state states that live inventory/search are not connected.
- Homepage FAQ disclosures open and close using native controls.
- Homepage Transaction ID form displays the local-only, non-verifying response; no ID is sent.
- Reduced motion disables autoplay, orbit rotation and the loading spinner loop.
- Mobile illustrative-property disclaimer remains visible above the first evidence card without overlap.
- Heading, body and primary CTA contrast passed sampled checks in light and dark themes.
- Desktop hero first-screen fit passed at large desktop widths, including 1648×928.

### Responsive correction and evidence

The first homepage browser run exposed horizontal overflow from the orbit, rotated architecture/plan visual and closing CTA decoration. These were contained within their respective visual frames. The corrected run confirms zero document overflow at all checked widths.

Full-page desktop/mobile captures and the homepage first-viewport screenshot are included in the browser artifact. This is a local production-build browser run, not an authenticated manual inspection of the external SSO-protected preview.

### Broader QA still open

This browser suite covers the complete homepage. It does not mean the entire Renxt application has completed deployed accessibility QA. Full-site axe, manual screen-reader and keyboard walkthrough, 200% zoom, broad cross-browser testing, Lighthouse/Core Web Vitals, SEO and legal launch review remain open. Live marketplace, authentication, file upload, investment/payment and authoritative Transaction ID services remain disconnected.
