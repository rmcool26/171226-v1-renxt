# Renxt — Brand Guidelines and Visual Identity System

**Stage:** 04 — Visual identity and logo system  
**Status:** Working identity system created; official name/legal clearance and Stage 01 inputs remain pending  
**Prepared:** 17 December 2026  
**Approved strategic direction:** Territory A — Clarity before commitment  
**Approved strategic line:** “Know the asset. Understand the interest.”  
**Working brand spelling used in artwork:** Renxt

---

## 1. Identity concept

### The idea: an open boundary

The symbol is a custom geometric **R** drawn as an open boundary form. The vertical and upper loop provide the recognisable initial; the descending diagonal is separated by a restrained clay accent.

The design connects to the approved strategy in three ways:

- **Clarity:** a simple, legible structure with no decorative detail that competes with the name.
- **Property context:** the measured, boundary-like construction gives a subtle architectural and record-drawing reference without depicting a house or a specific property.
- **An open system:** the open contour avoids a closed badge or crest and leaves the symbol visually direct.

The accent on the diagonal is a visual distinction only. It does **not** represent a legal transfer, title registration, return, token, deed or financial outcome.

### Why this route

One logo route was developed rather than three superficial variations. The brief already approved a clarity-led strategy and the identity needed to remain neutral about the unresolved legal model. The open-boundary R is recognisable at small sizes, works in one colour, and does not imply a roof, key, coin, blockchain or a regulated investment structure.

### Visual character

- Architectural, not ornamental.
- Calm and precise, not cold or institutional.
- Property-led, not technology-led.
- Confident through proportion and consistency, not luxury clichés.
- Editorial and readable, not decorative or trend-driven.

---

## 2. Logo family

All vector assets are in the repository folder public/brand/. The SVG files contain scalable vector geometry; the wordmark text remains live SVG text and uses the Inter Display family. If a recipient does not have Inter installed, the SVG falls back to Arial/sans-serif and may render with slightly different letter widths.

| Asset | File | Use |
|---|---|---|
| Primary horizontal | public/brand/logo-primary.svg | Main corporate logo for documents and future website use. |
| Stacked brand lockup | public/brand/logo-stacked.svg | Centred use where a vertical lockup is needed. Includes the approved strategic line. |
| Monochrome | public/brand/logo-mono.svg | One-colour printing, stamps and contexts where colour reproduction is limited. |
| Reversed | public/brand/logo-reversed.svg | Dark backgrounds; use on Pine or Ink fields. |
| Symbol | public/brand/symbol.svg | Compact brand marker, profile use, document tabs and small interface spaces. |
| Favicon | public/brand/favicon.svg | Browser tab/app icon where SVG favicons are supported. |
| Social avatar | public/brand/social-avatar.svg | Square social profile avatar. |
| CSS tokens | public/brand/renxt-tokens.css | Brand-level colour, typography, spacing and shape tokens for later implementation. |

### Editable master note

The SVG geometry is editable vector artwork. The wordmark and descriptor in the lockups are live SVG text for ease of editing; they are not outlined paths in the repository version. The chosen font family is specified in each file. For a production handoff that requires exact rendering in software without Inter, convert the text to outlines in a vector editor before delivery, or install the licensed Inter family.

### Clear space

Use a minimum clear space equal to **one quarter of the symbol height** around the complete logo. The symbol is 64 units high, so the minimum clear space is 16 units. In layouts, use more space where possible; do not let rules, text, image edges or other marks touch the logo.

### Minimum size

| Variant | Minimum digital size | Preferred print size |
|---|---:|---:|
| Horizontal logo | 132 px wide | 28 mm wide |
| Stacked logo with line | 160 px wide | 34 mm wide |
| Symbol | 20 px square; 24 px preferred | 8 mm square |
| Favicon | 16 px minimum; 32 px preferred | Not applicable |

At 16 px, use only the favicon mark. Do not use the tagline or full wordmark at favicon size.

### Placement and background

- Prefer the primary logo on Paper, Chalk or plain white.
- Prefer the reversed logo on solid Pine or Ink.
- Use the monochrome logo where one-colour reproduction is required.
- Do not place the logo over a busy photograph. Use a plain, sufficiently large background panel instead.
- Do not use the primary green logo on a similarly dark field.
- Keep the horizontal logo left-aligned in most corporate/document contexts; reserve the stacked version for centred compositions.
- The stacked brand line is a supporting lockup, not a mandatory signature on every use.

### Misuse

Do not:
- Stretch, squash, rotate, skew or redraw the symbol.
- Change the symbol's proportions, stroke width or corner geometry.
- Replace the clay accent with an arbitrary colour.
- Add gradients, bevels, glow, drop shadows or outlines.
- Add a roof, house, key, coin, blockchain node or financial chart to the mark.
- Re-typeset the wordmark in another font or add letter spacing without updating the master artwork.
- Place the logo on a low-contrast or visually noisy background.
- Add “REIT”, “SM-REIT”, “tokenized”, “direct ownership” or a jurisdiction label to the logo unless separately approved and legally substantiated.

---

## 3. Colour system

The palette is intentionally restrained. Pine provides the primary brand colour; Ink carries core information; Paper and Chalk create warm, readable surfaces; Sage separates secondary sections; Clay is a limited accent that adds a human, material contrast without leaning on gold/black luxury tropes.

### Core colour values

| Token | HEX | RGB | Role |
|---|---|---|---|
| Pine | #244B40 | 36, 75, 64 | Primary brand colour, logo symbol, primary action surfaces. |
| Ink | #172723 | 23, 39, 35 | Main wordmark, headings and body text. |
| Paper | #F5F3EC | 245, 243, 236 | Main warm background. |
| Chalk | #FCFBF7 | 252, 251, 247 | Secondary surface and document panels. |
| Sage | #D9E3DA | 217, 227, 218 | Quiet section/surface contrast; not a default text colour. |
| Muted Green | #596C63 | 89, 108, 99 | Secondary text on Paper/Chalk. |
| Clay | #82442F | 130, 68, 47 | Accent and secondary text emphasis on light surfaces. |
| Border | #D7DED6 | 215, 222, 214 | Dividers and subtle boundaries. |
| White | #FFFFFF | 255, 255, 255 | Utility contrast and reversed text on Pine. |

### Semantic colour rules

- **Primary text:** Ink.
- **Secondary text:** Muted Green on Paper or Chalk. Do not use Muted Green for small text on Sage.
- **Primary action:** Pine with White text.
- **Primary action hover:** #1B3C33 with White text.
- **Accent text:** Clay on Paper or Chalk.
- **Warm page surface:** Paper.
- **Card/document surface:** Chalk.
- **Subtle surface:** Sage.
- **Borders:** Border; use only where separation is useful.

### Contrast check

Ratios below were calculated using the WCAG relative-luminance contrast formula. They are colour-pair calculations, not a full accessibility audit.

| Foreground / background | Contrast ratio | Text use |
|---|---:|---|
| Ink on Paper | 14.00:1 | Passes WCAG AA and AAA for normal text. |
| Pine on Paper | 8.77:1 | Passes WCAG AA and AAA for normal text. |
| Muted Green on Paper | 5.04:1 | Passes WCAG AA for normal text. |
| Clay on Paper | 6.71:1 | Passes WCAG AA and AAA for normal text. |
| White on Pine | 9.74:1 | Passes WCAG AA and AAA for normal text. |
| Ink on Sage | 11.81:1 | Passes WCAG AA and AAA for normal text. |
| Muted Green on Sage | 4.25:1 | Fails WCAG AA for normal text; do not use. |

Do not infer that the website conforms to WCAG from this palette check. Contrast must be tested again in actual components, states, images and responsive layouts.

### Colour balance guidance

Use Paper/Chalk as the majority surfaces, Ink for reading, Pine as a focused brand/action colour, Sage for occasional low-emphasis surfaces, and Clay sparingly for emphasis. Do not fill every section with Pine or use Clay as a large page background.

---

## 4. Typography

### Selected family: Inter

Use **Inter** for the brand system, with **Inter Display** for large headings and the wordmark. Inter was selected for its clear screen rendering, open letterforms and useful numeral support for property and financial information.

The Inter project identifies the family as licensed under the **SIL Open Font License 1.1**, which permits commercial use subject to the licence terms. Source and licence:
- Project: https://github.com/rsms/inter
- Licence: https://github.com/rsms/inter/blob/master/LICENSE.txt
- Accessed: 17 December 2026

The font files have **not** been copied into this repository. Obtain the original unmodified font and retain its licence when bundling it with a future website or client package. Do not redistribute modified font files under a reserved name.

### Type styles

| Role | Family / weight | Recommended size / line height | Use |
|---|---|---|---|
| Display 1 | Inter Display 600 | 48 / 56 px | Main statement or campaign heading. |
| Display 2 | Inter Display 600 | 36 / 44 px | Major section headings. |
| Heading 1 | Inter 600 | 28 / 36 px | Page-level headings. |
| Heading 2 | Inter 600 | 22 / 30 px | Subsection headings. |
| Heading 3 | Inter 600 | 18 / 26 px | Smaller content headings. |
| Body Large | Inter 400 | 18 / 28 px | Introductory explanations. |
| Body | Inter 400 | 16 / 24 px | Default reading copy. |
| Body Small | Inter 400 | 14 / 20 px | Secondary details and supporting copy. |
| Label | Inter 500 | 12 / 16 px | Metadata, captions and short labels. |
| Numbers | Inter 500; tabular numerals | Context-dependent | Financial values, dates and tables. |

### Typography rules

- Use sentence case for most headings.
- Use uppercase only for short utility labels or the stacked logo's brand line.
- Keep line lengths comfortable; avoid wide blocks of dense financial or legal text.
- Use tabular numerals for monetary values, percentages, dates and comparable figures.
- Do not use extra-light weights for important information.
- Avoid condensed or display-only fonts for body copy.
- Do not use italic as the only way to indicate a caveat or risk.
- The scale above is a brand recommendation; Stage 08 will translate it into actual responsive UI tokens.

---

## 5. Layout, spacing and graphic language

This is a brand-level visual foundation, not a website grid or page layout.

### Spacing

Use a 4 px base unit, with 8 px as the common rhythm:
- Micro spacing: 4 / 8 px.
- Component spacing: 12 / 16 / 24 px.
- Section spacing: 32 / 48 / 64 px.

Keep spacing consistent and make grouping clearer before adding decoration.

### Grid

- Use clear alignment axes and consistent left edges.
- Prefer simple columns and restrained asymmetry over decorative card mosaics.
- Keep diagrams aligned to a shared baseline and show the relationship between elements clearly.
- Detailed responsive grid and content widths belong to Stage 08 and the later UX stages.

### Shape and depth

- Keep corners restrained: 3–6 px for controls/panels.
- Use thin borders for grouping.
- Shadows should be rare and subtle; do not use elevation as a substitute for hierarchy.
- Avoid pills, excessive rounded cards, glass effects and random decorative shapes.

### Icon style

Use simple line icons with consistent 1.75–2 px stroke weight, minimal detail and square/low-radius geometry. Use filled icons only where a clear selected/active state requires them. Avoid mixing unrelated icon packs or emoji in formal brand material.

### Graphic motifs

- Open boundary lines.
- Parcel/record-style annotations and simple section markers.
- Precisely aligned dividers and index labels.
- Simple explanatory line diagrams when the actual legal/operational model is documented.

Do not build a decorative “property grid” motif that could be mistaken for an actual title plan, cadastral record or legal drawing.

---

## 6. Photography and illustration direction

### Photography

Use client-owned, commissioned or properly licensed property imagery. The long-term direction should be documentary and editorial:

- Show the actual property, relevant spaces and context.
- Prefer balanced natural light, honest perspective and architectural detail.
- Include people only when the image is authentic and permissions are in place.
- Show residential, hospitality or commercial categories only when Renxt confirms those assets are actually in its scope.
- Keep image captions and asset locations factual.

Avoid:
- Generic luxury-property stock presented as Renxt inventory.
- Unverified property exteriors or tenant imagery.
- Keys, handshakes, money, coins, floating buildings and staged “investor” portraits.
- Heavy colour grading that changes the apparent condition of a property.
- Imagery that makes a projected return or property performance feel certain.

### Illustration

Use restrained line diagrams only to explain a verified process, legal structure, income calculation or property lifecycle. Label the source and date when diagrams refer to real data. Do not draw a title ownership chain until the legal entities and investor interests are confirmed.

### Client-supplied imagery still required

- Approved real property photography and permission details.
- Approved team/founder portraits, if the website uses them.
- Any real property documentation that can legally be displayed.
- Approved third-party logos or partner identities, with permission and context.

All of the above are [CLIENT INPUT REQUIRED].

---

## 7. Asset provenance and licence register

| Asset / source | Provenance | Usage note |
|---|---|---|
| Renxt symbol and logo lockups | Original vector artwork created for this project in Stage 04. | Project-created artwork. Legal/trademark clearance has not been performed. |
| Colour palette and tokens | Original system defined for this project. | Project-created values; no third-party palette copied. |
| Inter / Inter Display | Rasmus Andersson / Inter Project. https://github.com/rsms/inter | SIL Open Font License 1.1. Commercial use and embedding are permitted subject to the full licence. Font files are not included in the repo. |
| Property photography | None added in Stage 04. | Client-owned/commissioned/licensed image inputs still required. |
| Third-party icons/illustrations | None added in Stage 04. | Use a coherent, appropriately licensed library only if a later stage requires it. |

### Clearance limitations

- No trademark search or legal clearance has been performed for “Renxt”.
- No company-name registry, domain or social-handle availability check has been performed.
- The official legal entity name and brand spelling remain to be confirmed.
- This identity does not imply regulatory status, title ownership, an SM-REIT, tokenization or guaranteed income.

---

## 8. Use of the strategic line

Approved strategic line: **“Know the asset. Understand the interest.”**

Use it as a supporting brand line in selected contexts, not as a legal or investment claim. It should introduce a clear explanation of the asset and the investor's actual legal interest. If the final product does not provide the information implied by the line, revise the promise before public launch.

---

## 9. Decisions and remaining inputs

### Decisions recorded for Stage 04

- Territory A — Clarity before commitment — approved by the user on 17 December 2026.
- “Know the asset. Understand the interest.” approved by the user on 17 December 2026.
- Working artwork spelling: Renxt, following the Stage 03 recommendation.
- Visual direction: open-boundary R symbol, Pine/Ink/Paper palette, Inter typography and restrained editorial/architectural graphic language.
- One logo route was developed; no alternate directions were added because they do not represent a material strategic choice at this point.

### Still requiring client input

1. Confirm that the official brand spelling is Renxt (not ReNxt) and confirm pronunciation.
2. Confirm legal entity name and intended countries before trademark clearance.
3. Supply the final legal model, property jurisdictions and approved terminology before Stage 06 public-facing copy.
4. Supply real assets, property imagery and proof before any asset-specific claims or imagery are used.
5. Stage 01 business discovery remains outstanding.

---

## 10. Stage 04 acceptance check

| Acceptance criterion | Result |
|---|---|
| Visual concept connected to approved positioning | Complete |
| Logo route developed and selected | Complete; one route |
| Primary / stacked / monochrome / reversed / symbol / favicon / avatar variants | Complete as SVG assets |
| Editable vector masters provided | Complete; SVG vector assets with live editable wordmark text |
| Clear space, min size, backgrounds, placement and misuse rules | Complete |
| Colour system with HEX/RGB and semantic roles | Complete |
| Contrast pairs calculated and failing use identified | Complete; palette calculation only |
| Typography, hierarchy, weights and licence notes | Complete |
| Spacing, shape, icon and graphic principles | Complete |
| Photography/illustration direction and client inputs | Complete |
| Asset provenance and licence register | Complete |
| No website layout or implementation started | Confirmed |

**Stage result:** Stage 04 identity system is created and saved. It is a working visual identity for the approved clarity-led strategy, not a legal clearance of the Renxt name or a claim about the company's investment structure.

**Not created:** website pages, sitemap, wireframes, website UI, motion system or production application code.

**Next prompt:** docs/prompts/05_SITEMAP_AND_UX_ARCHITECTURE.md — do not begin until the client instructs the next stage. Stage 01 remains outstanding and should be completed before page architecture is treated as final.
