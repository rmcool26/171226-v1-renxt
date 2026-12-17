# Prompt 12 — QA, Accessibility, SEO and Anti-AI-Slop Audit

## Your task

Audit the implemented website as a critical senior UX designer, accessibility reviewer, frontend QA engineer and brand/content editor. Find and fix issues within the approved scope. Do not use the audit as permission for a redesign.

## Required inputs

Read `AGENTS.md`, the approved brief, brand/UI rules, content, implementation notes and current repository state.

## Audit checklist

1. **Functional QA:** test all routes, navigation, buttons, links, menus, forms, validations, error/success states, dialogs and interactions.
2. **Responsive QA:** inspect representative desktop, tablet, mobile and narrow widths. Check overflow, wrapping, touch targets, content order and responsive navigation.
3. **Accessibility:** review semantic landmarks/headings, keyboard navigation, focus visibility, labels, accessible names, alt text, contrast, zoom/reflow and reduced-motion behavior. Report the checks actually completed; do not claim WCAG conformance without a proper assessment.
4. **Visual QA:** compare implementation to approved designs. Check spacing, typography, hierarchy, alignment, imagery, cropping, component consistency and all applicable states.
5. **Content anti-slop audit:** find vague buzzwords, empty marketing phrases, repeated headlines/CTAs, filler, unsupported claims, invented facts, awkward or generic copy. Rewrite only using verified facts and approved voice. Mark missing proof as `[CLIENT INPUT REQUIRED]`.
6. **Visual anti-slop audit:** remove arbitrary gradients, random blobs, unnecessary glass effects, meaningless 3D, generic card grids, excessive rounding, decorative icon lists and motion without a user purpose. Preserve approved design intent; do not make subjective redesign changes without approval.
7. **SEO and technical QA:** inspect titles, descriptions, heading hierarchy, canonical behavior if applicable, sitemap/robots, Open Graph, structured data accuracy, broken links/assets, console/network errors and performance. Report measured values only when tools actually measure them.
8. **Privacy/security:** check for exposed secrets, unsafe form behavior, unnecessary tracking or unintended personal-data collection. Flag legal/privacy matters for qualified review.
9. Create an issue log with severity, reproduction steps, recommended fix, status and whether the issue was fixed.
10. Fix critical/high-priority defects caused by the implementation when they can be safely fixed within scope. Ask before broader changes.

## Deliverables

- `docs/11-qa-and-test-report.md`
- Issue log with severity and status
- Anti-AI-slop audit summary (copy and visual)
- Actual build/lint/test results and responsive/accessibility checks
- Updated files for fixes made

## Acceptance criteria

The report accurately distinguishes passed, failed, not tested and blocked items. Critical issues are fixed or clearly disclosed. No unsupported compliance, performance or launch claims are made.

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
