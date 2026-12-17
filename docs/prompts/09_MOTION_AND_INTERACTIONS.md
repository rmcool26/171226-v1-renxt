# Prompt 09 — Motion and Interaction Design

## Your task

Specify purposeful motion and interaction behavior for the approved website. Motion must support understanding and feedback, not decorate the site.

## Required inputs

Read the approved brand guidelines, wireframes, UI design system and interactive component inventory.

## Instructions

1. Define the site's motion principles and when motion should/should not be used.
2. Define a motion scale with durations, easing, distances, stagger rules and triggers. Keep it consistent and performant.
3. Specify only relevant interactions: navigation/menu open-close, dropdowns, accordions, tabs, drawers/dialogs, hover/focus feedback, form feedback, image/media transitions, page transitions and scroll effects where justified.
4. For each interaction, document trigger, initial state, transition, final state, interruption behavior and keyboard/touch equivalent.
5. Use the supplied Transitions.dev and relevant skill resources only when they solve a specific interaction need. Inspect current examples/documentation before adopting; do not blindly copy a demo.
6. Avoid scroll hijacking, excessive parallax, perpetual motion, long intro animations, motion that delays content, and hover-only functionality.
7. Specify and implement `prefers-reduced-motion` alternatives where motion is implemented. Do not rely on animation alone to communicate state.
8. If coding, use existing dependencies first. Do not add an animation library without explaining why it is necessary and obtaining approval where required by `AGENTS.md`.

## Deliverables

- `docs/09-motion-specification.md`
- Interaction/transition inventory
- Motion tokens and reduced-motion rules
- Prototype or implementation only if the current task explicitly includes it

## Acceptance criteria

Every motion choice has a user-facing purpose and an accessible fallback. No unnecessary or unapproved effects are introduced.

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
