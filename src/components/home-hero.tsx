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
    short: "Homes and living spaces",
    title: "Start with how the property is used.",
    body: "Review the location, current use, occupancy information and condition records. The information available will vary by property.",
    signals: ["Location and current use", "Occupancy information", "Condition and records"],
  },
  {
    id: "hospitality",
    label: "Hospitality",
    short: "Places built around stays",
    title: "Understand the operating context.",
    body: "Look at how the asset is operated, how management is arranged and which occupancy or operating records are supplied.",
    signals: ["Operating model", "Management arrangements", "Occupancy evidence"],
  },
  {
    id: "commercial",
    label: "Commercial",
    short: "Spaces for business",
    title: "Look beyond the building.",
    body: "Review permitted use, tenancy details, operating costs and any restrictions recorded for the specific property.",
    signals: ["Permitted use", "Tenancy information", "Costs and restrictions"],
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

function PropertyTypeArtwork({ type }: { type: (typeof assetTypes)[number]["id"] }) {
  return (
    <svg className="hero-market-stage__art" viewBox="0 0 760 490" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="renxt-market-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#9EAE9F" strokeWidth="0.7" opacity="0.42" />
        </pattern>
      </defs>
      <rect width="760" height="490" fill="#E4EBE3" />
      <rect width="760" height="490" fill="url(#renxt-market-grid)" />
      <circle cx="578" cy="112" r="76" fill="#F2E7D5" />
      <path d="M0 351C110 321 194 330 287 350C408 376 546 349 760 318V490H0Z" fill="#D0DDD1" />
      <path d="M0 420C142 392 253 410 374 421C510 433 627 407 760 390V490H0Z" fill="#C2D2C5" />
      <path d="M60 430H700" stroke="#789080" strokeWidth="1.3" />
      <path d="M95 431L138 395L181 431M592 431L626 398L660 431" fill="none" stroke="#789080" strokeWidth="1.5" />
      {type === "residential" ? (
        <g stroke="#244B40" strokeWidth="2" strokeLinejoin="round">
          <path d="M128 236L380 88L632 236" fill="#D9C9B6" />
          <path d="M164 220H596V419H164Z" fill="#FCFBF7" />
          <path d="M164 292H596M164 355H596" fill="none" stroke="#B6C5B8" strokeWidth="1.3" />
          <path d="M272 220V419M380 220V419M488 220V419" fill="none" stroke="#B6C5B8" strokeWidth="1.3" />
          <g fill="#C9D9CC" strokeWidth="1.5">
            <rect x="185" y="244" width="61" height="32" />
            <rect x="293" y="244" width="61" height="32" />
            <rect x="401" y="244" width="61" height="32" />
            <rect x="509" y="244" width="61" height="32" />
            <rect x="185" y="309" width="61" height="32" />
            <rect x="293" y="309" width="61" height="32" />
            <rect x="401" y="309" width="61" height="32" />
            <rect x="509" y="309" width="61" height="32" />
          </g>
          <g fill="#244B40">
            <rect x="185" y="376" width="61" height="43" />
            <rect x="509" y="376" width="61" height="43" />
          </g>
          <rect x="349" y="364" width="62" height="55" fill="#82442F" />
          <path d="M380 364V419" stroke="#F5F3EC" strokeWidth="1.4" />
          <path d="M143 221H617" fill="none" stroke="#244B40" strokeWidth="1.2" />
        </g>
      ) : type === "hospitality" ? (
        <g stroke="#244B40" strokeWidth="2" strokeLinejoin="round">
          <path d="M220 143L380 79L540 143" fill="#D9C9B6" />
          <rect x="230" y="143" width="300" height="276" fill="#FCFBF7" />
          <path d="M230 223H530M230 302H530M230 374H530" fill="none" stroke="#AABCAF" strokeWidth="1.5" />
          <g fill="#C9D9CC" strokeWidth="1.5">
            <rect x="255" y="166" width="43" height="38" />
            <rect x="331" y="166" width="43" height="38" />
            <rect x="407" y="166" width="43" height="38" />
            <rect x="483" y="166" width="27" height="38" />
            <rect x="255" y="246" width="43" height="38" />
            <rect x="331" y="246" width="43" height="38" />
            <rect x="407" y="246" width="43" height="38" />
            <rect x="483" y="246" width="27" height="38" />
            <rect x="255" y="322" width="43" height="34" />
            <rect x="331" y="322" width="43" height="34" />
            <rect x="407" y="322" width="43" height="34" />
            <rect x="483" y="322" width="27" height="34" />
          </g>
          <path d="M205 419H555M325 419V375H435V419" fill="none" strokeWidth="2.2" />
          <path d="M310 374H450L431 351H329Z" fill="#82442F" />
          <rect x="356" y="385" width="48" height="34" fill="#244B40" />
        </g>
      ) : (
        <g stroke="#244B40" strokeWidth="2" strokeLinejoin="round">
          <path d="M148 170L592 126V419H148Z" fill="#FCFBF7" />
          <path d="M148 170L592 126" fill="none" strokeWidth="3" />
          <path d="M148 229L592 193M148 291L592 258M148 353L592 322" fill="none" stroke="#AABCAF" strokeWidth="1.5" />
          <path d="M222 162V419M296 155V419M370 148V419M444 141V419M518 134V419" fill="none" stroke="#AABCAF" strokeWidth="1.5" />
          <g fill="#C9D9CC" strokeWidth="1.2">
            <path d="M166 183L204 179V214L166 218Z" />
            <path d="M240 175L278 171V208L240 212Z" />
            <path d="M314 168L352 164V202L314 206Z" />
            <path d="M388 161L426 157V196L388 199Z" />
            <path d="M462 154L500 150V190L462 193Z" />
            <path d="M536 147L574 143V184L536 187Z" />
            <path d="M166 244L204 241V276L166 280Z" />
            <path d="M240 238L278 234V270L240 274Z" />
            <path d="M314 231L352 227V264L314 268Z" />
            <path d="M388 224L426 220V258L388 261Z" />
            <path d="M462 217L500 213V252L462 255Z" />
            <path d="M536 211L574 207V245L536 248Z" />
          </g>
          <rect x="300" y="354" width="96" height="65" fill="#244B40" />
          <path d="M148 419H592" fill="none" strokeWidth="3" />
        </g>
      )}
      <g fill="#789080" stroke="#244B40" strokeWidth="1.5">
        <path d="M88 431C88 405 98 385 112 385C126 385 136 405 136 431Z" />
        <path d="M624 431C624 406 636 387 650 387C664 387 676 406 676 431Z" />
      </g>
      <path d="M350 447H410" stroke="#82442F" strokeWidth="2" />
    </svg>
  );
}

function MarketCategoryIcon({ type }: { type: (typeof assetTypes)[number]["id"] }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="hero-market-type-button__icon">
      {type === "residential" ? (
        <path d="M5 15.5 16 6l11 9.5M8.5 14.5V26h15V14.5M13 26v-7h6v7" />
      ) : type === "hospitality" ? (
        <><path d="M7 27V6h18v21M4 27h24M11 11h3M18 11h3M11 16h3M18 16h3M13 27v-6h6v6" /><path d="M5 9h2M25 9h2" /></>
      ) : (
        <><path d="M5 27V9l11-4 11 4v18M3 27h26M10 12h3M19 12h3M10 17h3M19 17h3M10 22h3M19 22h3" /></>
      )}
    </svg>
  );
}

function MarketplaceFirstHero() {
  const [activeType, setActiveType] = useState<(typeof assetTypes)[number]["id"]>("residential");
  const active = assetTypes.find((item) => item.id === activeType) ?? assetTypes[0];
  const activeIndex = assetTypes.findIndex((item) => item.id === activeType) + 1;

  return (
    <section className="home-hero hero-direction hero-direction--market">
      <Container>
        <div className="hero-market-layout">
          <div className="hero-market-heading">
            <Eyebrow>Explore the Renxt marketplace</Eyebrow>
            <h1>Explore property.<em>Start with the details.</em></h1>
            <p className="hero-direction__intro">
              Start with the kind of property that interests you. Then look closer at the asset, the supporting information and the terms behind the opportunity.
            </p>
            <div className="button-row hero-direction__actions">
              <ButtonLink href="/properties">Browse properties</ButtonLink>
              <ButtonLink href="/how-it-works" variant="secondary">How Renxt works</ButtonLink>
            </div>
            <div className="hero-market-principles" aria-label="What to review">
              <span><b>01</b>The property</span>
              <span><b>02</b>The information</span>
              <span><b>03</b>The terms</span>
            </div>
          </div>

          <div className="hero-market-explorer">
            <div className="hero-market-stage">
              <div className="hero-market-stage__topline">
                <span>RENXT / PROPERTY EXPLORER</span>
                <span>0{activeIndex} / 03</span>
              </div>
              <PropertyTypeArtwork type={activeType} />
              <div className="hero-market-stage__caption">
                <span>SELECTED PROPERTY TYPE</span>
                <strong>{active.label}</strong>
                <small>{active.short}</small>
              </div>
              <span className="hero-market-stage__index" aria-hidden="true">0{activeIndex}</span>
            </div>

            <div className="hero-market-explorer__body">
              <div className="hero-market-explorer__heading">
                <span>EXPLORE BY PROPERTY TYPE</span>
                <span>CHOOSE A STARTING POINT</span>
              </div>
              <div className="hero-market-types" role="group" aria-label="Choose a property type">
                {assetTypes.map((type, index) => (
                  <button
                    type="button"
                    key={type.id}
                    className="hero-market-type-button"
                    aria-pressed={activeType === type.id}
                    onClick={() => setActiveType(type.id)}
                  >
                    <MarketCategoryIcon type={type.id} />
                    <span>{type.label}</span>
                    <small>0{index + 1}</small>
                  </button>
                ))}
              </div>

              <div className="hero-market-detail" aria-live="polite" aria-atomic="true">
                <div className="hero-market-detail__copy">
                  <span>WHAT TO LOOK FOR</span>
                  <h2>{active.title}</h2>
                  <p>{active.body}</p>
                </div>
                <ul className="hero-market-signals">
                  {active.signals.map((signal) => <li key={signal}>{signal}</li>)}
                </ul>
              </div>
              <p className="hero-market-explorer__note">
                Category guide only. Artwork is illustrative; live property inventory is not connected in this preview.
              </p>
            </div>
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
