"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

export type HeroVariant = "discovery" | "editorial" | "guided";
export type HeroState = "ideal" | "loading" | "empty" | "error";
export type HeroTheme = "light" | "dark";
export type HeroViewport = "desktop" | "mobile";

type HeroProps = {
  variant: HeroVariant;
  state: HeroState;
  theme: HeroTheme;
  viewport: HeroViewport;
  reviewMode: boolean;
};

const variants: { id: HeroVariant; title: string; description: string }[] = [
  { id: "discovery", title: "Marketplace discovery", description: "Product-led / category first" },
  { id: "editorial", title: "Property editorial", description: "Asset story / information first" },
  { id: "guided", title: "Guided review", description: "Step-by-step / process first" },
];

const states: { id: HeroState; title: string }[] = [
  { id: "ideal", title: "Ideal" },
  { id: "loading", title: "Loading" },
  { id: "empty", title: "Empty" },
  { id: "error", title: "Error" },
];

const categories = [
  {
    id: "residential",
    label: "Residential",
    summary: "Homes and living spaces",
    title: "Begin with the property itself.",
    detail: "Review its location, current use, condition and the records supplied for the specific property.",
    checks: ["Location and property identity", "Current use and occupancy", "Condition records and dates"],
  },
  {
    id: "hospitality",
    label: "Hospitality",
    summary: "Places built around stays",
    title: "Understand how the asset operates.",
    detail: "Look for the operating model, management arrangements and the evidence provided about occupancy and use.",
    checks: ["Operating model", "Management arrangements", "Occupancy information"],
  },
  {
    id: "commercial",
    label: "Commercial",
    summary: "Spaces for business",
    title: "Look beyond the building.",
    detail: "Check permitted use, tenancy information, operating costs and any restrictions disclosed for the property.",
    checks: ["Permitted use", "Tenancy information", "Costs and restrictions"],
  },
] as const;

const reviewItems = [
  {
    id: "property",
    number: "01",
    label: "The property",
    title: "Start with the asset.",
    copy: "Understand what the property is, where it is, how it is used and which records support those details.",
    questions: ["Property identity and address", "Current use and condition", "Source and date of records"],
  },
  {
    id: "interest",
    number: "02",
    label: "The legal interest",
    title: "Understand what is being offered.",
    copy: "The legal instrument, title holder, investor rights and restrictions should be explained in the relevant documents.",
    questions: ["Legal instrument and issuer", "Title holder and structure", "Rights and restrictions"],
  },
  {
    id: "numbers",
    number: "03",
    label: "The numbers",
    title: "Read the underlying figures.",
    copy: "Separate current facts, historical results, assumptions and projections. Check the source and calculation date.",
    questions: ["Fees and deductions", "Source and valuation date", "Actuals, assumptions and projections"],
  },
  {
    id: "exit",
    number: "04",
    label: "Holding and exit",
    title: "Know the conditions.",
    copy: "Review holding, transfer and exit conditions, including restrictions, associated fees and timing uncertainty.",
    questions: ["Holding and transfer terms", "Exit process and fees", "Liquidity and timing limitations"],
  },
] as const;

const journeySteps = [
  {
    id: "explore",
    number: "01",
    label: "Explore",
    title: "Find the property information.",
    copy: "Start with a category, then understand the specific asset, location, current use and supporting information.",
    note: "A listing should identify the property and the date of its material information.",
  },
  {
    id: "review",
    number: "02",
    label: "Review",
    title: "Read the documents and terms.",
    copy: "Look at the legal interest, costs, rights, restrictions and the source of any financial figures before moving forward.",
    note: "The available documents and legal structure must be confirmed for each property.",
  },
  {
    id: "decide",
    number: "03",
    label: "Decide",
    title: "Understand the next step.",
    copy: "Use the published terms and process information to decide whether you want to continue or need more detail.",
    note: "A published listing is not a recommendation or a guarantee of an outcome.",
  },
] as const;

function makeReviewHref(
  current: { variant: HeroVariant; state: HeroState; theme: HeroTheme; viewport: HeroViewport },
  changes: Partial<{ variant: HeroVariant; state: HeroState; theme: HeroTheme; viewport: HeroViewport }>,
) {
  const next = { ...current, ...changes };
  const params = new URLSearchParams({
    __review: "1",
    __variant: next.variant,
    __state: next.state,
    __theme: next.theme,
    __viewport: next.viewport,
  });
  return "/?" + params.toString();
}

function ArrowMark() {
  return <span className="renxt-hero-arrow" aria-hidden="true">↗</span>;
}

function ReviewControls({
  value,
  show,
  onToggle,
}: {
  value: { variant: HeroVariant; state: HeroState; theme: HeroTheme; viewport: HeroViewport };
  show: boolean;
  onToggle: () => void;
}) {
  return (
    <aside className="renxt-review-chrome" aria-label="Homepage hero design review controls">
      <div className="renxt-review-chrome__top">
        <div className="renxt-review-chrome__identity">
          <span className="renxt-review-chrome__kicker">RENXT / DESIGN REVIEW</span>
          <strong>Homepage hero</strong>
        </div>
        <div className="renxt-review-chrome__tools">
          <span className="renxt-review-chrome__hint">Preview controls · no live listing requests</span>
          <button type="button" className="renxt-review-chrome__hide" onClick={onToggle}>
            {show ? "Hide controls" : "Show controls"} <span aria-hidden="true">⌃</span>
          </button>
        </div>
      </div>

      {show ? (
        <div className="renxt-review-chrome__body">
          <div className="renxt-review-group" role="group" aria-labelledby="renxt-review-variant-label">
            <span className="renxt-review-group__label" id="renxt-review-variant-label">01 / Layout direction</span>
            <div className="renxt-review-options">
              {variants.map((item) => (
                <Link
                  href={makeReviewHref(value, { variant: item.id })}
                  key={item.id}
                  className="renxt-review-choice"
                  aria-current={value.variant === item.id ? "page" : undefined}
                >
                  <span>{item.title}</span>
                  <small>{item.description}</small>
                </Link>
              ))}
            </div>
          </div>

          <div className="renxt-review-group" role="group" aria-labelledby="renxt-review-state-label">
            <span className="renxt-review-group__label" id="renxt-review-state-label">02 / Interface state</span>
            <div className="renxt-review-segments">
              {states.map((item) => (
                <Link
                  href={makeReviewHref(value, { state: item.id })}
                  key={item.id}
                  className="renxt-review-segment"
                  aria-current={value.state === item.id ? "page" : undefined}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="renxt-review-group" role="group" aria-labelledby="renxt-review-theme-label">
            <span className="renxt-review-group__label" id="renxt-review-theme-label">03 / Theme</span>
            <div className="renxt-review-segments">
              <Link href={makeReviewHref(value, { theme: "light" })} className="renxt-review-segment" aria-current={value.theme === "light" ? "page" : undefined}>Light</Link>
              <Link href={makeReviewHref(value, { theme: "dark" })} className="renxt-review-segment" aria-current={value.theme === "dark" ? "page" : undefined}>Dark</Link>
            </div>
          </div>

          <div className="renxt-review-group" role="group" aria-labelledby="renxt-review-viewport-label">
            <span className="renxt-review-group__label" id="renxt-review-viewport-label">04 / Canvas</span>
            <div className="renxt-review-segments">
              <Link href={makeReviewHref(value, { viewport: "desktop" })} className="renxt-review-segment" aria-current={value.viewport === "desktop" ? "page" : undefined}>Desktop</Link>
              <Link href={makeReviewHref(value, { viewport: "mobile" })} className="renxt-review-segment" aria-current={value.viewport === "mobile" ? "page" : undefined}>Mobile 390</Link>
            </div>
          </div>
        </div>
      ) : null}
      <p className="renxt-review-chrome__foot">Use ← / → while a layout option is focused to compare directions. Press H to hide or show these controls.</p>
    </aside>
  );
}

function BuildingOutline({ category }: { category: (typeof categories)[number]["id"] }) {
  return (
    <svg className={"renxt-hero-building renxt-hero-building--" + category} viewBox="0 0 520 300" role="img" aria-labelledby="renxt-building-title renxt-building-desc">
      <title id="renxt-building-title">{category} property illustration</title>
      <desc id="renxt-building-desc">A simple architectural elevation used as a category illustration, not a real property photograph.</desc>
      <path className="renxt-hero-building__ground" d="M26 264H495" />
      {category === "residential" ? (
        <g>
          <path d="M105 114 260 39l155 75" />
          <path className="renxt-hero-building__surface" d="M126 110H394V263H126Z" />
          <path d="M126 164H394M126 213H394M215 110V263M305 110V263" />
          <g className="renxt-hero-building__windows">
            <rect x="145" y="126" width="48" height="26" /><rect x="235" y="126" width="48" height="26" /><rect x="325" y="126" width="48" height="26" />
            <rect x="145" y="176" width="48" height="26" /><rect x="235" y="176" width="48" height="26" /><rect x="325" y="176" width="48" height="26" />
          </g>
          <path className="renxt-hero-building__door" d="M235 263V219H285V263" />
        </g>
      ) : category === "hospitality" ? (
        <g>
          <path d="M144 78H376V263H144Z" />
          <path className="renxt-hero-building__surface" d="M162 97H358V263H162Z" />
          <path d="M162 151H358M162 205H358" />
          <g className="renxt-hero-building__windows">
            <rect x="181" y="113" width="37" height="25" /><rect x="242" y="113" width="37" height="25" /><rect x="303" y="113" width="37" height="25" />
            <rect x="181" y="167" width="37" height="25" /><rect x="242" y="167" width="37" height="25" /><rect x="303" y="167" width="37" height="25" />
          </g>
          <path className="renxt-hero-building__canopy" d="M196 222H324L307 204H213Z" />
          <path className="renxt-hero-building__door" d="M235 263V225H285V263" />
        </g>
      ) : (
        <g>
          <path className="renxt-hero-building__surface" d="M111 91 408 66V263H111Z" />
          <path d="M111 145 408 122M111 197 408 178M177 85V263M243 80V263M309 74V263M375 69V263" />
          <g className="renxt-hero-building__windows">
            <path d="M129 105 159 103V131L129 133ZM195 99 225 97V126L195 128ZM261 94 291 92V121L261 123ZM327 88 357 86V116L327 118Z" />
            <path d="M129 157 159 155V183L129 185ZM195 151 225 149V178L195 180ZM261 146 291 144V173L261 175ZM327 140 357 138V168L327 170Z" />
          </g>
          <path className="renxt-hero-building__door" d="M225 263V213H285V263" />
        </g>
      )}
      <path className="renxt-hero-building__dimension" d="M50 264V224H77M442 264V202H470" />
      <circle className="renxt-hero-building__point" cx="50" cy="224" r="3" />
      <circle className="renxt-hero-building__point" cx="470" cy="202" r="3" />
    </svg>
  );
}

function MarketplaceState({
  state,
  category,
  setCategory,
}: {
  state: HeroState;
  category: (typeof categories)[number]["id"];
  setCategory: (id: (typeof categories)[number]["id"]) => void;
}) {
  const selected = categories.find((item) => item.id === category) ?? categories[0];

  if (state === "loading") {
    return (
      <div className="renxt-market-card renxt-state-card" aria-busy="true" aria-live="polite">
        <div className="renxt-market-card__head">
          <div><span className="renxt-small-label">MARKETPLACE PREVIEW</span><h2>Finding property information</h2></div>
          <span className="renxt-state-pill">Loading</span>
        </div>
        <p className="renxt-state-intro">This held preview shows how the discovery area can behave while information is being prepared.</p>
        <div className="renxt-skeleton-block" aria-hidden="true"><span /><span /><span /></div>
        <div className="renxt-skeleton-lines" aria-hidden="true"><i /><i /><i /></div>
        <span className="renxt-state-status">Loading state · illustrative only</span>
      </div>
    );
  }

  if (state === "empty") {
    return (
      <div className="renxt-market-card renxt-state-card" aria-live="polite">
        <div className="renxt-market-card__head">
          <div><span className="renxt-small-label">MARKETPLACE PREVIEW</span><h2>No live listings in this preview</h2></div>
          <span className="renxt-state-pill">Empty</span>
        </div>
        <div className="renxt-empty-mark" aria-hidden="true"><span /><span /><span /></div>
        <p className="renxt-state-intro">Renxt property data is not connected here yet. When approved listings are connected, this space can show the property facts and documents available for review.</p>
        <Link className="renxt-text-link" href="/how-it-works">See how the listing process works <ArrowMark /></Link>
        <span className="renxt-state-status">Empty state · no inventory is being implied</span>
      </div>
    );
  }

  if (state === "error") {
    return (
      <div className="renxt-market-card renxt-state-card" role="alert">
        <div className="renxt-market-card__head">
          <div><span className="renxt-small-label">MARKETPLACE PREVIEW</span><h2>Property information is unavailable</h2></div>
          <span className="renxt-state-pill renxt-state-pill--error">Error</span>
        </div>
        <div className="renxt-error-mark" aria-hidden="true">!</div>
        <p className="renxt-state-intro">The property information could not be displayed. You can still review the process and the details a complete listing should explain.</p>
        <Link className="renxt-text-link" href="/how-it-works">Review the Renxt process <ArrowMark /></Link>
        <span className="renxt-state-status">Error state · recovery route remains available</span>
      </div>
    );
  }

  return (
    <div className="renxt-market-card">
      <div className="renxt-market-card__head">
        <div><span className="renxt-small-label">MARKETPLACE PREVIEW</span><h2>Explore by property type</h2></div>
        <span className="renxt-state-pill">Illustrative guide</span>
      </div>
      <div className="renxt-category-options" role="group" aria-label="Choose a property category">
        {categories.map((item) => (
          <button type="button" key={item.id} aria-pressed={category === item.id} onClick={() => setCategory(item.id)}>
            <span>{item.label}</span>
            <small>{item.summary}</small>
          </button>
        ))}
      </div>
      <div className="renxt-category-detail" key={category} data-category={category} aria-live="polite" aria-atomic="true">
        <div className="renxt-category-detail__visual"><BuildingOutline category={category} /><span>ILLUSTRATIVE ARCHITECTURE</span></div>
        <div className="renxt-category-detail__copy">
          <span className="renxt-small-label">{selected.label.toUpperCase()} / WHAT TO REVIEW</span>
          <h3>{selected.title}</h3>
          <p>{selected.detail}</p>
          <ul>{selected.checks.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
      <div className="renxt-market-card__foot">
        <span>Clarity before commitment.</span>
        <span>Live property inventory is not connected in this preview.</span>
      </div>
    </div>
  );
}

function EditorialState({ state, active, setActive }: {
  state: HeroState;
  active: (typeof reviewItems)[number]["id"];
  setActive: (id: (typeof reviewItems)[number]["id"]) => void;
}) {
  const selected = reviewItems.find((item) => item.id === active) ?? reviewItems[0];

  if (state !== "ideal") {
    const title = state === "loading" ? "Preparing the property brief" : state === "empty" ? "No property brief is attached" : "The property brief is unavailable";
    const copy = state === "loading"
      ? "This held preview shows the document and detail area while a property record is being prepared."
      : state === "empty"
        ? "A property-specific brief is not connected in this preview. A complete listing should make the asset, legal interest, figures and exit conditions easy to inspect."
        : "The property brief could not be displayed. Continue with the review checklist to understand which details should be available.";
    return (
      <div className={"renxt-editorial-sheet renxt-state-card renxt-state-card--" + state} aria-busy={state === "loading"} role={state === "error" ? "alert" : undefined}>
        <span className="renxt-small-label">PROPERTY BRIEF / PREVIEW</span>
        <span className={"renxt-editorial-sheet__index renxt-editorial-sheet__index--" + state}>{state === "loading" ? "···" : state === "empty" ? "—" : "!"}</span>
        <h2>{title}</h2><p>{copy}</p>
        {state === "loading" ? <div className="renxt-skeleton-lines" aria-hidden="true"><i /><i /><i /><i /></div> : null}
        {state === "empty" ? <Link className="renxt-text-link" href="/properties">View the property marketplace <ArrowMark /></Link> : null}
        {state === "error" ? <Link className="renxt-text-link" href="/how-it-works">Review the process instead <ArrowMark /></Link> : null}
        <span className="renxt-state-status">{state.charAt(0).toUpperCase() + state.slice(1)} state · preview only</span>
      </div>
    );
  }

  return (
    <div className="renxt-editorial-sheet">
      <div className="renxt-editorial-sheet__top"><span className="renxt-small-label">THE PROPERTY REVIEW</span><span>01 — 04</span></div>
      <div className="renxt-editorial-sheet__body">
        <nav className="renxt-editorial-index" aria-label="Property review topics">
          {reviewItems.map((item) => (
            <button type="button" key={item.id} aria-pressed={active === item.id} onClick={() => setActive(item.id)}>
              <span>{item.number}</span>{item.label}<ArrowMark />
            </button>
          ))}
        </nav>
        <div className="renxt-editorial-detail" aria-live="polite" aria-atomic="true">
          <span className="renxt-small-label">{selected.number} / {selected.label.toUpperCase()}</span>
          <h2>{selected.title}</h2>
          <p>{selected.copy}</p>
          <ul>{selected.questions.map((question) => <li key={question}>{question}</li>)}</ul>
        </div>
      </div>
      <div className="renxt-editorial-sheet__foot"><span>Information checklist</span><span>Specific documents vary by property</span></div>
    </div>
  );
}

function GuidedState({ state, active, setActive }: {
  state: HeroState;
  active: (typeof journeySteps)[number]["id"];
  setActive: (id: (typeof journeySteps)[number]["id"]) => void;
}) {
  const selected = journeySteps.find((item) => item.id === active) ?? journeySteps[0];

  if (state !== "ideal") {
    const copy = state === "loading"
      ? "The review stages are being prepared in this held loading example."
      : state === "empty"
        ? "There is no live property journey connected to this preview. Explore the process to understand the stages a listing should make clear."
        : "The journey details could not be displayed. The process overview remains available.";
    return (
      <div className={"renxt-guided-panel renxt-state-card renxt-state-card--" + state} aria-busy={state === "loading"} role={state === "error" ? "alert" : undefined}>
        <span className="renxt-small-label">YOUR PROPERTY JOURNEY</span>
        <h2>{state === "loading" ? "Preparing the next step" : state === "empty" ? "No live journey to show" : "Journey information unavailable"}</h2>
        <p>{copy}</p>
        {state === "loading" ? <div className="renxt-guided-skeleton" aria-hidden="true"><i /><i /><i /></div> : null}
        {state !== "loading" ? <Link className="renxt-text-link" href="/how-it-works">See how Renxt works <ArrowMark /></Link> : null}
        <span className="renxt-state-status">{state.charAt(0).toUpperCase() + state.slice(1)} state · illustrative only</span>
      </div>
    );
  }

  return (
    <div className="renxt-guided-panel">
      <div className="renxt-guided-panel__head"><span className="renxt-small-label">A CLEARER WAY TO REVIEW</span><span>01 / 03</span></div>
      <div className="renxt-guided-track" role="group" aria-label="Property review stages">
        {journeySteps.map((item) => (
          <button type="button" key={item.id} aria-pressed={active === item.id} onClick={() => setActive(item.id)}>
            <span>{item.number}</span><strong>{item.label}</strong>
          </button>
        ))}
      </div>
      <div className="renxt-guided-detail" aria-live="polite" aria-atomic="true">
        <span className="renxt-small-label">STEP {selected.number}</span>
        <h2>{selected.title}</h2>
        <p>{selected.copy}</p>
        <div className="renxt-guided-note"><span aria-hidden="true">i</span>{selected.note}</div>
      </div>
      <div className="renxt-guided-panel__foot"><span>Explore → Review → Understand</span><span>No outcome is implied.</span></div>
    </div>
  );
}

function DiscoveryHero({ state }: { state: HeroState }) {
  const [category, setCategory] = useState<(typeof categories)[number]["id"]>("residential");
  return (
    <section className="renxt-hero renxt-hero--discovery">
      <Container>
        <div className="renxt-discovery-layout">
          <div className="renxt-hero-copy">
            <Eyebrow>PROPERTY, WITH THE DETAILS IN VIEW</Eyebrow>
            <h1>Explore property.<em>Understand what sits behind it.</em></h1>
            <p className="renxt-hero-lead">A considered way to explore property-linked opportunities. Start with the asset, then review the information and terms behind it.</p>
            <div className="renxt-hero-actions">
              <ButtonLink href="/properties">Explore properties</ButtonLink>
              <Link className="renxt-secondary-action" href="/how-it-works">See how Renxt works <ArrowMark /></Link>
            </div>
            <div className="renxt-hero-proofline">
              <span><b>01</b> The property</span>
              <span><b>02</b> The information</span>
              <span><b>03</b> The terms</span>
            </div>
          </div>
          <div className="renxt-hero-product">
            <MarketplaceState state={state} category={category} setCategory={setCategory} />
          </div>
        </div>
      </Container>
    </section>
  );
}

function EditorialHero({ state }: { state: HeroState }) {
  const [active, setActive] = useState<(typeof reviewItems)[number]["id"]>("property");
  return (
    <section className="renxt-hero renxt-hero--editorial">
      <Container>
        <div className="renxt-editorial-layout">
          <div className="renxt-editorial-intro">
            <Eyebrow>CLARITY BEFORE COMMITMENT</Eyebrow>
            <h1>Start with the property.<em>Stay with the facts.</em></h1>
            <p className="renxt-hero-lead">A property opportunity deserves more than a headline and a photograph. Know what to review before you decide what comes next.</p>
            <div className="renxt-hero-actions">
              <ButtonLink href="/properties">View properties</ButtonLink>
              <Link className="renxt-secondary-action" href="/trust">Understand listing review <ArrowMark /></Link>
            </div>
            <p className="renxt-editorial-aside">Property approval for publication is not investment approval or a guarantee of performance.</p>
          </div>
          <EditorialState state={state} active={active} setActive={setActive} />
        </div>
      </Container>
    </section>
  );
}

function GuidedHero({ state }: { state: HeroState }) {
  const [active, setActive] = useState<(typeof journeySteps)[number]["id"]>("explore");
  return (
    <section className="renxt-hero renxt-hero--guided">
      <Container>
        <div className="renxt-guided-intro">
          <Eyebrow>THE RENXT PROPERTY JOURNEY</Eyebrow>
          <h1>Move from interest to understanding.</h1>
          <p className="renxt-hero-lead">Explore the asset, review the information and understand the terms. Each step should help you ask a better question.</p>
          <div className="renxt-hero-actions">
            <ButtonLink href="/how-it-works">Explore how it works</ButtonLink>
            <Link className="renxt-secondary-action" href="/properties">Browse properties <ArrowMark /></Link>
          </div>
        </div>
        <GuidedState state={state} active={active} setActive={setActive} />
      </Container>
    </section>
  );
}

export function HomeHero({ variant, state, theme, viewport, reviewMode }: HeroProps) {
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    if (!reviewMode) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (target instanceof HTMLElement) {
        if (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      }
      if (event.key.toLowerCase() === "h") {
        event.preventDefault();
        setShowControls((visible) => !visible);
        return;
      }
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
      if (!(target instanceof HTMLElement) || !target.closest(".renxt-review-options")) return;
      event.preventDefault();
      const index = variants.findIndex((item) => item.id === variant);
      const delta = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
      const next = variants[(index + delta + variants.length) % variants.length];
      window.location.assign(makeReviewHref({ variant, state, theme, viewport }, { variant: next.id }));
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [reviewMode, variant, state, theme, viewport]);

  const reviewValue = { variant, state, theme, viewport };

  return (
    <>
      {reviewMode ? (
        <ReviewControls value={reviewValue} show={showControls} onToggle={() => setShowControls((visible) => !visible)} />
      ) : null}
      <div className="renxt-hero-theme" data-theme={theme} data-hero-variant={variant} data-hero-state={state}>
        <div className="renxt-hero-canvas" data-viewport={reviewMode ? viewport : "responsive"}>
          {variant === "editorial"
            ? <EditorialHero state={state} />
            : variant === "guided"
              ? <GuidedHero state={state} />
              : <DiscoveryHero state={state} />}
        </div>
      </div>
    </>
  );
}
