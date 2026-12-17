# Prompt 01 — Business Discovery, Website Goals and Scope

## Your task

Turn the available company context into a clear, actionable website project brief. Do not start competitor research, brand design, page design or coding yet.

## Required inputs

Read:
- `docs/00-project-context.md`
- Any user answers to the critical questions
- `AGENTS.md`

## Instructions

1. Summarize what the company actually does in plain language. Identify its likely category and business model, marking uncertain conclusions as hypotheses.
2. Define the website's primary job. Examples may include lead generation, explaining a service, selling products, booking, customer support or publishing information. Recommend one primary conversion and only relevant secondary actions.
3. Identify likely audience segments, their needs, triggers, questions, objections and trust requirements. Treat these as audience hypotheses until validated; do not present invented personas as interviewed research participants.
4. Define business goals and measurable website success indicators. Do not invent target values or baseline data.
5. Create a requirements backlog grouped into must-have for launch, should-have and later/optional. Explain the reason for priority.
6. Define the initial project scope: page/functionality categories likely needed, content/assets required, out-of-scope items and dependencies.
7. Create an assumptions and open-questions register. Identify client inputs needed for factual claims, contact details, pricing, case studies, policies, product/service specifics, legal pages and integrations.
8. Identify risks such as unclear offer, regulated claims, sensitive data, payments, account access or complex integrations.
9. Recommend the next stage's research questions. Do not answer those questions without evidence in this stage.

## Deliverables

- `docs/01-project-brief.md`
- `docs/decisions-and-assumptions.md` (create or update)
- A prioritized requirements list and initial scope.

## Acceptance criteria

A stakeholder can understand the business context, website purpose, likely audience, primary conversion, agreed scope and unresolved facts. No visual identity or UI design is created.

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
