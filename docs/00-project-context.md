# Renxt — Project Context & Setup

**Stage:** 00 — Project setup and context  
**Status:** Complete; pending client answers for the questions below  
**Prepared:** 17 December 2026  
**Repository:** https://github.com/rmcool26/171226-v1-renxt  
**Branch inspected:** main  
**Inspected commit:** dbd71bdbff643b5c02b02232c12bf282f5444a92

## 1. Supplied project facts

- **Company / brand name:** Renxt (also written “ReNxt” in the supplied business description; preferred official styling requires confirmation).
- **Business description supplied by client:** “ReNxt breaks exceptional residential, hospitality, and commercial assets into titled fractional shares. You invest, we steward the deed, and rental yield flows back to you every quarter.”
- **Current client website:** http://122.176.104.244:3016/
- **Named competitor/reference:** https://prypco.com/mint
- **Intended project outcome:** A complete company brand and website, to be developed through the repository's numbered prompt pack, one stage at a time.

The description is treated as client-provided wording, not independent verification of the legal or operational model. In particular, “titled fractional shares”, deed stewardship and quarterly rental yield require confirmation of the exact ownership structure, entity responsible, asset jurisdictions, and distribution terms before public-facing claims are written.

## 2. Repository and workspace audit

### Repository inspection
- Repository exists and is accessible: `rmcool26/171226-v1-renxt`.
- Default branch: `main`; branch is not protected.
- Connected GitHub identity has admin/maintain/push permissions.
- Initial commit: `dbd71bdbff643b5c02b02232c12bf282f5444a92` (“first commit”).
- Repository tree contains project documentation only: `docs/AGENTS.md`, `docs/MASTER_ORCHESTRATOR.md`, `docs/START_HERE.md`, `docs/prompts/00–13`, and reference prompt documents.
- The instructions currently live at `docs/AGENTS.md`, not the repository root as recommended by `docs/START_HERE.md`; this path discrepancy is recorded, not silently changed.
- No application source, framework manifest, package scripts, routes, public assets, tests, deployment config or website implementation were present in the inspected tree.
- No application files or user implementation were present to preserve. The GitHub API was used for remote inspection; a local clone/status check was not available, so no claim is made about a local working tree.

### Instructions reviewed
- `docs/AGENTS.md`
- `docs/START_HERE.md`
- `docs/MASTER_ORCHESTRATOR.md`
- `docs/prompts/00_PROJECT_SETUP.md`

### Workspace conclusion
This is a newly initialized, documentation-only repository, not an existing website codebase. Stage 00 must not scaffold a framework, install dependencies, or create design/code assets.

## 3. Business-category implications and future work

These are planning observations for later prompts, not work completed in this stage:
- **Business-model clarity:** distinguish direct co-ownership / title registration from shares in an SPV, trust units, tokenized interests or another contractual structure. These are not interchangeable descriptions.
- **Property and investment lifecycle:** clarify sourcing, asset diligence, acquisition, ownership record, leasing, property operations, rental-income calculation, fees, reporting and exits.
- **Investor journey:** later discovery should map eligibility, onboarding/KYC, disclosures, investment commitment, payment, ownership evidence, portfolio reporting, distributions and exit.
- **Proof and trust:** later stages will need substantiated entity details, legal structure, property-level documentation, independent valuation/diligence process, operator/manager responsibilities, risk statements and audited performance evidence where available.
- **Content and conversion:** explain the model in plain language without implying guaranteed returns, assured liquidity, risk-free ownership or regulatory approval unless supported and cleared.
- **Property categories:** residential, hospitality and commercial are included in the supplied description; actual asset availability and investment eligibility remain unconfirmed.
- **Audience/geography:** investor location, asset jurisdictions, residency restrictions and target audience must be established before positioning and regulatory-sensitive copy.

## 4. Initial external reference notes (limited, not a competitor audit)

The supplied PRYPCO Mint page was retrieved for review on 17 December 2026 (the indexed page indicated it had last been crawled approximately four months earlier, so dynamic page content may have changed). Its published content presents tokenized Dubai real estate and gold, a Buy/Earn/Sell journey, property sourcing, funding, tokenization, property management, rental distributions and exit information. It also describes a marketplace with a three-month lock-in rule and says rental distributions are monthly. The hero includes an 8–12% projected net annual ROI claim accompanied by a non-guarantee disclaimer. Some property-listing data returned visible “Error” states in the page extraction. Treat all vendor claims as claims made by the site, not independently verified facts and not evidence that Renxt offers equivalent capabilities. The client's supplied Renxt description says quarterly yield; do not change this to monthly.

Relevant public sources reviewed:
- PRYPCO Mint: https://prypco.com/mint
- PRYPCO Mint terms: https://prypco.com/mint/terms-and-conditions
- PRYPCO Mint help article on onboarding (published 6 August 2026): https://help.prypco.com/mint/en/articles/13627737-how-to-invest-in-tokenized-real-estate-on-prypco-mint
- SEBI REIT regulations page, amended 18 April 2026: https://www.sebi.gov.in/legal/regulations/apr-2026/securities-and-exchange-board-of-india-real-estate-investment-trusts-regulations-2014-last-amended-on-april-18-2026-_101013.html
- SEBI SM-REIT FAQ (issued 18 June 2024): https://www.sebi.gov.in/sebi_data/faqfiles/jun-2024/1718694738855.pdf

**Important boundary:** This is not legal advice or a legal classification of Renxt. The SEBI materials indicate a specific Indian SM-REIT framework, but whether it applies to Renxt depends on its actual structure, asset pool, offer, parties and jurisdictions. Obtain qualified Indian securities/real-estate legal review before making regulatory, ownership or investment claims.

The current client website could not be reliably inspected through the available page retrieval. It should be reviewed directly in a browser during Stage 01/02.

## 5. Critical questions

### Must answer now (before business discovery and any public investment claims)

1. **Where is Renxt incorporated and where are the properties located?** Please specify each country/state currently in scope.
2. **What exactly does “titled fractional shares” mean legally?** Do investors become registered co-owners on the property title, hold shares/units in an SPV or trust that owns the property, receive tokenized interests, or use another structure? Please provide the legal entity/structure or mark it as not yet finalized.
3. **Who is the investor audience and what eligibility limits apply?** For example: India residents, NRIs, overseas investors, institutions, or a defined subset. This materially changes the offer and onboarding requirements.
4. **Is Renxt already operating with live assets/investors, or is this a pre-launch concept?** Confirm whether any properties are available now and whether quarterly distributions have already occurred.
5. **What is the website's intended role at launch?** Lead-generation and education only, property listings, investor account/onboarding, or accepting investments/payments. Do not expose transactional functionality until its regulatory, operational and security requirements are confirmed.

### Can confirm later

- Official brand spelling/capitalization: “Renxt”, “ReNxt” or another registered form.
- Legal company name, registration jurisdiction/number, registered address and contact details.
- Founder/team biographies and approved photography.
- Minimum investment, ticket sizes, fees, lock-in, holding period, exit and transfer rules.
- Distribution calculation, timing, deductions, reserves, vacancy/maintenance treatment and reporting frequency.
- Asset selection criteria, valuation process, property manager, custodian/trustee and service-provider details.
- Verified operating metrics, track record, portfolio size and case studies.
- Brand preferences, domains, hosting, CMS/technology and launch deadline.
- Approved legal disclosures, risk factors, privacy policy, terms and complaints/grievance process.

## 6. Safe working assumptions

These are temporary and reversible; they are not statements of fact.
- The initial website is an informational/lead-generation experience until the client confirms that investment onboarding or transactions are approved and operational.
- No returns, yields, appreciation, liquidity, minimum investment or performance figures will be published without evidence and appropriate approval.
- No claim of direct title ownership, regulatory authorization, investor protection or guaranteed quarterly payment will be made until documented and reviewed.
- Residential, hospitality and commercial are treated as intended categories from the client description, not confirmed inventory.
- Unknown facts will be marked `[CLIENT INPUT REQUIRED]`.
- Competitor patterns may inform usability principles, but Renxt's legal model, copy and identity must be original.

## 7. Stage sequence and control

Work will proceed using `docs/prompts/00` through `docs/prompts/13` in order. Each stage will be completed, documented and reported before moving to the next. Material decisions about ownership claims, audience, regulated activity, functionality, spend and public launch require client input/approval. No framework, design, logo, sitemap, UI or application code is created in Stage 00.

**Next prompt:** `docs/prompts/01_DISCOVERY_AND_SCOPE.md` — do not begin until the client provides the critical answers or explicitly authorizes documented assumptions for unresolved points.

---

## 8. Client clarification — UAE and PRYPCO Mint-equivalent model (21 December 2026)

The client confirmed the launch market is the UAE and explicitly stated that Renxt uses the same underlying legal structure, ownership rights, regulated entity, licence arrangements and operational providers as PRYPCO Mint. This latest clarification supersedes the earlier open question and earlier contractual-interest-only working language.

The PRYPCO Mint reference terms describe proportional direct property ownership registered with the Dubai Land Department, represented in tokenised form. Its public terms/disclosures identify the broker-dealer, tokenisation/custody, client-money/banking, KYC/AML, payment and property-management roles. See the latest reference pages in docs/legal-and-claims-register.md.

Treat this as the client-confirmed product-model direction for design and information architecture. The exact Renxt operating relationship and the public use of entity names, licence numbers and provider claims must be checked against the executed Renxt agreements and approved by qualified counsel before launch.
