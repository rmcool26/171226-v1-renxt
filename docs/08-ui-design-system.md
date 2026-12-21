# Renxt — High-Fidelity UI and Design System

**Stage:** 08 — High-fidelity UI and design system  
**Status:** **Partially delivered — not complete**  
**Prepared:** 17 December 2026  
**Approved brand direction:** Territory A — Clarity before commitment  
**Approved brand line:** “Know the asset. Understand the interest.”  
**Source of truth:** Stage 04 brand guidelines, Stage 05 Revision 2 sitemap, Stage 06 copy, Stage 07 UX wireframes and the decision register.  
**Design file:** [Renxt — High-Fidelity UI & Design System](https://www.figma.com/design/jRRMn5qB7BB1eb2ZaMiHlH)  
**Active prompt:** `docs/prompts/08_UI_DESIGN_SYSTEM.md`

---

## 1. Stage result and delivery boundary

Stage 08 translates the approved Renxt identity and low-fidelity UX into a high-fidelity visual system. The selected direction is one coherent editorial, architectural and information-first interface. The UI is designed for a property marketplace and connected role-based frontend portals; it is not an enquiry-only website.

### 1.1 What is saved

The Figma file contains three pages, within the current Figma Starter plan's page limit:

1. **00 — Foundations & Components**
   - 31 editable Figma variables in the `Renxt / Color`, `Renxt / Spacing` and `Renxt / Radius` collections.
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
   - Page created in the Figma file, but no Owner/Admin frames were successfully saved there because the Starter-tier MCP call limit blocked further edits.
4. **Supplemental editable SVG source in the repository**
   - 27 standalone SVG screen artboards are saved under `design/stage-08/`.
   - Nine composite route SVG atlases are saved; they contain 33 grouped editable route screens for account states, all owner-wizard steps, investor access/settings, owner verification, Owner/Admin details, review dialogs and mobile layouts.
   - Three additional component/workflow state boards show 49 specimen states for controls, marketplace/owner/investment feedback and public Transaction ID lookup.
   - In total, the repository holds 39 SVG source files: 27 standalone artboards, nine route atlases and three component/workflow state boards.
   - These are editable vector source, not flattened screenshots, and have not been imported into the Figma file.

The Figma Starter plan's MCP call limit remains active. The SVG artboards and atlases were authored and saved directly in GitHub as an alternative delivery format. All 39 SVG files were read back and passed structural and source-level bounds checks after four layout corrections (tablet dashboard, tablet wizard, mobile marketplace text and mobile investment atlas), with the later route and state boards also passing the same checks. The audit found no remaining negative-size or out-of-viewport rectangles and no estimated text-bound overflows. A rendered-canvas/browser visual QA pass has not yet been completed.

### 1.2 What is not complete

- Complete route-by-route high-fidelity coverage for every Owner/Agent and Admin/Reviewer screen. The standalone artboards and nine atlas files cover the principal Owner/Admin detail routes and key decisions, but not every permission variant or interactive state.
- Dedicated Figma frames for Owner/Agent, Admin/Reviewer, tablet and the supplemental account/investor templates. The SVG source remains in GitHub and has not been imported into Figma.
- Per-step validation, upload, confirmation and error variants for the full owner wizard; the seven step designs are represented, but the state inventory is not fully drawn.
- Visual inspection of every Figma and SVG artboard at presentation scale. The Figma foundations specimen alone has been screenshot-inspected; SVGs have passed structural checks only.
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

The values below translate the Stage 04 brand system into website UI tokens. The original brand token file remains the source for the core colour and spacing values: `public/brand/renxt-tokens.css`.

### 3.1 Colour primitives

| Token | Hex | Primary use |
|---|---|---|
| `renxt-ink` | `#172723` | Main headings, body text, wordmark and important record values. |
| `renxt-pine` | `#244B40` | Primary brand colour and main action surface. |
| `renxt-paper` | `#F5F3EC` | Main page background. |
| `renxt-chalk` | `#FCFBF7` | Cards, forms, document panels and secondary surfaces. |
| `renxt-sage` | `#D9E3DA` | Quiet highlighted section, selected navigation and informational notice surfaces. |
| `renxt-muted-green` | `#596C63` | Secondary copy on Paper or Chalk. |
| `renxt-clay` | `#82442F` | Limited accent, metadata emphasis and selected warnings. |
| `renxt-border` | `#D7DED6` | Dividers, input boundaries and subtle separation. |
| `renxt-white` | `#FFFFFF` | Reversed text and utility contrast. |
| `color-action-primary-hover` | `#1B3C33` | Primary action hover/focused interaction treatment, not a new brand colour. |

### 3.2 Semantic colour roles

| Semantic role | Value / alias | Use |
|---|---|---|
| Text primary | Ink / `--color-text-primary` | Body and headings. |
| Text secondary | Muted Green / `--color-text-secondary` | Supporting text on Paper/Chalk. |
| Text accent | Clay / `--color-text-accent` | Small accents and selected emphasis on light surfaces. |
| Page surface | Paper / `--color-surface-page` | Main canvas. |
| Card surface | Chalk / `--color-surface-card` | Content panels. |
| Subtle surface | Sage / `--color-surface-subtle` | Selected rows, notices and secondary emphasis. |
| Default border | Border / `--color-border-default` | Inputs, dividers and panels where separation is useful. |
| Primary action | Pine / `--color-action-primary` | Main CTA. |
| Primary action hover | `#1B3C33` / `--color-action-primary-hover` | Hover state. |
| On primary action | White / `--color-on-action-primary` | Primary action label. |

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
| `space-1` | 4 px | Icon/label micro-gap, fine alignment. |
| `space-2` | 8 px | Related inline items. |
| `space-3` | 12 px | Form label/input grouping, compact list rows. |
| `space-4` | 16 px | Default field padding and component spacing. |
| `space-6` | 24 px | Card padding, related sections. |
| `space-8` | 32 px | Section inner spacing. |
| `space-12` | 48 px | Major section separation. |
| `space-16` | 64 px | Large editorial section separation. |

Use 8 px as the common rhythm while preserving the available 4/12 px increments when necessary. Do not force every gap to the same size.

### 3.6 Shape, borders and elevation

| Token | Value | Use |
|---|---:|---|
| `radius-control` | 3 px | Buttons and input fields. |
| `radius-card` | 4 px | Property and content cards. |
| `radius-panel` | 6 px | Larger grouped panels. |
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
- Properties remains directly visible and routes to `/properties`.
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

- Use the actual Renxt SVG logo variants from `public/brand/`; do not redraw or distort the mark.
- Use simple line icons with consistent 1.75–2 px stroke and restrained geometry.
- Avoid emoji, coin/blockchain icons, generic line-house imagery and mixed icon packs.
- Use client-owned, commissioned or properly licensed documentary/editorial photography.
- The current Figma property image slots are placeholders pending client assets. They must be replaced before any final handoff presenting real property inventory.

---

## 6. Screen coverage and page mapping

### 6.1 Public website

| Route / template | Figma coverage | Notes |
|---|---|---|
| `/` | Desktop + Mobile high-fidelity frames saved | Uses Stage 06 homepage headline and copy. |
| `/properties` | Desktop high-fidelity frame saved | Listing empty state and filter structure. Populated listing grid still needs approved inventory assets/data. |
| `/properties/:propertySlug` | Desktop high-fidelity frame saved | Dynamic facts, source, investment and image slots remain unpopulated. |
| `/properties/:propertySlug/invest` | Desktop high-fidelity frame saved | Review form and summary; commercial/legal fields remain gated. |
| `/how-it-works` | Desktop high-fidelity frame saved | Uses submission → review → approved publication → visitor review journey. |
| `/process` | Supporting public template frame | Detailed steps only after process facts are confirmed. |
| `/trust` | Desktop high-fidelity frame saved | Includes limits of approval and Transaction ID lookup. |
| `/verify-transaction` | Desktop high-fidelity frame saved | ID format and public record source remain unconfirmed. |
| `/verify-transaction/:transactionId` | Result template within verification frame | Dynamic result and privacy states; not an actual transaction. |
| `/portfolio` signed-out gate | Not a dedicated frame | Login gate behavior is covered by Stage 07; a route-specific gate visual remains outstanding. |
| `/list-your-property` | Desktop SVG artboard saved | Owner and agent entry routes are distinct; eligibility and required evidence remain client inputs. |
| `/about` | Supporting public template frame | Company status/legal entity and team are client inputs. |
| `/faqs` | Supporting public template frame | Answers requiring legal or commercial facts remain gated. |
| `/contact` | Supporting public template frame | Verified contact details and consent text remain client inputs. |
| `/risk-disclosure`, `/terms`, `/privacy` | Supporting legal template frame | Placeholder/counsel-gated content only; not publish-ready. |

### 6.2 Account entry

The account routes now have vector source coverage:
- `/login` — standalone desktop SVG artboard.
- `/register`, `/forgot-password`, `/verify-account` and `/account-type` — four individually grouped screen views in `account-states-atlas.svg`.

The atlas uses the Stage 06 wording. The exact password policy, code channel/length/expiry/resend rules, legal consent readiness and account eligibility remain [CLIENT INPUT REQUIRED]. SPV / company representative must remain hidden unless confirmed.

### 6.3 Investor portal

| Route / template | Figma coverage | Notes |
|---|---|---|
| `/portfolio` overview | Figma desktop + mobile frames; signed-out gate in SVG atlas | Empty state; totals use em dashes, not fictional metrics. |
| `/portfolio/investments` | Desktop SVG artboard saved | Empty records state; no fictional totals. |
| `/portfolio/investments/:investmentId` | Desktop SVG artboard saved | Detail fields remain tied to approved authenticated records. |
| `/portfolio/transactions` | Desktop SVG artboard and mobile atlas view | Private account records are distinct from public lookup. |
| `/portfolio/distributions` | Combined desktop SVG pattern and mobile atlas view | No expected payments or assumed frequency. |
| `/portfolio/documents` | Combined desktop SVG pattern and mobile atlas view | Document access remains service-controlled. |
| `/portfolio/settings` | Desktop SVG atlas view | Contact/notification settings remain client-input gated. |

### 6.4 Owner and agent portal — supplemental SVG coverage

Saved repository artboards and atlas views cover:
- `/owner/dashboard` — desktop and tablet.
- `/owner/properties` — desktop.
- `/owner/properties/new` — all seven step screens: standalone Step 2 and Step 6 artboards; grouped Step 1, 3, 4, 5 and 7 views in `owner-wizard-steps-atlas.svg`; mobile and tablet wizard layouts.
- `/owner/properties/:propertyId` — dedicated desktop detail/status view in `owner-route-details-atlas.svg`; mobile changes-requested state in `mobile-owner-admin-records-atlas.svg`.
- `/owner/properties/:propertyId/history` — dedicated desktop history and mobile history views.
- `/owner/properties/:propertyId/edit` — dedicated desktop changes-requested/edit/resubmission pattern with confirmation.
- `/owner/profile` and `/owner/verification` — grouped profile/verification view in `owner-profile-verification-atlas.svg`; `/owner/documents` appears in the account/documents artboard.
- `/owner/activity` and `/owner/settings` — dedicated desktop route views in `owner-route-details-atlas.svg`.

These vector artboards supplement, not replace, complete route-specific Figma frames and state-level QA. Keep property owner and submitting agent distinct. Do not imply that the UI itself performs KYC or verifies identity.

### 6.5 Renxt admin/reviewer portal — supplemental SVG coverage

Saved repository artboards and atlas views cover:
- `/admin/dashboard` — desktop.
- `/admin/owners` and `/admin/owners/:ownerId` — combined Owner/SPV management artboard plus a dedicated Owner profile detail view in `admin-route-details-and-review-atlas.svg`; mobile Owner detail view in `mobile-owner-admin-records-atlas.svg`.
- `/admin/spvs` and `/admin/spvs/:spvId` — SPV management artboard plus dedicated SPV detail view in `admin-route-details-and-review-atlas.svg`.
- `/admin/properties` — property list schema appears in the shared record-management artboard.
- `/admin/properties/:propertyId` and `/admin/reviews/properties` — dedicated desktop property review detail with permission-aware action panel and review dialog variants; existing queue, mobile review and tablet queue patterns remain.
- `/admin/reviews/spvs` — desktop queue.
- `/admin/roles` — dedicated property role assignment/detail and before/after confirmation pattern in `admin-route-details-and-review-atlas.svg`.
- `/admin/users` and `/admin/users/:userId` — combined role/user management pattern; user detail is also included in `admin-settings-user-detail-atlas.svg`.
- `/admin/reviews/tokens`, `/admin/tokens` and `/admin/tokens/:tokenId` — working patterns appear in investment/distribution management artboards; dedicated investment record detail is in `admin-route-details-and-review-atlas.svg`; instrument terminology remains provisional.
- `/admin/settings` — grouped desktop view in `admin-settings-user-detail-atlas.svg`.

Admin decisions remain deliberate and permission-gated. The exact permission matrix is [CLIENT INPUT REQUIRED].

---

## 7. State and interaction visual specification

The Figma frames and supplemental SVG artboards contain selected visual examples. The state rules below remain the source for unrepresented states and require component-level variants and rendered QA.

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
| Primary Renxt logo | `public/brand/logo-primary.svg` | Approved Stage04 master SVG; actual vector geometry reused in Figma public headers. |
| Standalone symbol | `public/brand/symbol.svg` | Approved Stage04 asset; used in the public marketplace empty-state treatment. |
| Mono/reversed/stacked lockups | `public/brand/` | Available for appropriate light/dark/document applications; preserve exact aspect ratio and artwork. |
| Core colour tokens | `public/brand/renxt-tokens.css` | Source of truth for core brand values. |
| Inter font | `public/brand/README.md` and Stage04 references | Figma uses available Inter styles. Font binaries are not bundled; obtain the original licensed files for implementation. |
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
- Keep CSS custom properties aligned with `public/brand/renxt-tokens.css`.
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

### Completed and saved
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
- [x] 27 standalone editable SVG vector artboards saved under `design/stage-08/`.
- [x] Nine composite SVG atlas files saved; they contain 33 grouped screen views across account states, all wizard steps, investor access/settings, owner verification, Owner/Admin route details, review decisions and mobile layouts.
- [x] Owner/Agent dashboard, property list, all seven wizard step designs, status/history, account/document and verification patterns.
- [x] Admin dashboard, property queue/detail, owner/SPV, SPV queue, role/user, investment/distribution, settings and user detail patterns.
- [x] Account entry, register, forgot password, verify account and account type screen designs.
- [x] Public signed-out Portfolio gate and List Your Property entry designs.
- [x] Investor investments, investment detail, transactions/distributions/documents and settings patterns.
- [x] Mobile owner wizard, admin review, marketplace, Transaction ID lookup, property detail, investment review, owner status and investor record views.
- [x] Tablet owner dashboard, owner wizard and admin review queue artboards.
- [x] Add Owner property detail/history/edit/activity/settings route views and Admin Owner/SPV/Property/Investment/Role detail views plus review decision dialog variants.
- [x] Add mobile Owner status/history and Admin owner/investment record views.
- [x] Save three component/workflow state boards with 49 specimens covering controls, upload feedback, marketplace/owner/investment states and public Transaction ID lookup.
- [x] Re-read all 39 SVG files and complete a source-level rectangle/text-bound scan; fix the four identified tablet/mobile layout issues.

### Still required to pass Stage 08
- [ ] Import the 27 standalone SVG artboards, nine route atlases and three component/workflow state boards into Figma when the MCP call limit permits; retain the repository files as source masters.
- [ ] Render and visually inspect all 27 standalone SVGs, nine route atlases, three state boards and 11 Figma frames at presentation scale; the source-level bounds audit is clean, but rendered clipping, overlap, typography, spacing and alignment still need visual confirmation.
- [ ] Review each wizard step's validation, upload, save-draft, declaration, confirmation and error states; the seven core step layouts are now represented.
- [ ] Add remaining mobile/tablet layouts for account, investor settings/records, owner documents/profile and additional admin queues/details.
- [ ] Complete permission/restricted-data and read-only variants for Owner/Admin details, decision dialogs and role assignment.
- [ ] Complete component-state coverage for focus, loading, error, success, validation, upload failure, permission and empty/no-results states; the three specimen boards are representative, not a full design-system variant library.
- [ ] Real approved Renxt property photography and documents added after receipt.
- [ ] Contrast, keyboard, screen-reader and responsive QA of the completed visual screens.


### 11.1 Supplemental editable SVG artboards

The repository contains **27 standalone SVG artboards, nine composite route atlases and three component/workflow state boards** under [`design/stage-08/`](../design/stage-08/README.md). The route atlases contain 33 grouped screen views and the state boards contain 49 specimens; the grouped views/specimens remain inside their nine/three respective files. All are editable vector source and are not flattened screenshots.

**27 standalone SVG artboards**
See [the full standalone artboard index](../design/stage-08/README.md) for:
- Public/account entry, List Your Property, marketplace mobile and Transaction ID mobile.
- Investor investments, investment detail and transaction/distribution/document patterns.
- Owner/Agent dashboards, property list, wizard Steps 2/6, status/history, account/documents, edit/activity/settings and selected mobile/tablet layouts.
- Admin dashboard, property queue/detail, owner/SPV management and queue, role/user management, investment/distribution patterns and selected mobile/tablet layouts.

**Nine composite route atlases / 33 grouped views**
- [Account states](../design/stage-08/account-states-atlas.svg) — register, forgot password, verify account, account type (4 views).
- [Owner wizard steps](../design/stage-08/owner-wizard-steps-atlas.svg) — Steps 1, 3, 4, 5 and 7 (5 views; Steps 2/6 are standalone artboards).
- [Investor gate and settings](../design/stage-08/investor-gate-settings-atlas.svg) — signed-out Portfolio gate and investor settings (2 views).
- [Owner profile and verification](../design/stage-08/owner-profile-verification-atlas.svg) — one grouped view.
- [Admin settings and user detail](../design/stage-08/admin-settings-user-detail-atlas.svg) — two grouped views.
- [Mobile responsive screens](../design/stage-08/mobile-responsive-atlas.svg) — property detail, investment review, owner changes-requested status and investor records (4 views).
- [Owner route details](../design/stage-08/owner-route-details-atlas.svg) — property detail/status, history, edit/resubmission, activity and account settings (5 views).
- [Admin route details and review decisions](../design/stage-08/admin-route-details-and-review-atlas.svg) — Owner profile, SPV detail, Property review, decision dialogs, Investment record detail and Property role assignment (6 views).
- [Mobile Owner/Admin records](../design/stage-08/mobile-owner-admin-records-atlas.svg) — mobile Owner status/history and Admin owner/investment detail (4 views).

**Three component/workflow state boards / 49 specimens**
- [Control states](../design/stage-08/component-control-states-atlas.svg) — button, field, status and upload variants (23 specimens).
- [Workflow feedback states](../design/stage-08/workflow-feedback-states-atlas.svg) — marketplace, owner submission, save-draft and investment processing feedback (17 specimens).
- [Transaction lookup states](../design/stage-08/transaction-lookup-states-atlas.svg) — initial, loading, found, pending, failed, reversed/cancelled, not found, restricted and unavailable (9 specimens).

**Validation performed:** all 39 SVG files were read back from GitHub and checked for valid SVG roots, explicit dimensions and balanced element nesting. A source-level geometry audit checked every rectangle for negative dimensions and viewport overflow, and estimated text extents using authored font sizes and a conservative average character-width approximation. Four layout issues were found and corrected: the tablet dashboard contained an invalid negative-width action panel; the tablet wizard's two-column inputs extended outside the content panel; the mobile marketplace empty-state heading/body ran beyond their text measure; and the mobile investment atlas intro and bottom CTA exceeded the intended mobile frame. The post-fix audit found no remaining negative-size/out-of-viewport rectangles or estimated text-bound overflows.

This is structural and approximate source-level bounds validation, not rendered visual QA. The 27 standalone artboards, nine route atlases and three state boards have **not** been rendered and inspected in a browser or Figma presentation canvas. The supplemental SVGs have **not** been imported into the Figma file because the Figma Starter MCP call limit remains active.

The supplemental SVGs have **not** been imported into the Figma file because the Figma Starter MCP call limit remains active. See [`design/stage-08/README.md`](../design/stage-08/README.md) for all assets, source grouping and the import note.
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
| High-fidelity public and investor screens | Partial; 11 Figma frames plus supplemental account, List Your Property, investor-record and mobile public SVG artboards |
| High-fidelity owner/agent screens | Partial; standalone SVGs and the route-detail atlas cover the seven-step wizard, status/history, edit/resubmission, activity and settings, but remaining modules/states need full visual review |
| High-fidelity admin/reviewer screens | Partial; standalone SVGs and the route-detail atlas cover Owner/SPV/Property/Investment/Role details and decision dialogs; permission variants and complete route/state review remain |
| Desktop, tablet and mobile coverage | Partial; Figma desktop/selected mobile plus repository SVGs for selected desktop, tablet and mobile templates |
| Applicable visual states | Specified in the design system and shown in three supplemental vector state boards; a complete rendered/Figma variant review remains outstanding |
| Approved copy and factual asset use | Followed in authored public frames; real property assets remain unavailable |
| Accessibility and responsive rules | Specified; full visual/component QA remains |
| Asset inventory | Documented |
| Complete prompt acceptance | **Not passed — Stage 08 remains in progress** |

### Stage 08 stop point

Foundations and 11 initial Public/Investor frames are saved in the Figma file. A further 27 standalone SVG vector artboards, nine composite route atlases (33 grouped screen views) and three component/workflow state boards (49 specimens) are saved in `design/stage-08/` for public/account, investor, Owner/Agent and Admin/Reviewer workflows. The repository therefore contains 39 SVG source files. These SVGs have passed structural read-back checks but have not been imported into Figma or visually inspected in a rendered canvas.

The Figma Starter plan MCP call limit still prevents further Figma edits. Outstanding work includes remaining route and document-detail coverage, permission/restricted-data variants, per-step wizard validation/upload/confirmation/error states, full component-state coverage, importing the SVG sources into Figma and screen-by-screen rendered visual QA. The user explicitly chose to proceed to Stage 09 while this limitation remains because client delivery is time-constrained. Stage 08 remains partial and must not be marked complete; the remaining visual/Figma QA is deferred until MCP access resets or a later agreed QA pass. Stage 09's motion specification is recorded separately in docs/09-motion-specification.md.

**Deferred Stage 08 work:** resume the outstanding frames and validations listed in Section 11 when Figma MCP access is available or a later agreed QA pass is scheduled. Stage 09 is complete; Stage 10 is the next stage when the user authorizes it.


## 14. Homepage presentation refinement — 17 December 2026

A targeted homepage refinement has been implemented on branch feature/homepage-investor-trust-refresh. It refines the Stage 08 presentation without changing the approved identity, product architecture or frontend-only boundary.

### 14.1 Layout and visual direction

- **Hero:** split editorial layout on desktop, stacked on mobile. The left side contains the approved strategic line and two clear routes; the right side uses an original architectural line illustration.
- **Illustration:** inline, accessible SVG in approved brand colours. The art is explicitly labelled illustrative and is not presented as a Renxt asset, photo or live application screen.
- **Investor review:** four structured, numbered rows for property, legal interest, numbers and exit. The format supports scanning and avoids interchangeable feature-card patterns.
- **Marketplace process:** four ordered stages from submission through investor review, with publication approval caveat adjacent to the sequence.
- **Platform access:** distinct Web Application and Mobile App panels with restrained CSS device illustrations. No app-store badge or external download destination is shown until official links are supplied.
- **Records and trust:** separate sections for public Transaction ID checks and the limits of publication-review status.
- **Owner/agent route:** a restrained Pine closing section that directs property submitters to the existing flow.

### 14.2 Design implementation constraints

- Reuse the existing Pine/Ink/Paper/Chalk/Sage/Clay palette, Inter typography, 4px spacing foundation, thin dividers and restrained corners.
- Keep the design light/editorial, property-led and information-first. Do not use token coins, crypto gradients, gold-black styling, fake app screenshots, made-up properties, fake performance charts, testimonials or certification marks.
- Use responsive layout transitions: split desktop hero to stacked mobile; three-column review rows to a compact two-column mobile row; web/mobile access panels to one column on narrow screens.
- No new packages, icon libraries, animation engines or imagery services are required. Motion remains limited to the existing CSS baseline and respects prefers-reduced-motion.

### 14.3 Outstanding visual validation

The new markup and CSS are committed to a feature branch, but no browser screenshot, Figma import or real-device visual inspection has yet been completed for this revision. The GitHub Actions source checks must pass and desktop/mobile rendered QA must be completed before this homepage is accepted. The existing Stage 12 contrast retest on the supplied Vercel deployment remains separate and unresolved.


## 15. Section-by-section design review workflow — 18 December 2026

The user requested a page-by-page, section-by-section approval process because the earlier homepage was judged too basic and insufficiently interactive.

### Hero workbench (first section only)

A review-only hero selector is available on `stage`:
- Default / Asset first: `/` or `/?__variant=asset-first`
- Investor brief: `/?__variant=investor-brief`
- Marketplace first: `/?__variant=marketplace-first`

The selector is review chrome outside the Renxt product styling. It does not alter the default public direction unless the URL parameter is supplied.

**Primary axis:** structure. The three variants differ in hierarchy and layout, not just colour or headline:
1. Asset first — editorial, architectural illustration and strong browse CTA.
2. Investor brief — proposition with an interactive four-topic investor review panel.
3. Marketplace first — product-led category entry with an interactive Residential / Hospitality / Commercial selector.

The tabs are local presentation interactions only. They do not represent a live property feed or confirmed listing categories/inventory. The artwork is illustrative and not a Renxt asset photograph.

### Approval gate

Do not redesign the next homepage section until the user selects a hero direction or requests another round of hero variations. Once a direction is selected:
- Promote that variant into the final hero.
- Remove the picker, unused variants and the `__variant` parameter handling.
- Run the applicable component stress tests and responsive/accessibility checks.
- Show a result for review before starting the next section.


---

# 8. 21 December 2026 — Trust-led investor design system baseline and full-page concept review

**Status:** Design-system baseline locked for concept/prototype phase; three complete homepage HTML concepts created for user review. Production implementation is not approved.

## 8.1 Product-model update

The user's latest clarification states that Renxt uses the same underlying legal structure, ownership rights, regulated entity, licence arrangements and operational providers as PRYPCO Mint. This supersedes earlier draft language describing the token as only a contractual interest.

The reference model's published terms describe investors directly owning a proportional share of the property, registered with DLD, with ownership represented in tokenized form. The terms identify PRYPCO FZE as the licensed broker-dealer and describe DLD token issuance, Ctrl Alt minting/custody infrastructure and Zand client money arrangements. The third-party provider disclosure additionally names Kraken Prime, Onfido, Focal, Affiniax Partners, TAP Payment Services, PRYPCO Real Estate LLC and Ctrl Alt. These are PRYPCO Mint disclosures; Renxt-specific legal and commercial agreements must determine the exact relationship and final public wording.

Reference pages reviewed 21 December 2026:
- https://prypco.com/mint
- https://prypco.com/mint/terms-and-conditions
- https://prypco.com/mint/third-party-providers
- https://prypco.com/mint/broker-dealer-disclosure
- https://prypco.com/mint/virtual-asset-standards
- https://prypco.com/mint/complaint-handling-policy

## 8.2 Locked foundations

The following are locked for the concept phase and should be reused across all Renxt public and workspace experiences:

| Foundation | Locked value / rule |
|---|---|
| Brand identity | Existing Stage 04 Renxt logo and open-boundary R mark |
| Core palette | Pine #244B40; Ink #172723; Paper #F5F3EC; Chalk #FCFBF7; Sage #D9E3DA; Muted Green #596C63; Clay #82442F; Border #D7DED6 |
| Typeface | Inter / Inter Display only; no new display font |
| Type behavior | Sentence case; disciplined weights; tabular numerals for money, dates and comparable values |
| Grid | 12 columns desktop; max content width 1240px; responsive 26px tablet / 18px mobile gutters |
| Spacing | 4px base unit; 8px common rhythm |
| Shape | 3px controls; 4px cards; up to 8px large panels; thin dividers; minimal shadow |
| Information design | Property facts, source/date, ownership records, fees, risk, document indexes and clear status labels |
| Accessibility | Visible focus, semantic landmarks, labelled controls, reduced-motion support and keyboard access |

Prototype stylesheet: `public/design-prototypes/renxt-system.css`.

## 8.3 Three full-page concepts

1. **Investor Ledger** — institutional/data-led: structured marketplace records, investor checklist, ownership-record flow, process table and governance disclosures. Strength: professional, accountable, information-rich. Trade-off: can feel formal and less emotionally engaging if not balanced with property context.
2. **Property Dossier** — editorial/property-first: property-led storytelling, evidence index, ownership explanation, document chronology and governance. Strength: makes the underlying asset and its evidence tangible. Trade-off: discovery/search mechanics are less prominent.
3. **Market Desk** — marketplace/research-first: search and filter workspace, structured opportunity rows, comparison fields and a trust centre. Strength: gives investors a practical tool rather than a brochure. Trade-off: requires real, consistently structured listing data to avoid an empty or sparse experience.

All concepts use the same tokens and evidence boundaries. Property images are illustrative and labelled; no prices, yields, performance, testimonials, live inventory or working transaction verification are invented. The search action in the Market Desk is only a prototype demonstration and does not query a live marketplace.

Preview hub: `/design-prototypes/`.

## 8.4 Design decision and implementation gate

The previous homepage direction is rejected and is not a production baseline. The current three concepts are alternatives for user review. No production application components, existing routes, APIs, integrations or backend behavior were changed in this stage. Next step is user selection and refinement of one complete page direction, then a dedicated property-detail design before any Next.js implementation.
