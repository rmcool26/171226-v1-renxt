# Website from Zero — Prompt Pack

## Purpose

Use this pack to take a business from **a company name and a plain-language description** to a branded, researched, designed, built, tested and client-ready website. The work is divided into small prompts so the AI has one clear objective at a time.

## Start with only two things

- **Company / brand name**
- **What the company does** (plain language is fine)

Everything else is researched, recommended or explicitly marked as an assumption / client input. The AI must not invent facts.

## How to use the pack

1. Put `AGENTS.md` in the project repository root. Keep it there for the entire project.
2. Open the project in the AI coding/design agent. Make sure the agent can read the repository and create/edit files.
3. Start a new project conversation and paste `prompts/00_PROJECT_SETUP.md`. Fill in the company name and business description.
4. Review the resulting brief, questions and assumptions. Answer only the critical questions that affect positioning, scope, legal claims, functionality or launch.
5. Run the remaining prompts **one at a time and in numerical order**. Each prompt reads the outputs from earlier stages and creates the next set of project documents/assets.
6. Review the recommendation and decision gate at the end of each stage. Give approval or corrections before moving to a stage that depends on that decision.
7. Do not ask the AI to run all prompts in one response. The repository documents are the source of truth, not a long chat transcript.

## Prompt sequence

| Order | Prompt | Main outcome |
|---|---|---|
| 00 | Project setup | Project context, workspace audit and working rules |
| 01 | Discovery and scope | Business brief, goals, assumptions, requirements and scope |
| 02 | Market and competitor research | Evidence-backed market, audience and competitor findings |
| 03 | Brand strategy | Positioning, audience value proposition, voice and brand direction |
| 04 | Visual identity and logo | Logo system, colour, typography and brand guidelines |
| 05 | Sitemap and UX architecture | Sitemap, navigation, user journeys and page inventory |
| 06 | Content strategy and copy | Content model, page outlines and specific website copy |
| 07 | UX wireframes | Page wireframes, behavior, responsive logic and state inventory |
| 08 | UI design system | High-fidelity visual direction, components and responsive screens |
| 09 | Motion and interactions | Motion principles, interaction details and reduced-motion behavior |
| 10 | Technical architecture | Stack recommendation, architecture, integrations and build plan |
| 11 | Website implementation | Actual responsive website and functional features |
| 12 | QA and anti-AI-slop audit | Verified tests, accessibility, performance, SEO and quality fixes |
| 13 | Client handoff and launch | Client-ready documentation, assets and launch instructions |

## Important workflow rules

- **One stage at a time.** The AI must not silently jump ahead or generate deliverables for later stages.
- **Save work in the repository.** Produce the artefacts and assets, not just a chat answer. Do not create empty files merely to match a folder tree.
- **Use the agreed source of truth.** Read prior stage documents before making downstream decisions. When something changes, update dependent documents and note the decision.
- **Ask only material questions.** If a missing detail can be safely researched or handled as a reversible assumption, record it and continue. Mark missing factual content `[CLIENT INPUT REQUIRED]`.
- **Research must be real.** Record source URLs and dates. Separate verified facts, observations, hypotheses and recommendations. Do not invent research, statistics, customer feedback or competitor findings.
- **No generic AI output.** The anti-AI-slop rules in `AGENTS.md` apply to strategy, copy, visual design and implementation.
- **Options should be meaningful, not repetitive.** Explore up to three genuinely distinct strategic directions where useful. Recommend one. Do not create three superficial versions of every page or UI state.
- **Do not deploy or spend without approval.** Public deployment, domain/DNS changes, paid services, real-data integrations and irreversible actions require explicit approval.
- **Report truthfully.** Never claim a file, feature, test, integration or deployment exists unless it has actually been created and verified.

## Recommended repository structure

Adapt this to the selected framework and the actual scope. Do not force a structure onto an existing repository.

```text
project-root/
├── AGENTS.md
├── README.md
├── docs/
│   ├── 00-project-context.md
│   ├── 01-project-brief.md
│   ├── 02-research-and-competitors.md
│   ├── 03-brand-strategy.md
│   ├── 04-brand-guidelines.md
│   ├── 05-sitemap-and-ux-architecture.md
│   ├── 06-content-strategy-and-copy.md
│   ├── 07-ux-wireframes-and-states.md
│   ├── 08-ui-design-system.md
│   ├── 09-motion-specification.md
│   ├── 10-technical-architecture.md
│   ├── 11-qa-and-test-report.md
│   ├── 12-client-handoff.md
│   └── decisions-and-assumptions.md
├── public/
│   ├── brand/
│   └── assets/
└── src/  (or the framework's equivalent)
```

## What counts as completion

A stage is complete only when its listed outputs have been created or the agent has clearly stated why a deliverable is blocked. Each stage must end with:

1. Completed outputs and exact file paths.
2. Important decisions and assumptions.
3. Open client inputs or blockers.
4. A concise quality check against the stage's acceptance criteria.
5. The next prompt number, without starting that next stage.

## Reference skills and resources

Use these as optional references. Inspect only those relevant to the current task, check current documentation and licensing before adopting/installing anything, and do not install everything by default.

1. Transitions and motion patterns: https://github.com/Jakubantalik/transitions.dev and https://transitions.dev/
2. Frontend library discovery: https://libraries.dev/
3. AI design and motion skills: https://github.com/benjitaylor/skills
4. Design skill discovery: https://www.tasteskill.dev/
5. Interface design, motion, typography, colour, layout, accessibility and UX writing skills: https://github.com/jakubkrehel/skills
6. UI-focused AI skills: https://aiforui.dev/skills

These are reference sources, not mandatory dependencies. Select a resource only when it solves a defined problem. Do not claim to have inspected or used a resource unless you actually did.
