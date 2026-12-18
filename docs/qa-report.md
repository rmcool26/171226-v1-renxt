# Renxt — QA Report Index

Detailed evidence and issue log: [`docs/11-qa-and-test-report.md](./11-qa-and-test-report.md).

## Confirmed baseline evidence (18 December 2026)
- [Frontend CI run 50248839170](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50248839170) passed install, lint, production build and TypeScript on baseline commit `0c46bb10088d5902b713093729e2b8db25116b4a`.
- Earlier deployed Playwright QA requested 52 routes: all returned HTTP 200 with title and H1; selected responsive and preview interactions passed. This is historical evidence, not current-render verification.
- Strict axe previously reported serious colour-contrast violations on six representative pages. A source CSS fix exists; deployed verification remains open.
- Latest hero browser run [50248498358](https://github.com/rmcool26/171226-v1-renxt/actions/runs/50248498358) failed because HTTP 200 did not contain the expected Discovery marker. The latest handoff notes record Vercel SSO protection.

## Still required
Authenticated browser QA on current stage deployment; strict axe retest; manual keyboard/screen-reader/zoom review; full responsive/browser matrix; Lighthouse/Core Web Vitals; route/content/SEO review after canonical domain approval; legal and integration readiness review.
