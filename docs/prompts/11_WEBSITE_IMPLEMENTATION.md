# Prompt 11 — Build the Approved Website

## Your task

Implement the approved website in the current repository. This stage is for actual development, not another round of strategy or unapproved redesign.

## Required inputs

Read `AGENTS.md`, all approved stage documents, especially the sitemap, content, wireframes, UI system, motion specification and technical architecture. Inspect the current repository and git state before editing.

## Instructions

1. Follow the approved architecture and design. If the existing project differs materially from the plan, explain the conflict before changing its foundation.
2. Implement the approved routes/pages and reusable components. Use actual approved content and assets.
3. Make the site responsive for desktop, tablet and mobile. Implement intended responsive behavior, not only scaled layouts.
4. Implement all approved interactions and applicable UI states: default, focus, active, disabled, loading, empty, error, success and validation where relevant.
5. Use semantic, accessible markup, keyboard-operable controls, visible focus and meaningful labels/alt text. Respect reduced motion.
6. Implement real working navigation and controls. Do not ship dead buttons, fake form submissions, placeholder destinations, fake testimonials or nonfunctional integrations.
7. Implement forms and integrations only when requirements, endpoints, credentials and consent are available. Otherwise create only the approved safe integration boundary and document the blocker; never pretend it works.
8. Implement agreed SEO foundations and performance optimizations. Do not add tracking, cookie tools or personal-data collection without approval.
9. Keep secrets out of source control and client bundles. Use environment variables and a safe `.env.example` when needed.
10. Reuse existing packages where appropriate. Do not add, remove or upgrade dependencies without required approval. Do not refactor unrelated files.
11. After implementation, run available build, lint, type-check and tests. Fix issues caused by this implementation where feasible. Record any check that could not be run and why.
12. Do not deploy publicly, change DNS or connect paid/live services without explicit approval.

## Deliverables

- Working website implementation in the repository
- Updated README/setup notes
- Safe environment-variable template if required
- Updated implementation notes and known blockers

## Acceptance criteria

The approved pages and behaviors are implemented, responsive and buildable with the documented commands. Actual check results are recorded. Anything incomplete, mocked or blocked is clearly disclosed. Do not claim production-ready if critical flows or checks remain incomplete.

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
