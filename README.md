# Renxt frontend

A frontend-only Next.js preview for the Renxt property marketplace and its investor, owner/agent and admin workspaces. The complete public homepage has passed local production-build Chromium QA and source CI on the stage branch. Broader deployed multi-route QA is still partial; see the Stage 12 QA report (docs/11-qa-and-test-report.md) for results and open issues.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Preview boundary

The current build is a navigable UI demonstration. It does not connect to an authentication service, property inventory, file storage, admin workflow, investment/payment service or transaction lookup provider.

- Do not enter real credentials or sensitive personal information.
- Property inventory and portal records are not connected.
- Wizard fields are provisional examples; no listing is submitted or saved.
- Files may be selected locally for interface demonstration, but are not uploaded.
- Investment, reviewer decisions and Transaction ID verification cannot complete in this preview.
- Workspace links are preview navigation only, not authentication or authorization.

No fabricated property listings, investor accounts, financial values, yields, testimonials or transaction records are included.

## Implementation status

The complete Editorial Marketplace homepage is implemented on stage, including the hero, category discovery, investment-information sections, process timeline, local transaction lookup preview, investor/owner pathways, FAQ, closing CTA and footer. It has passed the homepage-specific Chromium production-build matrix. The wider UI also covers property detail and investment-review templates, public Transaction ID lookup, account entry, investor views, owner/agent listing wizard and admin review templates. See [Stage 11 implementation notes](docs/11-implementation-notes.md) and the [Stage 12 QA report](docs/11-qa-and-test-report.md) for route coverage, preview boundaries, CI results and remaining QA.

## Brand assets

The approved SVG logo variants and base design tokens are preserved in `public/brand/`. Inter font files have not been bundled. Obtain and include the unmodified licensed Inter family with its SIL Open Font License notice before production handoff.

## Configuration

Copy `.env.example` to `.env.local` only after the public domain is confirmed. No environment variable is required to run the preview.

## Deployment

Current Vercel stage branch alias: https://171226-v1-renxt-git-stage-rmcool26s-projects.vercel.app/. The project has Vercel SSO protection enabled; authorised project access may be required to view generated preview aliases. The previously documented v1-171226stage.vercel.app URL is not the current stage target. The 171226-v1-renxt.vercel.app hostname remains mapped to an older deployment and must not be used as proof of the latest stage code. The canonical production domain and production deployment approval remain unconfirmed. Do not treat this frontend preview as a live investment service.

## Project references

- `docs/05-sitemap-and-ux-architecture.md`
- `docs/06-content-strategy-and-copy.md`
- `docs/07-ux-wireframes-and-states.md`
- `docs/08-ui-design-system.md`
- `docs/09-motion-specification.md`
- `docs/10-technical-architecture.md`
- `docs/11-implementation-notes.md`
- `docs/11-qa-and-test-report.md` (Stage 12 QA, evidence and issue log)