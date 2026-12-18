# Project agent skills

This folder contains project-local agent skills sourced from **https://github.com/jakubkrehel/skills**.

Installed on the `stage` branch on 18 December 2026. The skills retain their original names and instructions. This is a repository-local installation for coding agents that read `.agents/skills/`; it does not enable plugins in the ChatGPT application itself.

## Installed skills

| Skill | Purpose |
|---|---|
| `afk` | Project improvement workflow for unattended/queued work; invoke only when specifically asked. |
| `better-accessibility` | Keyboard, focus, ARIA, semantics, forms, screen reader, zoom and reduced-motion review. |
| `better-colors` | Palette and semantic color token work, including contrast. |
| `better-interface` | Holistic interface review across accessibility, layout, writing, typography, color, UI and motion. |
| `better-layout` | Grouping, alignment, responsive structure, logical properties, RTL and text growth. |
| `better-motion` | Motion decisions and implementation with reduced-motion and performance checks. |
| `better-typography` | Type scale, line lengths, wrapping, truncation, punctuation and font behavior. |
| `better-ui` | Surface, radius, shadow, icon and state polish. |
| `better-writing` | Interface copy, labels, errors, empty states and action guidance. |
| `break` | Stress-test one component against all realistic content/container/state scenarios. |
| `build-design` | Implement a supplied Figma or image design using the existing project system. |
| `explain-interface` | Explain a website or screenshot's visual behavior and implementation. |
| `interface-review` | Review a branch/PR for introduced interface regressions. |
| `state-machine` | Render and inspect a component's complete state set. |
| `upskill` | Audit available project/session history and propose process/tool improvements. Requires complete local session history to meet its full evidence standard. |
| `variant` | Build three meaningful alternatives for one component, selectable by URL parameter on the real page. |
| `viewport-audit` | Audit responsive behavior over a viewport range and retain evidence. |

## Recommended Renxt workflow

1. **Before design changes:** use `interface-review` / `better-interface` for a ranked audit; use `better-layout`, `better-writing`, `better-typography` and `better-colors` as the relevant specialist owners.
2. **One section at a time:** use `variant` to compare meaningful alternatives on one primary axis; do not only recolor the same layout. Get the user's selection before promoting a direction.
3. **After selection:** promote the chosen direction into production code and remove the temporary picker/alternatives.
4. **Interaction QA:** use `state-machine` for product states and `break` for component stress tests. Use `viewport-audit` for broader responsive checks.
5. **Before release:** use `better-accessibility`, `better-motion`, `better-interface` and the existing Stage 12 QA process. Do not report checks as passed when no browser was available.

## Project guardrails

- Preserve Renxt's approved Territory A direction, palette, typography and factual boundaries in `docs/`.
- Do not invent property inventory, property photography, investment returns, fees, ownership structure, legal/regulatory claims, customer metrics or testimonials.
- Never represent publication approval as legal due diligence or investment approval.
- The repository's current site is a frontend preview; do not imply that authentication, listings, transaction lookup, payments or account services are connected.
- Use these skills as procedures, not as permission to install unrelated npm packages, add pages, or redesign the whole site without the user's approval.

## Source and attribution

- Upstream project: https://github.com/jakubkrehel/skills
- Upstream skill list and install method: `npx skills add jakubkrehel/skills`
- Each installed instruction file is retained under its matching folder. Companion references are copied where needed for the Renxt workflow. Review upstream updates before intentionally upgrading this snapshot.
