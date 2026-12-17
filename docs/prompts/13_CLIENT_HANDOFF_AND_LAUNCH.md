# Prompt 13 — Client Handoff and Launch Readiness

## Your task

Prepare the completed project for a professional client handoff and launch. Do not publish or incur costs unless the client explicitly authorizes it.

## Required inputs

Read the project brief, brand guidelines, sitemap/flows, content inventory, technical architecture, QA report, asset/licensing notes and all open decisions.

## Instructions

1. Verify the actual repository state and identify which deliverables exist. Do not list planned work as completed.
2. Prepare a concise client handoff explaining the business/brand direction, website structure, key UX decisions, visual system, features and limitations.
3. Document logo masters/exports, brand colours, typography, asset sources and usage/licensing notes.
4. Document the sitemap, key user journeys, page inventory, component/design-system notes and content requiring client confirmation.
5. Provide local setup, build, test and deployment instructions. Include framework/runtime requirements and safe environment variable names only. Never expose secrets.
6. Include CMS/editor instructions if applicable, integration status, hosting recommendation, domain/DNS/SSL/redirect guidance and backup/rollback considerations relevant to the selected stack.
7. Include SEO launch tasks, privacy/cookie considerations and any required client/legal approvals. Do not provide unsupported legal assurances.
8. Provide the final QA status, known limitations, unresolved defects, credentials/access still required and client acceptance checklist.
9. If deployment has been explicitly approved and tools/credentials are available, follow the approved deployment process. Otherwise stop at launch readiness and provide exact next steps. Never claim the site is live without verifying the public URL.
10. Create or update the project README and handoff documents. Do not create a zip unless the user requests one or it is the agreed delivery format.

## Deliverables

- `docs/12-client-handoff.md`
- Updated `README.md`
- Final deliverables and asset inventory
- Launch checklist and client acceptance checklist
- Explicit list of remaining client inputs/blockers

## Acceptance criteria

A client or receiving developer can understand the delivered work, access the source/assets, run the project and see what remains before launch. Every completion claim is verified. Public launch is not implied unless it happened and was checked.

## Shared rules

- Read the repository-root `AGENTS.md` and all relevant project instructions first.
- Inspect the current repository and relevant files before editing. Preserve user work and existing conventions.
- Work **only on this prompt's stage**. Do not start later stages or add unrelated deliverables.
- Read and respect all completed stage documents. Treat them as the current project source of truth unless the user changes them.
- Separate verified facts, user-provided facts, observations, assumptions and recommendations.
- Never invent company facts, testimonials, customers, awards, certifications, locations, pricing, statistics, legal claims, customer research or product capabilities.
- When facts or assets are missing, use `[CLIENT INPUT REQUIRED]`. Use reversible assumptions only when safe and record them.
- Ask only questions that materially affect this stage. Do not ask for information already present in the brief, repository or previous decisions.
- Save the deliverables in the repository using the paths requested or the project's existing conventions. Do not create empty placeholder files.
- At the end, report files created/changed, decisions, assumptions, blockers and the acceptance-check result. Stop and wait for the next prompt.
