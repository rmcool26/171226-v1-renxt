# Renxt — High-Fidelity UI and Design System

**Stage:** 08 — High-fidelity UI and design system  
**Status:** **Partially delivered — not complete**  
**Prepared:** 17 December 2026  
**Approved brand direction:** Territory A — Clarity before commitment  
**Approved brand line:** “Know the asset. Understand the interest.”  
**Source of truth:** Stage 04 brand guidelines, Stage 05 Revision 2 sitemap, Stage 06 copy, Stage 07 UX wireframes and the decision register.  
**Design file:** [Renxt — High-Fidelity UI & Design System](https://www.figma.com/design/jRRMn5qB7BB1eb2ZaMiHlH)  
**Active prompt:** \`docs/prompts/08_UI_DESIGN_SYSTEM.md\`

---

## 1. Stage result and delivery boundary

Stage 08 translates the approved Renxt identity and low-fidelity UX into a high-fidelity visual system. The selected direction is one coherent editorial, architectural and information-first interface. The UI is designed for a property marketplace and connected role-based frontend portals; it is not an enquiry-only website.

### 1.1 What is saved

The Figma file contains three pages, within the current Figma Starter plan's page limit:

1. **00 — Foundations & Components**
   - 31 editable Figma variables in the \`Renxt / Color\`, \`Renxt / Spacing\` and \`Renxt / Radius\` collections.
   - 10 Inter text styles.
   - Editable Button component set: Primary, Secondary and Tertiary.
   - Editable Status tag component set: Approved, Under review, Changes requested and Closed.
   - Text field / Default component.
   - Property listing card component.
   - One visual foundations specimen frame (1440 × 1540), inspected at presentation size.

2. **01 — Public & Investor**
   - 11 editable high-fidelity screen frames:
     - Home — Desktop 1440
     - Home — Mobile 390
     - Explore properties — Desktop 1440
     - Property detail — Desktop 1440
     - Investment review — Desktop 1440
     - How it works — Desktop 1440
     - Trust — Desktop 1440
     - Verify transaction — Desktop 1440
     - Supporting public page templates — Desktop 1440
     - Investor portfolio — Desktop 1440
     - Investor portfolio — Mobile 390

3. **02 — Owner & Admin**
   - Page created, but high-fidelity Owner/Agent and Admin frames are **not confirmed as saved**. Do not treat it as a completed design deliverable.

The Figma Starter plan's MCP call limit was reached during this work. The Owner/Admin composition stopped before successful completion and could not be inspected or verified. The tablet layouts are specified below but do not yet have separate high-fidelity Figma frames.

### 1.2 What is not complete

- High-fidelity Owner/Agent portal screens.
- High-fidelity Renxt Admin/Reviewer screens.
- Tablet-specific high-fidelity frames.
- Visual review of all 11 Public/Investor frames after composition. The foundations specimen alone was visually inspected.
- Complete component states and detailed Figma variants for every interactive state listed in this document.
- Real property photographs and documents. No approved inventory imagery was provided in the inputs used for the designs.
- Production code, HTML prototype, APIs, integrations or backend services. None were started.

**Stage 08 acceptance result: partial.** The foundations and initial public/investor screens are saved; the full multi-role high-fidelity design coverage required by Prompt 08 has not yet passed acceptance. This is not a Stage 08 completion sign-off.

---

## 2. Visual direction

### 2.1 One recommended direction — Clarity before commitment

Use a restrained editorial system that feels like a considered property information service: precise, calm, architectural and legible. The interface should help a visitor understand a property, inspect the information available and recognise the difference between a published listing, a private account record and a public transaction record.

The design expresses the approved line through:
- Strong, well-spaced information hierarchy.
- Clear property identity and status.
- Source/date annotations next to meaningful facts.
- Distinct public, investor, owner/agent and reviewer workspaces.
- Deliberate action hierarchy, especially around investment confirmation and administrative decisions.
- Quiet surfaces and precise dividers rather than decorative effects.

No second visual territory is proposed. There is no unresolved styling choice that requires superficial alternative concepts.

### 2.2 Visual principles

| Principle | Interface treatment |
|---|---|
| Information before decoration | Use labels, facts, sources, dates and section headings to carry hierarchy. |
| Property first | The property and its evidence are the visual focus on marketplace pages; avoid crypto or generic fintech motifs. |
| Quiet confidence | Paper/Chalk backgrounds, Ink typography, Pine actions and limited Clay emphasis. |
| Visible status | Label review, publication and transaction states in plain language. Do not rely on colour alone. |
| Responsible decisions | Keep disclosures and review comments near high-consequence actions. |
| Editorial rhythm | Consistent alignment, open margins, measured type scale and thin rules. |
| Distinct workspaces | Public header, investor account, owner/agent workspace and admin workspace each have a clear navigation context. |

### 2.3 Avoid

Do not introduce arbitrary gradients, glassmorphism, glow, floating blobs, random 3D illustrations, repeated bento layouts, oversized rounded cards, gold/black luxury clichés, house/key/coin marks, blockchain graphics or generic stock property images presented as Renxt assets. Do not copy the AstonGreens demo brand, sample data or demo visual treatment from the workflow recording.

---

## 3. Design tokens

The values below translate the Stage 04 brand system into website UI tokens. The original brand token file remains the source for the core colour and spacing values: \`public/brand/renxt-tokens.css\`.

### 3.1 Colour primitives

| Token | Hex | Primary use |
|---|---|---|
| \`renxt-ink\` | \`#172723\` | Main headings, body text, wordmark and important record values. |
| \`renxt-pine\` | \`#244B40\` | Primary brand colour and main action surface. |
| \`renxt-paper\` | \`#F5F3EC\` | Main page background. |
| \`renxt-chalk\` | \`#FCFBF7\` | Cards, forms, document panels and secondary surfaces. |
| \`renxt-sage\` | \`#D9E3DA\` | Quiet highlighted section, selected navigation and informational notice surfaces. |
| \`renxt-muted-green\` | \`#596C63\` | Secondary copy on Paper or Chalk. |
| \`renxt-clay\` | \`#82442F\` | Limited accent, metadata emphasis and selected warnings. |
| \`renxt-border\` | \`#D7DED6\` | Dividers, input boundaries and subtle separation. |
| \`renxt-white\` | \`#FFFFFF\` | Reversed text and utility contrast. |
| \`color-action-primary-hover\` | \`#1B3C33\` | Primary action hover/focused interaction treatment, not a new brand colour. |

### 3.2 Semantic colour roles

| Semantic role | Value / alias | Use |
|---|---|---|
| Text primary | Ink / \`--color-text-primary\` | Body and headings. |
| Text secondary | Muted Green / \`--color-text-secondary\` | Supporting text on Paper/Chalk. |
| Text accent | Clay / \`--color-text-accent\` | Small accents and selected emphasis on light surfaces. |
| Page surface | Paper / \`--color-surface-page\` | Main canvas. |
| Card surface | Chalk / \`--color-surface-card\` | Content panels. |
| Subtle surface | Sage / \`--color-surface-subtle\` | Selected rows, notices and secondary emphasis. |
| Default border | Border / \`--color-border-default\` | Inputs, dividers and panels where separation is useful. |
| Primary action | Pine / \`--color-action-primary\` | Main CTA. |
| Primary action hover | \`#1B3C33\` / \`--color-action-primary-hover\` | Hover state. |
| On primary action | White / \`--color-on-action-primary\` | Primary action label. |

### 3.3 Colour application rules

- Paper and Chalk are the majority surfaces; do not turn every section Pine.
- Use Ink for all primary reading text.
- Use Muted Green only on Paper or Chalk for normal-size secondary text.
- Do **not** use Muted Green on Sage for normal-size text. Stage 04 measured this pairing at 4.25:1, below AA for normal text.
- Use White text on Pine actions.
- Use Clay sparingly on light surfaces; do not use it as a full-page background.
- Do not treat status as colour alone. Always include a visible text label and, where appropriate, an icon or short description.
- The Stage 04 contrast calculations are colour-pair checks, not proof of full website conformance. Check all actual component, hover, focus, disabled and validation combinations.

### 3.4 Typography

**Selected family:** Inter. Stage 04 specifies Inter for the UI and Inter Display for large headings/wordmark. In the Figma environment, Inter Display was not available in the font catalogue. The Figma styles therefore use Inter consistently. The supplied master logo remains the source of the approved wordmark artwork; it is not re-typeset in the UI.

| Style token | Family / weight | Size / line height | Use |
|---|---|---:|---|
| Display / 01 | Inter 600 | 48 / 56 px | Main homepage statement or campaign-scale heading. |
| Display / 02 | Inter 600 | 36 / 44 px | Major page/section statement. |
| Heading / 01 | Inter 600 | 28 / 36 px | Page heading. |
| Heading / 02 | Inter 600 | 22 / 30 px | Section heading. |
| Heading / 03 | Inter 600 | 18 / 26 px | Panel or content subsection. |
| Body / Large | Inter 400 | 18 / 28 px | Page intro and prominent supporting copy. |
| Body / Default | Inter 400 | 16 / 24 px | Default reading text. |
| Body / Small | Inter 400 | 14 / 20 px | Supporting details and secondary information. |
| Label / Default | Inter 500 | 12 / 16 px | Form labels, metadata, table headers and captions. |
| Numbers / Tabular | Inter 500 | 16 / 24 px | Financial values, dates and comparable figures; use tabular numerals. |

Typography rules:
- Use sentence case for headings and controls.
- Reserve uppercase for short metadata labels and utility identifiers.
- Avoid wide text blocks for dense legal, investment or property evidence.
- Use tabular numerals for prices, units, quantities, dates and IDs.
- Do not use italics as the only way to communicate a caveat.
- Keep the original Inter font and SIL Open Font License 1.1 when a future build bundles the typeface. Font files are not included in the repository or Figma handoff.

### 3.5 Spacing

Use the 4 px foundation and the existing brand rhythm.

| Token | Value | Typical use |
|---|---:|---|
| \`space-1\` | 4 px | Icon/label micro-gap, fine alignment. |
| \`space-2\` | 8 px | Related inline items. |
| \`space-3\` | 12 px | Form label/input grouping, compact list rows. |
| \`space-4\` | 16 px | Default field padding and component spacing. |
| \`space-6\` | 24 px | Card padding, related sections. |
| \`space-8\` | 32 px | Section inner spacing. |
| \`space-12\` | 48 px | Major section separation. |
| \`space-16\` | 64 px | Large editorial section separation. |

Use 8 px as the common rhythm while preserving the available 4/12 px increments when necessary. Do not force every gap to the same size.

### 3.6 Shape, borders and elevation

| Token | Value | Use |
|---|---:|---|
| \`radius-control\` | 3 px | Buttons and input fields. |
| \`radius-card\` | 4 px | Property and content cards. |
| \`radius-panel\` | 6 px | Larger grouped panels. |
| Default divider | 1 px Border | Table rules, section dividers and panel separation. |
| Elevation | Rare, subtle | Use a restrained 0 1px 3px shadow at 8% Ink only when layering needs clarity. |

Prefer alignment and divider rules over shadows. Do not use pill-shaped controls as the default.

---

## 4. Layout system and breakpoints

These are Stage 08 layout recommendations to make the Stage 07 responsive structure implementable. They are not claims about a current production frontend.

### 4.1 Grid and page width

| Viewport | Grid | Page treatment |
|---|---|---|
| Desktop | 12 columns | Content max width 1288 px; 24 px gutters; centred layout. At 1440 px the working side margin is approximately 76 px. |
| Tablet | 8 columns | 24 px outer padding; 20 px gutters; navigation and sidebars condense where needed. |
| Mobile | 4 columns | 16–24 px outer padding; 16 px gutters; single-column content and full-width primary actions where appropriate. |

Maximum text measure for editorial copy should be constrained to around 720–860 px even when the overall content container is wider. Dense evidence panels and data tables may use the available content width.

### 4.2 Breakpoints

Use these initial implementation breakpoints and validate them against real content during the later responsive build:

- **Mobile:** 0–767 px.
- **Tablet:** 768–1279 px.
- **Desktop:** 1280 px and above.

The Figma mobile frames use a 390 px viewport. At intermediate widths, use fluid sizing and switch navigation/layout based on content fit rather than relying on device labels alone.

### 4.3 Responsive behavior

- Public header: desktop horizontal navigation; tablet condensed navigation; mobile menu/drawer with clear links and visible marketplace and account entry.
- Homepage: desktop asymmetric hero with text and a property-record information panel; mobile stacked hero and panel.
- Marketplace: desktop grid and filter row; tablet fewer columns and filters may wrap; mobile single-column cards and a compact filter drawer/stack.
- Property detail: desktop gallery/content with a clearly separated investment summary; tablet stack or narrow the side summary; mobile stack with the primary action after the essential terms and disclosures.
- Investment review: desktop form and review summary side-by-side; tablet summary may move below or collapse; mobile one step at a time with summary accessible before confirmation.
- Editorial pages: desktop constrained content; tablet narrower line length; mobile single-column sections.
- Verification: focused form/result; full-width field and button on mobile.
- Investor portal: desktop persistent sidebar and record table; tablet compact navigation; mobile drawer and labelled record cards.
- Owner portal: desktop sidebar and step rail; tablet condensed stepper; mobile one-step-at-a-time wizard with concise progress.
- Admin portal: desktop persistent navigation and review tables; tablet collapsible navigation/compact table; mobile detail-first flow with record cards and confirmation before decisions.

Do not simply shrink a desktop screen. Change information order and controls to fit the task at the smaller width.

---

## 5. Component system

Components should share one consistent visual grammar across the public, investor, owner/agent and admin workspaces. Reuse should not erase the distinct navigation and privacy context of each portal.

### 5.1 Header and navigation

**Public header**
- Uses the primary logo on Chalk/Paper with its original aspect ratio.
- Desktop links: Properties, How it works, Trust, Verify transaction, Portfolio, List your property and Log in.
- Properties remains directly visible and routes to \`/properties\`.
- Mobile navigation opens a drawer/menu. Keep Properties and Verify transaction easy to find.
- Do not insert unapproved links or unsupported marketing claims.

**Workspace shell**
- A clear top bar with Renxt identity and a workspace label.
- Separate navigation for Investor, Owner/Agent and Admin.
- Persistent sidebar on desktop; compact/drawer navigation on smaller widths.
- Active state uses Sage and Pine text; do not rely on a coloured left border alone.
- Only show actions/sections that are present in the approved route inventory and available to the role.

### 5.2 Buttons and links

| Variant | Visual | Use |
|---|---|---|
| Primary | Pine fill, White label, 3 px radius | One main action per section/form state. |
| Secondary | Chalk fill, Border outline, Pine label | A consequential but alternative action. |
| Tertiary | Text action, no filled surface | Low-emphasis navigation or secondary action. |
| Destructive | Clay/red semantic treatment only when needed | Reject/cancel/destructive actions; always paired with a clear label and confirmation. |

Button specification:
- Default desktop height 48 px; compact portal actions may use 44 px when dense data rows require it.
- Horizontal padding 16–20 px.
- Label 14 px Inter 600.
- A visible focus indicator must be present and must not rely only on the hover fill.
- Disabled state must be clearly distinguished by reduced contrast and interaction state, not merely by removing the label.
- Avoid more than one primary button in a decision panel unless the user must take a distinct multi-step action.

Links use Pine on light surfaces, clear underlining on hover/focus, and descriptive link text. Do not use “click here”.

### 5.3 Form controls

**Text input**
- Persistent label above the control; placeholder is not a label.
- Default field height 48–54 px; control radius 3 px; Chalk/White surface; Border stroke.
- Helper text directly below the field.
- Validation message adjacent to the relevant field and announced by assistive technology in implementation.
- Required/optional status must be explicit.
- Do not imply a real upload, identity check or saved state until a connected service confirms it.

**Select, date, search, textarea**
- Same label, border, padding, radius and focus language.
- Search controls may include a search icon; icon must not be the only accessible label.
- Long description or review comments use a textarea with visible character/validation guidance only when the form rules are confirmed.

**Wizard controls**
- Use a numbered progress indicator with the current step stated in text.
- Desktop: visible step rail and form content; mobile: “Step X of 7” summary with current step label.
- Save draft and Continue are separate actions.
- Before submission, show a review summary and declaration checkboxes.
- Submission confirmation must state that submitting is not approval or publication.
- The seven step labels are:
  1. Owner identity
  2. Property identification
  3. Property details
  4. Legal and encumbrance
  5. Property valuation
  6. Investment / allocation details
  7. Declarations and review

The mandatory fields, legal statements, file limits and jurisdiction-specific details remain [CLIENT INPUT REQUIRED].

### 5.4 Cards and property information

**Property listing card**
- Client-approved property image.
- Approved/public status.
- Property title and location.
- Category where supplied.
- Information-updated timestamp.
- View property action.
- Optional price, minimum amount, allocation or rental information only when supplied by a live, approved record with source, date, currency/unit and disclosures.

The Figma component uses dynamic field placeholders and a clearly labelled client-image slot. It is not an example of an existing Renxt property.

**Property detail sections**
- Gallery and identity.
- Property overview and facts.
- Legal interest/title-holder explanation.
- Valuation, source and date.
- Documents and diligence evidence.
- Investment/availability terms where approved.
- Fees, risks and exit conditions.
- Investment CTA only when the listing and offer are approved/open.

Present each fact with its source and date when relevant. Distinguish operator-provided statements, independent reports, historical actuals and projections.

### 5.5 Status tags and notices

- Status tag always includes a visible word label.
- Colour reinforces the state but never carries the meaning alone.
- Use approved operational language; map statuses from the authoritative record source.
- Provisional labels: Draft, Submitted, Under review, Changes requested, Resubmitted, Approved, Published/Live, Rejected, Closed/Unpublished.
- Do not display a private submission status in public marketplace cards.
- Notices use a thin left rule or restrained surface tint, not large coloured banners by default.
- Error and warning messages explain what happened and the available next action.

The Figma component currently shows Approved, Under review, Changes requested and Closed variants. The full set of operational states still needs to be authored/validated.

### 5.6 Tables and record lists

- Tables use clear column headings, consistent numeric alignment and thin horizontal rules.
- Desktop row height target: 52–56 px, with enough breathing room for status and action.
- Keep primary identifier and status easy to scan.
- Avoid dense grids, tiny text and unnecessary vertical cell borders.
- Tablet may reduce optional columns or provide horizontal overflow only where the table remains usable and labelled.
- Mobile converts rows into labelled record cards. Show the key identifier, status and main action first; stack secondary facts below.
- Public transaction results expose only approved public fields.
- Admin/private tables must not expose personal information beyond what the task and role require.

### 5.7 Accordions, tabs, drawers and dialogs

- Accordions group related FAQs or long property evidence sections. Headings are text labels; expand/collapse affordance is visible and keyboard accessible.
- Tabs are used only for sibling content at the same hierarchy (for example, property details/documents) and not as a replacement for page navigation.
- Drawers are used for mobile navigation, filter controls or secondary contextual details.
- Dialogs are reserved for high-consequence confirmation, destructive actions or a focused decision requiring context.
- Dialog contains a clear title, consequence text, relevant detail/field, explicit cancel/confirm actions and focus management.
- Reject and Request Changes require reason/comment entry before confirmation where the approved review policy requires it.
- Do not show an admin success confirmation until the underlying record reports a saved decision.

### 5.8 Media and icons

- Use the actual Renxt SVG logo variants from \`public/brand/\`; do not redraw or distort the mark.
- Use simple line icons with consistent 1.75–2 px stroke and restrained geometry.
- Avoid emoji, coin/blockchain icons, generic line-house imagery and mixed icon packs.
- Use client-owned, commissioned or properly licensed documentary/editorial photography.
- The current Figma property image slots are placeholders pending client assets. They must be replaced before any final handoff presenting real property inventory.

---

## 6. Screen coverage and page mapping

### 6.1 Public website

| Route / template | Figma coverage | Notes |
|---|---|---|
| \`/\` | Desktop + Mobile high-fidelity frames saved | Uses Stage 06 homepage headline and copy. |
| \`/properties\` | Desktop high-fidelity frame saved | Listing empty state and filter structure. Populated listing grid still needs approved inventory assets/data. |
| \`/properties/:propertySlug\` | Desktop high-fidelity frame saved | Dynamic facts, source, investment and image slots remain unpopulated. |
| \`/properties/:propertySlug/invest\` | Desktop high-fidelity frame saved | Review form and summary; commercial/legal fields remain gated. |
| \`/how-it-works\` | Desktop high-fidelity frame saved | Uses submission → review → approved publication → visitor review journey. |
| \`/process\` | Supporting public template frame | Detailed steps only after process facts are confirmed. |
| \`/trust\` | Desktop high-fidelity frame saved | Includes limits of approval and Transaction ID lookup. |
| \`/verify-transaction\` | Desktop high-fidelity frame saved | ID format and public record source remain unconfirmed. |
| \`/verify-transaction/:transactionId\` | Result template within verification frame | Dynamic result and privacy states; not an actual transaction. |
| \`/portfolio\` signed-out gate | Not separately designed as a dedicated frame | Login gate behavior is covered by Stage 07; visual frame remains outstanding. |
| \`/list-your-property\` | Not separately designed as a dedicated frame | Route entry and role distinction remain part of public coverage; visual frame remains outstanding. |
| \`/about\` | Supporting public template frame | Company status/legal entity and team are client inputs. |
| \`/faqs\` | Supporting public template frame | Answers requiring legal or commercial facts remain gated. |
| \`/contact\` | Supporting public template frame | Verified contact details and consent text remain client inputs. |
| \`/risk-disclosure\`, \`/terms\`, \`/privacy\` | Supporting legal template frame | Placeholder/counsel-gated content only; not publish-ready. |

### 6.2 Account entry

The following Stage 05/07 routes need visual coverage within the shared account template:
- \`/login\`
- \`/register\`
- \`/forgot-password\`
- \`/verify-account\`
- \`/account-type\`

They are not separately authored as Figma high-fidelity frames in this partial delivery. Use a narrow centered form on desktop and full-width fields with page padding on mobile. Account types, eligibility and verification meaning remain subject to client inputs.

### 6.3 Investor portal

| Route / template | Figma coverage | Notes |
|---|---|---|
| \`/portfolio\` overview | Desktop + Mobile high-fidelity frames saved | Empty state; totals use em dashes, not fictional metrics. |
| \`/portfolio/investments\` | Shared table/list pattern only | Dedicated screen outstanding. |
| \`/portfolio/investments/:investmentId\` | Shared detail pattern only | Dedicated screen outstanding. |
| \`/portfolio/transactions\` | Shared table/list pattern only | Dedicated screen outstanding. |
| \`/portfolio/distributions\` | Shared table/list pattern only | Dedicated screen outstanding. |
| \`/portfolio/documents\` | Shared table/list pattern only | Dedicated screen outstanding. |
| \`/portfolio/settings\` | Shared account template only | Dedicated screen outstanding. |

### 6.4 Owner and agent portal — not yet high fidelity

Required screens remain outstanding:
- \`/owner/dashboard\`
- \`/owner/properties\`
- \`/owner/properties/new\` — seven-step wizard
- \`/owner/properties/:propertyId/edit\`
- \`/owner/properties/:propertyId\`
- \`/owner/properties/:propertyId/history\`
- \`/owner/profile\`
- \`/owner/verification\`
- \`/owner/documents\`
- \`/owner/activity\`
- \`/owner/settings\`

Use the shared workspace shell and the component rules in this document. Keep property owner and submitting agent distinct. Do not imply that the UI itself performs KYC or verifies identity.

### 6.5 Renxt admin/reviewer portal — not yet high fidelity

Required screens remain outstanding:
- \`/admin/dashboard\`
- \`/admin/owners\` and \`/admin/owners/:ownerId\`
- \`/admin/spvs\` and \`/admin/spvs/:spvId\`
- \`/admin/properties\` and \`/admin/properties/:propertyId\`
- \`/admin/reviews/properties\`
- \`/admin/reviews/tokens\` — provisional internal route/label only
- \`/admin/reviews/spvs\`
- \`/admin/roles\`
- \`/admin/users\` and \`/admin/users/:userId\`
- \`/admin/tokens\` and \`/admin/tokens/:tokenId\` — provisional internal terminology
- \`/admin/distributions\`
- \`/admin/settings\`

Admin screens need a decision-first review detail view: submission summary, owner/agent, property data, legal/encumbrance, valuation, investment/allocation data, documents, declarations, review history and the deliberate decision panel. The exact permission matrix is [CLIENT INPUT REQUIRED].

---

## 7. State and interaction visual specification

Figma has a subset of the states below as examples. The rest are design specifications pending completion of the role-based high-fidelity frames and component variants.

### 7.1 Marketplace and property

| State | Visual treatment |
|---|---|
| Loading | Stable skeletons matching final card geometry; no fictional property labels, numbers or prices. |
| Results | Only listings approved for publication and marked publicly available by the authoritative source. |
| Filtered empty | “No properties match your search.” with Clear filters. |
| No inventory | “There are no properties available to view right now. Please check again later.” |
| Error | “We couldn't load the property listings. Please try again.” plus retry. |
| Closed/fully allocated | Neutral closed status; no active Invest action. |
| Draft/submitted/changes requested/rejected | Never shown on public marketplace pages. |
| Property details unavailable | Label unavailable fields clearly; do not replace with guessed values. |

### 7.2 Investment journey

- Show legal interest/instrument, price, amount/units, fees, risks and disclosure before confirmation.
- Never invent a minimum amount, price, allocation, fee, yield, holding period or exit term.
- Do not imply a payment was started or completed in the visual prototype.
- Pending, success, failed and reversed states must only display when supplied by the authoritative transaction source.
- A pending state must explain the record has not reached a final status and should prevent accidental duplicate attempts where the actual product requires it.
- Success must identify the real confirmed reference; a mock success animation is not acceptable.

### 7.3 Public Transaction ID lookup

| State | Required treatment |
|---|---|
| Initial | Transaction ID field, helper text and Verify action. |
| Required/invalid | Inline field-level validation. Exact ID pattern remains [CLIENT INPUT REQUIRED]. |
| Loading | “Looking up this transaction…” |
| Found/confirmed | “A public record matching this Transaction ID is available.” Show approved public fields only. |
| Pending | “This transaction is recorded as pending. Its status may change when the record is updated.” |
| Failed | “The record shows that this transaction did not complete.” |
| Reversed/cancelled | Explain that the public record shows a reversal/cancellation. |
| Not found | “We couldn't find a public record for this Transaction ID. Check the ID and try again.” |
| Restricted | “This record cannot be displayed publicly.” |
| Unavailable/error | Explain that lookup is unavailable and offer retry. |

Privacy boundary: do not expose investor identity, email, phone, KYC/identity documents, source-of-funds/bank information, wallet balances or private portfolio/account information. An ID lookup is a record check; it does not independently prove identity, legal ownership, suitability, title or future investment outcome. Do not say “blockchain verified” unless the chain/network/hash and validation are confirmed.

### 7.4 Owner and agent

- Draft: edits can be resumed if permitted.
- Submitted / Under review: show the exact status and timestamp from the record.
- Changes requested: highlight reviewer comments and relevant sections; resubmission requires deliberate confirmation.
- Approved: say “approved for publication”, not “legally verified”.
- Published: show public URL only when the listing is actually live.
- Rejected: show the decision reason only where policy permits.
- Closed/unpublished: remove public Invest action and explain the listing is no longer published.
- Upload validation, draft save error and submission error remain field- and action-specific.
- A successful “submitted” state is not an “approved” state.

### 7.5 Admin and reviewer

- Queue states include waiting, assigned, empty, error and unavailable.
- Review detail presents evidence/source/date before the decision actions.
- Approve for publication, Request changes and Reject submission are visually distinct, explicit actions.
- Do not use adjacent small icon-only buttons for decisions.
- Request Changes and Reject provide a reason/comment field and confirmation.
- Admin success appears only after the record confirms that the decision was saved.
- Error must say no status change has been confirmed.
- Restrict identity, contact and legal documents to authorised review roles.
- Show role/permission limitations before an unavailable action is reached.

### 7.6 Tables, document lists and account states

- Empty and error messages use the approved Stage 06 copy.
- Do not fabricate account totals, activity, history, distribution periods, payment dates or documents.
- Document access is not achieved by merely hiding a link; actual permissions are a backend responsibility and remain out of scope here.
- Mobile transforms the row into a labelled record card with the primary identifier, status and one main action.

---

## 8. Accessibility and interaction requirements

These requirements follow Stage 07 and must be validated on the finished screens and later in the implementation:

- Maintain readable contrast in default, hover, focus, selected, disabled, error and success states.
- Do not rely on colour alone for status or form validation.
- Provide a visible keyboard focus style for every interactive element.
- Use semantic headings in order and persistent form labels.
- Ensure dialogs/drawers have accessible names, focus management and keyboard dismissal where appropriate.
- Give icons accessible labels when they perform an action; decorative icons should be hidden from assistive technology.
- Provide sufficiently large touch targets; target at least 44 × 44 px for primary mobile interactions.
- Keep important content visible without horizontal scrolling at 390 px.
- Ensure sticky actions do not cover risk disclosures, form errors or table content.
- Respect reduced-motion preferences. This visual delivery does not introduce motion effects.
- Recheck contrast for all actual UI pairings; palette-level contrast is not a complete accessibility audit.

---

## 9. Asset inventory and provenance

| Asset | Source | Status / use |
|---|---|---|
| Primary Renxt logo | \`public/brand/logo-primary.svg\` | Approved Stage04 master SVG; actual vector geometry reused in Figma public headers. |
| Standalone symbol | \`public/brand/symbol.svg\` | Approved Stage04 asset; used in the public marketplace empty-state treatment. |
| Mono/reversed/stacked lockups | \`public/brand/\` | Available for appropriate light/dark/document applications; preserve exact aspect ratio and artwork. |
| Core colour tokens | \`public/brand/renxt-tokens.css\` | Source of truth for core brand values. |
| Inter font | \`public/brand/README.md\` and Stage04 references | Figma uses available Inter styles. Font binaries are not bundled; obtain the original licensed files for implementation. |
| Property photography | Client-provided/commissioned/licensed asset required | Not available in the supplied design inputs. Figma frames retain explicit client-asset placeholders. |
| Property/legal/valuation documents | Renxt/client-supplied material required | Not available. Do not fabricate examples or use demo documents. |
| Real property data | Approved Renxt listing record required | Not supplied. Dynamic placeholders remain in Figma; not inventory. |
| Transaction details | Authoritative transaction source and approved public field list required | Not supplied. Figma uses schema placeholders and privacy notes, not a real transaction. |
| Testimonials, partner marks, ratings, certification badges | Verified client evidence required | None added. |

No external stock property images were used or represented as Renxt inventory. If licensed assets are later commissioned, record the source, licence/permissions, property identity, capture date where relevant and approved publication use.

---

## 10. Implementation notes for the later frontend build

This document is a design specification; production implementation has not started. The final frontend stack remains to be confirmed in its relevant stage.

Recommended implementation conventions:
- Keep CSS custom properties aligned with \`public/brand/renxt-tokens.css\`.
- Maintain semantic token names rather than scattering hard-coded hex values across components.
- Use semantic HTML and shared responsive layout primitives.
- Keep public, investor, owner/agent and admin shells distinct while sharing form, button, table and status primitives.
- Use real, typed data only when it arrives from the approved service/source; do not fill the UI with plausible test values and then present them as fact.
- Separate public transaction DTO/fields from private investor account fields. Public route rendering must not have access to private identity/KYC/bank fields.
- Do not implement hidden or decorative actions as if they work. Each action must be connected to the correct later-approved service.
- Preserve keyboard, screen-reader and reduced-motion requirements during build.

No framework, state library, API contract or backend architecture is selected in this stage.

---

## 11. Responsive and state coverage checklist

### Completed in the current design file
- [x] Three-page Figma structure within Starter plan limit.
- [x] Core colour, spacing and radius variable collections.
- [x] Ten text styles using Inter.
- [x] Button, status tag, text field and property listing card components.
- [x] Visually reviewed foundations specimen.
- [x] Desktop homepage frame.
- [x] Mobile homepage frame.
- [x] Desktop marketplace frame with empty inventory state.
- [x] Desktop property detail frame.
- [x] Desktop investment review frame.
- [x] Desktop How It Works frame.
- [x] Desktop Trust frame.
- [x] Desktop Transaction ID verification/result template.
- [x] Supporting public page template board.
- [x] Desktop investor portfolio empty-state frame.
- [x] Mobile investor portfolio empty-state frame.

### Still required to pass Stage 08
- [ ] Visually inspect each saved Public/Investor frame at presentation scale and correct any spacing, clipping or hierarchy issues.
- [ ] Desktop and mobile signed-out account entry screens.
- [ ] Dedicated List Your Property entry page.
- [ ] Dedicated public Portfolio sign-in gate.
- [ ] Dedicated Investor investments, detail, transactions, distributions, documents and settings screens.
- [ ] Owner/Agent dashboard and properties list.
- [ ] Complete responsive seven-step Owner/Agent property wizard, including review and submission states.
- [ ] Owner/Agent detail, history, edit, profile, verification, documents, activity and settings screens.
- [ ] Admin dashboard, owner/SPV/property management and detail screens.
- [ ] Admin property review queue/detail and deliberate decision dialogs.
- [ ] Admin investment structure/SPV review queues.
- [ ] Admin property role and user management screens.
- [ ] Admin investment records and distributions screens.
- [ ] Admin settings screen.
- [ ] Tablet-specific high-fidelity layouts for representative public, investor, owner and admin templates.
- [ ] Full state/variant review for focus, loading, error, success, validation, permission and empty cases.
- [ ] Real approved Renxt property photography and documents added after receipt.
- [ ] Contrast, keyboard, screen-reader and responsive QA of the completed visual screens.

---

## 12. Client inputs still required

The high-fidelity design can continue with neutral structure, but these inputs are needed to finalise content, data fields and some controls:

1. Official company spelling/pronunciation, legal entity and operating status.
2. Incorporation jurisdiction and property jurisdictions.
3. Actual investor legal instrument, title holder, issuer/entity and investor rights.
4. Approved public property fields, property categories, minimum/optional data, sources and date rules.
5. Real property photographs and documents with publication permission.
6. Owner/agent mandatory fields, authority requirements and exact upload checklist/file constraints.
7. Review policy, reviewer role matrix, decision rules and publication statuses.
8. Transaction ID format, source of truth, status meanings and approved public field list.
9. Approved pricing, units/amount rules, fees, eligibility, risk and exit terms for each offer.
10. Distribution policy, calculation basis and confirmed record/payment statuses.
11. Verified contact channels and counsel-approved terms, privacy and risk content.

These gaps must not be filled with demo values, guesses or generic legal copy.

---

## 13. Stage 08 acceptance check

| Prompt 08 requirement | Result |
|---|---|
| One coherent visual direction based on approved brand | Complete |
| Website-specific colour, spacing, typography, radii, borders and layout tokens | Documented and created as Figma variables/styles |
| Reusable components and variants | Foundation subset created; complete role/page component inventory remains |
| High-fidelity public and investor screens | Partial; 11 editable frames saved, not all routes covered |
| High-fidelity owner/agent screens | Not completed |
| High-fidelity admin/reviewer screens | Not completed |
| Desktop, tablet and mobile coverage | Partial; desktop and selected mobile frames saved, tablet frames not authored |
| Applicable visual states | Specified; only a subset represented as Figma examples |
| Approved copy and factual asset use | Followed in authored public frames; real property assets remain unavailable |
| Accessibility and responsive rules | Specified; full visual/component QA remains |
| Asset inventory | Documented |
| Complete prompt acceptance | **Not passed — Stage 08 remains in progress** |

### Stage 08 stop point

Foundations and initial Public/Investor designs are saved in the Figma file. The remaining high-fidelity work is the Owner/Agent and Admin/Reviewer portals, outstanding public/account/investor route templates, tablet layouts, state/component variants and full screen-by-screen visual QA.

The current Figma Starter plan MCP call limit prevented finishing and verifying those remaining screens during this pass. Do not mark Stage 08 complete or move to Stage 09 until the outstanding work is delivered and checked.

**Next authorised work within Stage 08:** complete the outstanding frames and validations listed in Section 11. Do not start a later stage in this pass.
