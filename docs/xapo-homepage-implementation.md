# Renxt homepage — Xapo Bank reference adaptation

**Date:** 22 December 2026  
**Branch:** `feature-gpt`  
**Scope:** Public homepage route (`/`) and shared header presentation only.

## Reference reviewed

User-supplied reference: https://www.xapobank.com/en

The page content reviewed presents a premium financial-services homepage with:
- Compact navigation organised around product, benefits, company and resources.
- A proposition-led hero with a primary conversion action and supporting visual.
- Alternating editorial product/benefit sections.
- A dedicated protection/security and customer-support narrative.
- A proof/credentials area, membership/payment explanation, testimonials and closing conversion.
- Editorial content, support, newsletter and a multi-column legal/resource footer.

This implementation uses the reference's broad page rhythm and hierarchy as inspiration. It does not copy Xapo's text, source code, brand assets, logos, exact visual identity, distinctive artwork or proprietary composition. The inspected web extraction exposed page content and section order; a full-resolution reference screenshot/browser inspection was not available in this environment.

## Renxt page plan and reference-to-code map

| Renxt section | User question answered | Implementation |
| --- | --- | --- |
| Navigation | Where can I explore, learn or enquire? | Shared `SiteHeader`; Properties, How it works, Investment model and Trust links, with secondary owner, login and discovery actions. |
| Hero | What is Renxt and what should I do first? | `RenxtHomepage` proposition-led split hero and primary Properties action. |
| Property discovery | Are there approved opportunities to review? | Honest empty marketplace state; links to `/properties`. |
| Contractual interest | What does the token represent? | Contractual-model explanation; exact rights are not assumed; link to `/investment-model`. |
| Evidence and risks | What should I inspect before deciding? | Editorial review rows linking to property, investment-model and trust information. |
| Public workflow | How does a property reach investor review? | Four confirmed stages: submission, publication review, approved publication, investor review. |
| Owner pathway | How can an owner/agent submit a property? | Secondary owner/agent section linking to `/list-your-property`. |
| Closing CTA | What is the next investor action? | Return to Properties; no fake application or investment action. |
| Footer | Where are supporting and legal resources? | Existing shared `SiteFooter` retained. |

## Files changed

- `src/app/(public)/page.tsx` — replaces the temporary reconstruction notice with the new homepage component and updates metadata.
- `src/components/renxt-homepage.tsx` — new homepage content and section structure.
- `src/components/site-header.tsx` — applies a home-specific class without changing navigation behavior or other routes.
- `src/app/globals.css` — removes stale neutral-state styles and the previous rejected home-header style block; adds scoped homepage and responsive styles using existing Renxt tokens.
- `171226_chat_summary.md` — current state, preflight record, verification and next authorised step.

## Asset and product constraints

- Existing Renxt logo assets and brand tokens are retained. No Xapo images, logos, badges, awards or third-party assets are used.
- No approved Renxt property photography was present in `public/`. The hero reserves a clearly labelled non-production photography frame; it is not presented as a listing.
- No inventory, property name, address, price, token minimum, yield, return, fee amount, testimonial, company credential, regulator badge, protection promise, investor eligibility or exit right is invented.
- Xapo-specific banking features, ratios, security claims, awards, testimonials, membership payments and newsletter collection are omitted because they are not Renxt facts or approved functionality.
- The public marketplace, investment execution, account services and live data remain disconnected.

## Design and anti-slop decisions

- Preserves Territory A: Inter / Inter Display, Pine, Ink, Paper, Sage and limited Clay accent.
- Uses an asymmetric split hero, alternating dark/light editorial sections, thin rules, clear hierarchy and one primary investor action.
- No generic logo strip, testimonial carousel, fabricated metrics, decorative gradient, glass panel, floating 3D, fake property dashboard or unneeded motion.
- Mobile uses a deliberate single-column sequence; the review list and section index reflow instead of shrinking desktop columns.

## Skills and libraries

- `better-layout`: page hierarchy, section grouping and responsive reflow.
- `better-typography`: display scale, line length, hierarchy and mobile wrapping; Inter remains unchanged.
- `better-writing`: factual copy, action labels and the explicit empty state.
- `better-accessibility`: semantic sections/navigation, native links, labelled visual placeholder and reduced-motion-safe transitions.
- `better-interface`: cross-domain review of copy, layout, type, semantics and interaction scope.
- `variant` was not used because the user approved direct implementation rather than requesting alternatives. `break` and `better-motion` were not warranted by this static homepage.
- Transitions.dev, Libraries.dev/Border Beam, Stageshow, Taste Skill and AI for UI were reviewed in Section 59; no dependency, animation or visual effect was justified here.

## Verification

- Targeted ESLint on the changed route, component and header: passed.
- TypeScript check: passed.
- Production build: passed; Next.js generated the route table successfully.
- Full-repository ESLint: not clean due to existing errors in contact, how-it-works, investment-model and list-your-property pages, plus existing warnings. These unrelated files were not changed.
- `git diff --check`: passed.
- Production server smoke test: homepage returned HTTP 200 and the expected hero, discovery, investment-model, evidence and process headings were present in the server-rendered HTML.
- Rendered browser screenshot comparison and mobile browser interaction QA: not run; no browser binary was available in the sandbox. Source/build checks are not a substitute for rendered QA.
- No deployment was made.
