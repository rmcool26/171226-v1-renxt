# Renxt — Motion and Interaction Specification

**Stage:** 09 — Motion and interaction design  
**Status:** **Complete — specification only**  
**Prepared:** 17 December 2026  
**Approved brand direction:** Territory A — Clarity before commitment  
**Brand line:** “Know the asset. Understand the interest.”  
**Source of truth:** docs/04-brand-guidelines.md, docs/05-sitemap-and-ux-architecture.md, docs/06-content-strategy-and-copy.md, docs/07-ux-wireframes-and-states.md and docs/08-ui-design-system.md  
**Interactive visual inventory:** design/stage-08/ (39 editable SVG files; source-level checks only)  
**Active prompt:** docs/prompts/09_MOTION_AND_INTERACTIONS.md

---

## 1. Purpose and boundary

Motion in Renxt should help people understand navigation, reveal related information and recognise the state of an action. It is not a visual signature and must never compete with the property, its evidence, the legal/investment information or the transaction record.

This specification covers the visible frontend only. It does not define backend processing, network timing, transaction rules, upload services, authentication, reviewer permissions or business outcomes. Motion may reflect a state only after the frontend has received a reliable state change from the relevant service.

Stage 08 remains partially delivered: the Figma foundations and 11 Public/Investor frames are saved, and 39 supplemental SVG sources extend screen and state coverage. The SVG sources have not been imported into Figma or fully inspected in a rendered browser. This Stage 09 specification uses the route, component and state inventories already documented; it does not claim the unfinished Stage 08 visual QA has passed.

## 2. Motion principles

1. **Content first.** Page content and meaningful actions are available immediately. Do not delay navigation, form use or reading behind an animation.
2. **Quiet feedback.** Use small changes in colour, border, opacity or position to explain a state change. Avoid bounce, elastic movement, overshoot, parallax, 3D transforms and decorative reveals.
3. **Predictable behavior.** The same class of interaction uses the same duration and easing across public, investor, owner/agent and admin workspaces.
4. **No layout surprise.** Prefer opacity and transform. Do not animate dimensions in a way that causes unrelated content to jump. Accordions may reveal their own content, but the surrounding page must remain stable and readable.
5. **State is explicit.** Text, labels, icons and record data communicate status. Colour or animation must never be the only signal.
6. **No optimistic high-consequence outcomes.** Investment, transaction, listing submission, publication approval, rejection, role changes and distribution states change only after an authoritative response. Never animate an action into a success state before confirmation.
7. **Touch and keyboard parity.** Hover is optional enhancement only. Every action remains available through keyboard and touch.
8. **Reduced motion is complete.** Users who request reduced motion receive the same information and functionality with transitions removed or reduced to immediate state changes.

## 3. Motion tokens

Use this as the single initial motion scale. These are implementation tokens, not a requirement to animate every component.

### 3.1 Durations

| Token | Value | Use |
|---|---:|---|
| motion-instant | 0 ms | Route changes, focus indication, state changes that should be immediate. |
| motion-micro | 100 ms | Link underline, subtle border/colour feedback and icon-state change. |
| motion-short | 140 ms | Input feedback, compact menus and small inline messages. |
| motion-standard | 180 ms | Accordions, tabs, step content and confirmation dialogs. |
| motion-panel | 220 ms | Mobile navigation, filter drawers and larger contextual panels. |
| motion-maximum | 280 ms | Upper limit for a larger panel where the movement is needed to establish spatial relationship. |

Do not use a duration longer than 280 ms for ordinary interface feedback. Do not add delay before a user action becomes available.

### 3.2 Easing

| Token | Curve | Use |
|---|---|---|
| motion-enter | cubic-bezier(0.2, 0, 0, 1) | Entering panels and revealed content. |
| motion-exit | cubic-bezier(0.4, 0, 1, 1) | Closing panels and removing transient UI. |
| motion-linear | linear | A real, in-progress activity indicator only. |

Do not use spring physics, elastic easing or bounce. Reversing an interaction should feel like the same transition running in the opposite direction.

### 3.3 Distance and sequencing

| Token | Value | Use |
|---|---:|---|
| motion-nudge | 4 px | Small menu/message entrance where spatial feedback helps. |
| motion-panel-offset | 12 px | Drawer or panel entrance. |
| motion-distance-maximum | 16 px | Hard maximum for interface movement. |
| motion-stagger | 0 ms by default | Do not stagger ordinary cards, rows, navigation items or dashboard data. |

No component should scale up/down as its default entrance or hover response. Do not delay access to a list while items animate in sequence.

### 3.4 Central token implementation

Create a central token set in the website's existing CSS/design-token layer:

- Durations: 0 ms, 100 ms, 140 ms, 180 ms, 220 ms and 280 ms.
- Enter curve: cubic-bezier(0.2, 0, 0, 1).
- Exit curve: cubic-bezier(0.4, 0, 1, 1).
- Linear curve: reserved for a real activity indicator.
- Distances: 4 px micro nudge, 12 px panel offset, 16 px maximum.
- Default stagger: 0 ms.

Do not scatter unrelated timing values through individual components.

## 4. Interaction and transition inventory

The “transition” column describes the recommended motion, not a new business rule. Every final state must still follow the approved Stage 07 interaction and privacy requirements.

| ID / interaction | Trigger and initial state | Transition and final state | Interruption / reversal | Keyboard and touch equivalent |
|---|---|---|---|---|
| INT-01 Public navigation links | Pointer hover, keyboard focus or activation on a public header link. | Underline and foreground treatment change within 100 ms. Route navigation itself is immediate; do not fade the whole page. | Hover styling clears when the pointer leaves. Current-route indication remains until navigation changes. | Tab reaches each link; Enter activates. Touch uses the same link with no hover dependency. |
| INT-02 Mobile navigation drawer | Menu button activates while the drawer is closed. | Backdrop fades in over 140 ms; drawer enters from its screen edge over 180–220 ms with no more than 12 px travel. Final state is a labelled, open navigation panel. | Repeated activation reverses the same transition. Escape, close button or outside tap closes it. Closing restores focus to the menu trigger. | Button exposes expanded state. Escape closes; Tab stays in the open navigation context; touch can use the close control or backdrop. |
| INT-03 Account / workspace menu | Account or workspace control is activated. | Menu appears with opacity and a 4 px vertical nudge over 140 ms. Only workspaces assigned to the current user are shown. | Escape, outside click/tap or selecting a destination closes it. It must not remain open after route navigation. | Enter/Space opens; arrow keys may move between menu items where menu semantics are used; Escape closes; focus returns to trigger. |
| INT-04 Search and filter controls | User opens a filter control or the mobile filter drawer. | Compact select/menu uses 140 ms opacity/nudge. A mobile filter drawer uses the panel token, with a 140 ms backdrop. Applied filters update the visible filter summary and results state. | Close without applying preserves the last applied filters. Clear resets only the filter values. A pending listing request must not be represented as completed. | Controls have visible labels and native keyboard behavior. Drawer has a named heading, Apply and Clear actions, Escape handling and focus restoration. Touch targets follow the 44 × 44 px minimum from Stage 08. |
| INT-05 Accordion / FAQ / evidence section | User activates a collapsed or expanded disclosure button. | Answer/content reveals or closes over 180 ms. The trigger's expanded state changes with the content; the icon may rotate subtly within 100 ms. | A second activation reverses the current state. Do not move focus into content simply because it opened. | Enter/Space toggles. Expose expanded state and its controlled region. Touch activates the full labelled control. |
| INT-06 Tabs | User activates a sibling content tab. | Selected state updates immediately; an underline or border may transition over 100 ms. Panel content should be available immediately, with at most a 100 ms opacity change. | Selecting another tab changes the active panel without queuing the prior transition. Do not discard form input when switching unless the interaction explicitly requires it. | Use the standard tab keyboard pattern when implemented as tabs: arrow keys move between tabs; Home/End may move to first/last; Enter/Space activate manual-activation tabs. Touch uses the tab labels. |
| INT-07 Dialog / confirmation | User invokes a high-consequence confirmation, destructive action or focused decision. | Backdrop fades over 140 ms; dialog enters over 180 ms with opacity and a 4 px nudge. Focus moves into the dialog. | Escape closes only when safe. A required reason/comment or unsaved decision is not silently discarded. During submission, prevent duplicate confirmation. On failure, keep the dialog open and show the error. | Focus is contained while modal. Escape behavior follows the decision's safety rules. Closing returns focus to the invoking control. Buttons remain large enough for touch. |
| INT-08 Buttons, links and row actions | Pointer hover, focus, press or activation. | Colour, border and underline feedback use 100 ms. Focus indication appears immediately and is visually distinct. No scale, bounce or press-shrink. | Releasing the pointer restores the resting state. Disabled and loading states remain distinct and cannot activate. | Native button/link keyboard semantics. Row actions are available without hover. Touch uses the same visible control. |
| INT-09 Text fields and validation | User focuses, types, blurs or submits a field. | Border/focus treatment is immediate or within 100 ms. A field error appears after the specified validation trigger with a 140 ms opacity change; no shake animation. | Correcting the value clears the error only when the field actually becomes valid. Preserve user-entered values after validation errors. | Persistent visible label, connected help/error text and native field behavior. On submit failure, focus the error summary or first invalid control. |
| INT-10 Save draft / ordinary form submission | User chooses Save Draft or submits a non-financial form. | Button changes to a pending label/state and may show a small activity indicator while the request is genuinely pending. The returned result updates an inline status message. | Disable duplicate submission. On failure, restore the actionable state, retain input and show a recovery action. Do not show “Saved” until the service confirms it. | Enter/Space activates. Status update is announced through a polite live region. Touch uses the same button. |
| INT-11 File selection and upload | User selects a file or replaces an allowed file. | Filename and selected state appear immediately. If upload progress is available, show the real progress value; completed/failed states change without a decorative flourish. | Retry/remove/replace only when allowed. Do not simulate progress or report “Uploaded” before confirmation. Session expiry follows the documented safe-draft behavior. | Native file picker and keyboard reachable remove/retry controls. Touch opens the device picker. Accepted file types/size appear only after client confirmation. |
| INT-12 Owner wizard step change | User selects Continue or Back in the seven-step property wizard. | Current step/progress updates immediately. Step content changes over 140 ms using a restrained opacity transition; direction may use a 4 px nudge. | Continue does not advance until validation passes. Back preserves data. No automatic submit after the final step. If a request fails, remain on the current step with an actionable message. | Buttons are labelled Back/Continue. On successful step change, focus moves to the new step heading and the current step is announced. The mobile stepper shows the current step and progress. |
| INT-13 Property image gallery | User selects a thumbnail or presses previous/next. | Selected image cross-fades over 180 ms. The image identity, caption and alt text update together. No automatic carousel or zoom effect is required. | Rapid image selection should display the most recently selected image without stacking transitions. Missing images use the documented unavailable state. | Previous/next and thumbnails are keyboard-operable and have accessible names. Touch may support swipe as an enhancement, never as the only control. |
| INT-14 Marketplace / portal loading and empty states | A route enters an actual data-loading state or returns an empty/no-results state. | Show stable skeleton geometry while genuinely loading. Do not shimmer or pulse by default. Empty/no-results/error messages appear as ordinary content without entrance animation. | When data arrives or an error is returned, replace the loading state directly. Preserve search/filter context on retry where supported. | Announce meaningful loading/error text. Retry is a normal button. No motion-only loading signal. |
| INT-15 Transaction ID lookup | User submits a validly formatted Transaction ID. | Show “Looking up this transaction…” only while a real lookup is pending. The corresponding public result state replaces the form/result region when returned. | Prevent accidental duplicate requests. If no result or restricted status is returned, show the approved neutral state; do not disclose private record existence. Do not invent an intermediate status. | Enter submits. Focus/announcement moves to the result heading or error summary after response. Touch uses the same labelled input and Verify button. |
| INT-16 Investment review / submission | User reviews terms and confirms an investment action. | Confirmation state uses INT-07. During an actual pending request, show a textual pending state and optional activity indicator. The final state appears only from the authoritative response. | Prevent duplicate submission. Closing a visual panel must not be described as cancelling a transaction unless the service confirms cancellation. Uncertain outcomes remain uncertain; do not silently retry. | All terms, disclosures and final controls are keyboard accessible. Confirmation requires explicit activation; no preselected acknowledgements. |
| INT-17 Admin review and role decisions | Reviewer opens Approve, Request Changes, Reject or an approved role/access decision. | Show the relevant dialog and consequence. A confirmed request enters a pending button state; the record's status updates only after a successful response. | On service error, keep the previous record status, retain the comment/reason and explain recovery. Do not optimistically mark a property approved, rejected or published. | Keyboard confirmation and cancellation follow INT-07. Request Changes/Reject reason is required where the policy says so. No action is shown for a role without permission. |
| INT-18 Status notice / toast | A save, copy, warning or error is confirmed. | Use a 140 ms opacity/nudge entrance. Prefer inline feedback adjacent to the affected record or form; use a toast only for short, non-critical feedback. | Non-critical success may dismiss after a readable interval. Error/warning and high-consequence transaction/admin outcomes remain until understood or resolved. New feedback must not hide the prior actionable error. | Status is announced with an appropriate live region. Dismiss controls are keyboard/touch operable. Do not rely on colour or animation. |
| INT-19 Page scroll and route change | User navigates, follows an anchor or scrolls normally. | Use native scrolling. Route content loads without a full-page transition. Use anchor positioning and focus management instead of decorative scroll effects. | Browser back/forward behavior remains native. Preserve filters/form state only where the product supports it. | Keyboard users can reach the main content and anchor targets. Do not hijack wheel, touch or keyboard scrolling. |

## 5. Responsive interaction rules

- **Desktop:** Hover may add a 100 ms colour/underline cue, but never reveals the only route or action. Sidebar and table actions remain available without pointer hover.
- **Tablet:** Use the same timing tokens. When navigation or data tables condense, preserve focus order and do not animate the layout into a different structure.
- **Mobile:** Use the documented drawers and labelled record cards. Touch does not depend on hover. Keep motion distances small and do not delay the primary action. Respect the Stage 08 44 × 44 px touch-target recommendation.
- **All sizes:** Do not use fixed animation coordinates that assume one viewport. Panels enter from their own edge and stay within the available viewport. Do not let overlays cover focused fields, validation messages or investment disclosures.

## 6. Reduced-motion behavior

Respect the system preference for reduced motion at the global design-system level.

When reduced motion is requested:

- Remove drawer slides, nudges, fades, tab underline travel and gallery cross-fades; change the visual state immediately.
- Replace moving progress indicators with a static status label such as “Uploading…” or “Looking up this transaction…”. A static progress bar may still communicate a real numeric value.
- Remove skeleton shimmer/pulse. Keep a stable, static loading placeholder if needed.
- Keep accordion, dialog, tab and wizard state changes functional and immediate.
- Keep focus indicators, status text, validation feedback and live announcements unchanged.
- Do not use smooth scrolling; use native immediate positioning.
- Never remove information or controls as part of the reduced-motion mode.

Implementation baseline for the Stage 11 build:

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        scroll-behavior: auto !important;
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }

This baseline is not a substitute for checking individual components. Any animation that communicates a state must also have a visible text or semantic state.

## 7. Activity indicators and status timing

- A spinner may run only while a real operation is pending. Use an 800 ms linear rotation; pair it with text.
- Do not animate a fake progress percentage. A progress bar must use a real value from the upload/process source.
- Do not animate status tags between business states. Update them only when the record state changes.
- Do not automatically dismiss Transaction ID results, investment results, owner submission outcomes or admin decisions.
- Non-critical copied/saved feedback may be temporary, but must remain long enough to be read and be announced to assistive technology.
- Keep persistent errors visible until corrected, retried or dismissed by the user.

## 8. Explicitly excluded motion

Do not add the following in the first implementation:

- Full-page route fades, animated page introductions or loading screens that hold back content.
- Scroll-triggered section reveals, parallax, scroll hijacking or pinned story sequences.
- Auto-playing hero video, automatic property-image carousels or moving decorative backgrounds.
- Confetti, coins, counters, flying tokens or celebratory animations for investments or transactions.
- Bouncing buttons, elastic cards, floating panels, 3D flips, hover-only reveals or cursor-following effects.
- Pulsing status badges or animated approval indicators.
- Skeleton shimmer or indefinite decorative activity when no real request is running.

These effects are excluded because the experience needs to prioritise property evidence, clear status, readable terms and controlled decisions.

## 9. Implementation guidance for Stage 11

- Implement the tokens centrally in the existing CSS/design-token layer; do not add an animation package for these behaviors.
- Prefer native CSS transitions and platform-native controls. Use JavaScript only for interaction state, focus management and behaviors that cannot be expressed by CSS.
- Animate opacity, transform, colour and border colour only where the inventory calls for it. Avoid expensive layout/paint animation.
- Prefer native buttons, links, selects and disclosure semantics. Custom dropdowns/tabs must reproduce the documented keyboard behavior.
- Use expanded-state semantics, labelled dialogs, focus containment/restoration, polite live regions and error associations where appropriate.
- Do not introduce a route transition dependency, smooth-scroll library or scroll animation system.
- Maintain the approved brand palette and type system. Motion must not add a new visual territory or colour system.

## 10. Acceptance check

| Criterion | Result |
|---|---|
| Motion principles reflect the approved Renxt identity and user tasks. | Complete |
| Timing, easing, movement distances and stagger rules are defined consistently. | Complete |
| Relevant navigation, control, form, media, route and workflow interactions are inventoried. | Complete |
| Each interaction includes trigger, initial state, transition, final state, interruption behavior and keyboard/touch equivalent. | Complete |
| Reduced-motion alternatives are specified. | Complete |
| High-consequence transaction and admin states cannot be implied by animation or optimistic UI. | Complete |
| No unnecessary scroll effects, decorative animation or new dependency is proposed. | Complete |
| Motion implemented in the website. | Not in scope for Stage 09; reserved for Stage 11 |
| Rendered browser motion QA. | Not in scope for this specification; required in Stage 12 |

**Stage 09 result:** The motion and interaction specification is complete and saved. No prototype, frontend code, animation library, API or backend service was created. The remaining Stage 08 rendered/Figma review remains a documented limitation and is not represented as complete.

**Next prompt:** docs/prompts/10_TECHNICAL_ARCHITECTURE.md — Technical Architecture and Build Plan. Do not start it until the user requests the next stage.
