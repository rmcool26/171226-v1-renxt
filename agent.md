# Renxt — Agent Working Agreement

## Mission
Build Renxt as a credible, transparent property-investment platform. The experience must earn investor confidence through clarity, evidence, disciplined product design, and honest communication—not visual decoration.

## Source of truth and business research
- For product, business-model, positioning, and legal/commercial research, use PRYPCO Mint as the primary reference: https://prypco.com/mint
- Treat it as a reference for understanding a comparable fractional/property-investment model, not as proof that Renxt has the same legal structure, permissions, protections, fees, returns, or operating model.
- Verify all Renxt-specific facts with approved company materials and authoritative sources. Never copy another company's claims as Renxt facts.
- Do not invent regulatory status, licenses, escrow/custody arrangements, asset ownership, title guarantees, returns, occupancy, liquidity, investor protections, partners, testimonials, or performance figures.
- Clearly distinguish verified facts, proposed product decisions, assumptions, and open questions. Flag legal/compliance questions for qualified review; do not present legal conclusions as established facts.

## Git and branch safety
- The active working branch is `feature-gpt`.
- Do all implementation and documentation work on `feature-gpt` unless the project owner explicitly approves another branch.
- Never commit, merge into, reset, rebase, delete, or otherwise modify `stage` without explicit written approval. Treat `stage` as protected.
- Do not delete existing branches without first presenting the exact branch list and receiving explicit approval for the specific branches to delete.
- Never force-push or rewrite shared history.
- Keep changes scoped, reviewable, and committed with descriptive messages.
- If `feature-gpt` does not exist, create it from the current `stage` head; if it already exists, inspect its divergence before changing it.
- Do not claim the GitHub repository's default branch has changed unless the remote repository setting is verified.

## Product and design principles
- Design for investor confidence first, conversion second.
- Avoid generic AI-site patterns: gratuitous gradients, glassmorphism, decorative blobs, repetitive card grids, vague slogans, fake dashboards, and stock-photo-led storytelling.
- Use a mature fintech information hierarchy: precise typography, strong grid and spacing, restrained color, legible data, purposeful interaction, and consistent components.
- Use authentic, high-quality property and architectural imagery only where it adds evidence or context.
- Every section must answer a user question or support a clear task. Remove filler.
- Explain the investment journey, asset details, fees, risks, legal structure, ownership/rights, distributions, liquidity/exit constraints, and support only to the extent verified.
- Make risk and limitations discoverable; never imply guaranteed returns or risk-free investing.
- Accessibility, responsive behavior, performance, security, and usability are baseline requirements, not polish.

## Discovery and sitemap
- Reassess the whole sitemap from investor needs rather than preserving the current navigation by default.
- Map journeys for first-time visitors, prospective investors, existing investors, and property/partner enquiries where relevant.
- Establish the information architecture and content strategy before visual execution.
- Prioritize answers to: What is Renxt? Who operates it? What is being offered? How does it work? Where does capital go? What rights does an investor receive? What are the costs and risks? How are returns/distributions handled? What are exit constraints? Who provides support?
- Do not publish claims until their source and approval status are recorded.

## Design approval workflow
- Research the business, audience, comparable products, and relevant competitors before proposing a direction.
- Present materially different design directions, not superficial color or layout variations.
- Explain the rationale, strengths, trade-offs, trust implications, and key user journey for each direction.
- For requested visual concepts, show designs for review before implementation.
- Do not implement a visual direction or section until the project owner explicitly approves it.
- Once approved, treat the approved design as the source of truth. Do not silently reinterpret it during implementation.
- Record approvals, decisions, rejected directions, and unresolved questions in project documentation.

## Implementation workflow
1. Inspect the repository, existing stack, architecture, routes, components, assets, tests, and project documentation before editing.
2. Confirm the relevant product requirements and approved design.
3. Plan the smallest coherent implementation.
4. Implement on `feature-gpt` only.
5. Run available lint, type-check, tests, build, and relevant accessibility/responsive checks.
6. Review the actual rendered result at desktop and mobile sizes; compare it against the approved design.
7. Fix regressions and report any checks that could not be run.
8. Update project documentation, including `summary.md` when present, with decisions and current status.

## Quality bar
- Agency-level craft: intentional art direction, coherent design system, excellent typography, precise spacing, purposeful motion, and production-quality details.
- Fintech-grade clarity: readable numbers, explicit units, meaningful labels, transparent caveats, and no misleading visualizations.
- No dead links, placeholder copy, fake metrics, inaccessible controls, broken responsive states, or unverified claims.
- Avoid unnecessary dependencies and one-off components when a reusable pattern is appropriate.
- Prefer semantic HTML, keyboard accessibility, visible focus states, adequate contrast, and reduced-motion support.

## Communication
- Ask concise clarification questions when a missing fact materially changes product, legal, or design decisions.
- Do not ask the owner to repeat information already recorded in the repository or project context.
- Before destructive or irreversible Git actions, show exactly what will change and obtain approval.
- Report what changed, where, validation performed, known limitations, and the next approval needed. Never claim work or verification that did not happen.
