# Prompt 10 — Technical Architecture and Build Plan

## Your task

Plan how to build the approved website. Do not start full implementation yet.

## Required inputs

Read the project brief, sitemap, content, UI design system, motion specification, integrations and repository constraints.

## Instructions

1. Inspect the repository, existing framework, package scripts, dependencies, routes, deployment constraints and team maintenance needs. For a genuinely new project, state that no existing stack is present.
2. Recommend an appropriate frontend/backend/CMS approach based on page complexity, content editing, integrations, performance, security, hosting costs and long-term maintenance. Do not choose fashionable technology without justification.
3. Compare only a small number of realistic stack choices when the decision is material. Recommend one and explain trade-offs.
4. Define routes, templates, component architecture, content/data model, asset strategy, state handling, form behavior, API/integration boundaries and environment variables.
5. Identify what can be static, what requires server-side behavior and what needs third-party services or credentials.
6. Define SEO foundations, accessibility approach, performance strategy, security basics, privacy/data collection constraints, error handling and testing approach.
7. Recommend hosting/deployment options and cost implications. Do not purchase services or deploy.
8. List dependencies/packages proposed and why they are required. Do not install packages during this stage.
9. Create an implementation sequence with milestones and acceptance criteria. Highlight blockers and client inputs.

## Deliverables

- `docs/10-technical-architecture.md`
- Stack recommendation and trade-off summary
- Route/component/data/integration outline
- Proposed dependencies and hosting approach
- Implementation plan and technical risks

## Acceptance criteria

A developer can understand how to implement the approved experience and what is needed. No production implementation, paid service or public deployment is performed.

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
