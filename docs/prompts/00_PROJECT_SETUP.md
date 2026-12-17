# Prompt 00 — Project Setup and Context

## Your task

Set up the project context for a new company website. At this point, I may have only the company name and a short description of what it does. Do not design or code the website yet.

## Inputs

- Company / brand name: `[ENTER NAME]`
- What the company does: `[DESCRIBE IN PLAIN LANGUAGE]`
- Optional context (fill only what is known): market/geography, audience, business model, competitors, current assets, deadline, budget, preferred technology or hosting.

## Instructions

1. Read `AGENTS.md`. Inspect the workspace, repository, existing files, assets and available tools. Determine whether this is genuinely a new/empty project or an existing project.
2. Create a concise project context document using only the supplied facts. Record unknowns rather than guessing.
3. Establish a working `docs/` structure only where useful. Do not scaffold a framework or install dependencies at this stage.
4. Identify the types of research and deliverables the project will need based on the business category.
5. List only critical questions that cannot reasonably be answered through research or reversible assumptions. Group them under `Must answer now`; move non-critical questions to `Can confirm later`.
6. Confirm the project will proceed through the numbered prompt pack, one stage at a time.

## Deliverables

- `docs/00-project-context.md`
- A short repository/workspace audit, either in that document or the existing project notes.
- A list of critical questions and safe assumptions.

## Acceptance criteria

The document clearly distinguishes supplied facts from unknowns and hypotheses. No logo, colour palette, sitemap, UI, code or invented business claims are produced in this stage.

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
