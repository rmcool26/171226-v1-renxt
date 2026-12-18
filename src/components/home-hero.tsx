"use client";

import Link from "next/link";
import { useState } from "react";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

type HeroVariant = "asset-first" | "investor-brief" | "marketplace-first";

const reviewTabs = [
  {
    id: "asset",
    label: "The property",
    title: "Start with the asset.",
    body: "Understand the property's location, current use, condition and the information supplied for review. Each important fact should have a source and an update date.",
    checks: ["Property identity and address", "Condition and current use", "Supporting records and dates"],
  },
  {
    id: "interest",
    label: "Legal interest",
    title: "Understand what you receive.",
    body: "The legal instrument, title holder, investor rights and restrictions need to be clear in the relevant documents before you make a decision.",
    checks: ["Legal instrument and issuer", "Registered title holder", "Investor rights and restrictions"],
  },
  {
    id: "numbers",
    label: "The numbers",
    title: "Read the assumptions.",
    body: "Review costs, fees and any income information alongside the source, date and calculation method. Historical figures, current facts and projections are not interchangeable.",
    checks: ["Fees and deductions", "Source and valuation date", "Actuals, assumptions and projections"],
  },
  {
    id: "exit",
    label: "Exit conditions",
    title: "Know the route out.",
    body: "Review the holding period, transfer restrictions, fees and conditions for an exit. A buyer or a particular exit date should never be assumed.",
    checks: ["Holding and transfer terms", "Exit process and related fees", "Liquidity and timing limitations"],
  },
] as const;

const assetTypes = [
  {
    id: "residential",
    label: "Residential",
    title: "Homes and living spaces.",
    body: "Review the property, its location, intended use, occupancy information and the documents supplied for the specific opportunity.",
  },
  {
    id: "hospitality",
    label: "Hospitality",
    title: "Places built around stays.",
    body: "Understand the asset's operating context, management arrangements, occupancy evidence and the terms that apply to the specific property.",
  },
  {
    id: "commercial",
    label: "Commercial",
    title: "Spaces for business.",
    body: "Examine the property's use, tenancy information, operating costs, supporting records and any restrictions attached to the offer.",
  },
] as const;

function ArchitectureDrawing({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      className={compact ? "hero-art hero-art--compact" : "hero-art"}
      viewBox="0 0 680 460"
      role="img"
      aria-labelledby="hero-architecture-title hero-architecture-desc"
    >
      <title id="hero-architecture-title">Architectural line illustration</title>
      <desc id="hero-architecture-desc">
        An original illustration of a residential building, shown as a visual motif and not a property listing.
      </desc>
      <path d="M25 386H652" stroke="#244B40" strokeWidth="1.5" />
      <path d="M86 386V178L328 77L571 178V386" fill="#D9E3DA" stroke="#244B40" strokeWidth="2" />
      <path d="M86 178L328 77L571 178" fill="none" stroke="#244B40" strokeWidth="2" />
      <path d="M116 191L328 103L540 191" fill="none" stroke="#93A79A" strokeWidth="1.2" />
      <rect x="116" y="207" width="425" height="179" fill="#FCFBF7" stroke="#244B40" strokeWidth="1.5" />
      <path d="M116 267H541M116 327H541" stroke="#B8C6B9" strokeWidth="1.2" />
      <path d="M222 207V386M328 207V386M434 207V386" stroke="#B8C6B9" strokeWidth="1.2" />
      <g fill="#D9E3DA" stroke="#244B40" strokeWidth="1.4">
        <rect x="136" y="224" width="61" height="29" />
        <rect x="242" y="224" width="61" height="29" />
        <rect x="348" y="224" width="61" height="29" />
        <rect x="454" y="224" width="61" height="29" />
        <rect x="136" y="284" width="61" height="29" />
        <rect x="242" y="284" width="61" height="29" />
        <rect x="348" y="284" width="61" height="29" />
        <rect x="454" y="284" width="61" height="29" />
      </g>
      <g fill="#244B40">
        <rect x="136" y="345" width="61" height="41" />
        <rect x="454" y="345" width="61" height="41" />
      </g>
      <rect x="296" y="345" width="64" height="41" fill="#82442F" />
      <path d="M328 345V386" stroke="#F5F3EC" strokeWidth="1.2" />
      <path d="M63 386V418M594 386V418" stroke="#82442F" strokeWidth="2" />
      <path d="M25 418H652" stroke="#D7DED6" strokeWidth="1.5" />
      <path d="M45 137H112M45 137V204" fill="none" stroke="#82442F" strokeWidth="2" />
      <circle cx="45" cy="137" r="4" fill="#82442F" />
      <path d="M571 107H634V155" fill="none" stroke="#82442F" strokeWidth="1.2" />
      <path d="M605 186L634 174V386H605" fill="#EEF0E9" stroke="#93A79A" strokeWidth="1.2" />
      <path d="M616 216H626M616 252H626M616 288H626M616 324H626" stroke="#B8C6B9" strokeWidth="1.2" />
    </svg>
  );
}

function HeroPicker({ selected }: { selected: HeroVariant }) {
  const variants = [
    { id: "asset-first", label: "Asset first", note: "Editorial / architecture-led" },
    { id: "investor-brief", label: "Investor brief", note: "Interactive / decision-led" },
    { id: "marketplace-first", label: "Marketplace first", note: "Product / category-led" },
  ] as const;

  return (
    <div className="hero-variant-picker" aria-label="Homepage hero direction selector">
      <div className="hero-variant-picker__heading">
        <span className="hero-variant-picker__kicker">DESIGN REVIEW</span>
        <span className="hero-variant-picker__title">Hero direction</span>
      </div>
      <nav className="hero-variant-picker__list" aria-label="Hero variants">
        {variants.map((variant) => (
          <Link
            key={variant.id}
            href={`/?__variant=${variant.id}`}
            className="hero-variant-picker__option"
            aria-current={selected === variant.id ? "page" : undefined}
          >
            <span className="hero-variant-picker__label">{variant.label}</span>
            <span className="hero-variant-picker__note">{variant.note}</span>
          </Link>
        ))}
      </nav>
      <label className="hero-variant-picker__select-label" htmlFor="hero-variant-select">Change direction</label>
      <select
        id="hero-variant-select"
        className="hero-variant-picker__select"
        value={selected}
        onChange={(event) => {
          window.location.assign(`/?__variant=${event.target.value}`);
        }}
      >
        {variants.map((variant) => <option key={variant.id} value={variant.id}>{variant.label}</option>)}
      </select>
      <p className="hero-variant-picker__foot">Review-only preview. The default public homepage remains unchanged.</p>
    </div>
  );
}

function AssetFirstHero() {
  return (
    <section className="home-hero hero-direction hero-direction--asset">
      <Container className="hero-asset-grid">
        <div className="hero-asset-copy">
          <Eyebrow>Property marketplace</Eyebrow>
          <h1>Know the asset.<br />Understand the interest.</h1>
          <p className="hero-direction__intro">
            Start with the property, understand the investment terms and review the information before you decide what to do next.
          </p>
          <div className="button-row hero-direction__actions">
            <ButtonLink href="/properties">Explore properties</ButtonLink>
            <ButtonLink href="/how-it-works" variant="secondary">How it works</ButtonLink>
          </div>
          <Link className="hero-direction__text-link" href="/trust">How Renxt reviews listings <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-asset-visual">
          <div className="hero-asset-visual__topline"><span>RENXT / 01</span><span>ARCHITECTURAL STUDY</span></div>
          <ArchitectureDrawing />
          <div className="hero-asset-visual__caption">
            <strong>Begin with the property.</strong>
            <span>Illustrative artwork · Not a live listing</span>
          </div>
        </div>
      </Container>
    </section>
  );
}

function InvestorBriefHero() {
  const [activeTab, setActiveTab] = useState<(typeof reviewTabs)[number]["id"]>("asset");
  const active = reviewTabs.find((item) => item.id === activeTab) ?? reviewTabs[0];

  return (
    <section className="home-hero hero-direction hero-direction--brief">
      <Container className="hero-brief-layout">
        <div className="hero-brief-copy">
          <Eyebrow>A more considered property investment</Eyebrow>
          <h1>Before you invest,<br />know what you’re buying.</h1>
          <p className="hero-direction__intro">
            Explore property opportunities with the information that matters in view: the asset, the legal interest, the numbers and the way out.
          </p>
          <div className="button-row hero-direction__actions">
            <ButtonLink href="/properties">Explore properties</ButtonLink>
            <ButtonLink href="/how-it-works" variant="secondary">Understand the process</ButtonLink>
          </div>
          <p className="hero-brief-copy__caveat">Property approval for publication is not investment approval or a guarantee of performance.</p>
        </div>
        <div className="hero-brief-panel">
          <div className="hero-brief-panel__head">
            <div>
              <span className="hero-brief-panel__eyebrow">YOUR REVIEW CHECKLIST</span>
              <h2>What to look at</h2>
            </div>
            <span className="hero-brief-panel__count">01 / 04</span>
          </div>
          <div className="hero-brief-tabs" role="tablist" aria-label="Investor review topics">
            {reviewTabs.map((tab, index) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`review-tab-${tab.id}`}
                aria-selected={activeTab === tab.id}
                aria-controls="review-panel"
                tabIndex={activeTab === tab.id ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
              >
                <span>0{index + 1}</span>
                {tab.label}
              </button>
            ))}
          </div>
          <div
            className="hero-brief-panel__content"
            role="tabpanel"
            id="review-panel"
            aria-labelledby={`review-tab-${active.id}`}
          >
            <h3>{active.title}</h3>
            <p>{active.body}</p>
            <ul>
              {active.checks.map((check) => <li key={check}>{check}</li>)}
            </ul>
          </div>
          <div className="hero-brief-panel__foot">
            <span>Information checklist</span>
            <span>Specific documents vary by property</span>
          </div>
        </div>
      </Container>
    </section>
  );
}

function MarketplaceFirstHero() {
  const [activeType, setActiveType] = useState<(typeof assetTypes)[number]["id"]>("residential");
  const active = assetTypes.find((item) => item.id === activeType) ?? assetTypes[0];

  return (
    <section className="home-hero hero-direction hero-direction--market">
      <Container>
        <div className="hero-market-heading">
          <Eyebrow>Explore the property marketplace</Eyebrow>
          <h1>Property is the starting point.</h1>
          <p className="hero-direction__intro">
            Take a closer look at the asset, the information available and the terms attached to each opportunity.
          </p>
          <div className="button-row hero-direction__actions">
            <ButtonLink href="/properties">Browse properties</ButtonLink>
            <ButtonLink href="/how-it-works" variant="secondary">How Renxt works</ButtonLink>
          </div>
        </div>
        <div className="hero-market-showcase">
          <div className="hero-market-showcase__visual">
            <ArchitectureDrawing compact />
            <div className="hero-market-showcase__stamp">PROPERTY<br />FIRST</div>
          </div>
          <div className="hero-market-showcase__detail">
            <span className="hero-market-showcase__eyebrow">EXPLORE BY PROPERTY TYPE</span>
            <h2>Choose where to begin.</h2>
            <div className="hero-market-types" role="tablist" aria-label="Property types">
              {assetTypes.map((type, index) => (
                <button
                  type="button"
                  key={type.id}
                  role="tab"
                  id={`asset-type-${type.id}`}
                  aria-selected={activeType === type.id}
                  aria-controls="asset-type-panel"
                  onClick={() => setActiveType(type.id)}
                >
                  <span>0{index + 1}</span>{type.label}
                </button>
              ))}
            </div>
            <div className="hero-market-type-panel" role="tabpanel" id="asset-type-panel" aria-labelledby={`asset-type-${active.id}`}>
              <h3>{active.title}</h3>
              <p>{active.body}</p>
            </div>
            <span className="hero-market-showcase__note">Illustrative artwork · Property inventory is not connected in this preview</span>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function HomeHero({ selected }: { selected: HeroVariant }) {
  return (
    <>
      <HeroPicker selected={selected} />
      {selected === "investor-brief"
        ? <InvestorBriefHero />
        : selected === "marketplace-first"
          ? <MarketplaceFirstHero />
          : <AssetFirstHero />}
    </>
  );
}
