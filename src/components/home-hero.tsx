"use client";

import Link from "next/link";
import { useState } from "react";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

export type HeroState = "ideal" | "loading" | "empty" | "error";
export type HeroTheme = "light" | "dark";
export type HeroViewport = "desktop" | "mobile";

type HeroProps = {
  state: HeroState;
  theme: HeroTheme;
  viewport: HeroViewport;
  reviewMode: boolean;
};

type LayerId = "property" | "interest" | "documents";

const layers: {
  id: LayerId;
  number: string;
  title: string;
  subtitle: string;
  description: string;
}[] = [
  {
    id: "property",
    number: "01",
    title: "The property",
    subtitle: "Asset and location",
    description: "Start with the asset itself: its location, use, condition and the information supplied for review.",
  },
  {
    id: "interest",
    number: "02",
    title: "Your interest",
    subtitle: "Investment structure",
    description: "Understand the legal and commercial interest being offered, including the responsible entity and the terms that apply.",
  },
  {
    id: "documents",
    number: "03",
    title: "The documents",
    subtitle: "Terms, approvals and more",
    description: "Read the supporting documents, approvals, costs and restrictions made available for the property.",
  },
];

function makeReviewHref(
  current: { state: HeroState; theme: HeroTheme; viewport: HeroViewport },
  changes: Partial<{ state: HeroState; theme: HeroTheme; viewport: HeroViewport }>,
) {
  const next = { ...current, ...changes };
  return "/?__review=1&__variant=editorial-marketplace&__state=" + next.state + "&__theme=" + next.theme + "&__viewport=" + next.viewport;
}

function ReviewControls({ value }: { value: { state: HeroState; theme: HeroTheme; viewport: HeroViewport } }) {
  const [showControls, setShowControls] = useState(true);
  const stateOptions: { value: HeroState; label: string }[] = [
    { value: "ideal", label: "Ideal" },
    { value: "loading", label: "Loading" },
    { value: "empty", label: "Empty" },
    { value: "error", label: "Error" },
  ];

  return (
    <aside className="renxt-review-chrome" aria-label="Homepage hero review controls">
      <div className="renxt-review-chrome__top">
        <div className="renxt-review-chrome__identity">
          <span className="renxt-review-chrome__kicker">RENXT / DESIGN REVIEW</span>
          <strong>Editorial Asset Canvas</strong>
        </div>
        <button
          type="button"
          className="renxt-review-chrome__hide"
          aria-expanded={showControls}
          aria-controls="renxt-review-controls"
          onClick={() => setShowControls((visible) => !visible)}
        >
          {showControls ? "Hide controls" : "Show controls"}
        </button>
      </div>

      <div className="renxt-review-chrome__body" id="renxt-review-controls" hidden={!showControls}>
        <div className="renxt-review-group" role="group" aria-label="Preview state">
          <span className="renxt-review-group__label">01 / Interface state</span>
          <div className="renxt-review-segments">
            {stateOptions.map((item) => (
              <Link
                href={makeReviewHref(value, { state: item.value })}
                key={item.value}
                className="renxt-review-segment"
                aria-current={value.state === item.value ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="renxt-review-group" role="group" aria-label="Preview theme">
          <span className="renxt-review-group__label">02 / Theme</span>
          <div className="renxt-review-segments">
            <Link href={makeReviewHref(value, { theme: "light" })} className="renxt-review-segment" aria-current={value.theme === "light" ? "page" : undefined}>Light</Link>
            <Link href={makeReviewHref(value, { theme: "dark" })} className="renxt-review-segment" aria-current={value.theme === "dark" ? "page" : undefined}>Dark</Link>
          </div>
        </div>

        <div className="renxt-review-group" role="group" aria-label="Preview canvas">
          <span className="renxt-review-group__label">03 / Canvas</span>
          <div className="renxt-review-segments">
            <Link href={makeReviewHref(value, { viewport: "desktop" })} className="renxt-review-segment" aria-current={value.viewport === "desktop" ? "page" : undefined}>Desktop</Link>
            <Link href={makeReviewHref(value, { viewport: "mobile" })} className="renxt-review-segment" aria-current={value.viewport === "mobile" ? "page" : undefined}>Mobile 390</Link>
          </div>
        </div>
      </div>
      <p className="renxt-review-chrome__foot">Review controls are visible only in this preview. Property data and platform services are not connected.</p>
    </aside>
  );
}

function LayerIcon({ id }: { id: LayerId }) {
  if (id === "property") {
    return (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <path d="M4 12.1 14 4l10 8.1v11H4z" />
        <path d="M10 23V14h8v9M3 12l11-9 11 9" />
      </svg>
    );
  }
  if (id === "interest") {
    return (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <path d="m14 3 10 5-10 5L4 8zM4 13l10 5 10-5M4 18l10 5 10-5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 28" aria-hidden="true">
      <path d="M7 3h10l5 5v17H7z" />
      <path d="M17 3v6h5M11 14h7M11 18h7" />
    </svg>
  );
}

function LayerSelector({
  activeLayer,
  onSelect,
}: {
  activeLayer: LayerId;
  onSelect: (layer: LayerId) => void;
}) {
  return (
    <div className="renxt-anatomy-layers" role="group" aria-label="Explore the property information">
      {layers.map((layer) => (
        <button
          type="button"
          key={layer.id}
          className={"renxt-anatomy-layer" + (activeLayer === layer.id ? " is-active" : "")}
          aria-pressed={activeLayer === layer.id}
          aria-controls="renxt-anatomy-art"
          onClick={() => onSelect(layer.id)}
        >
          <span className="renxt-anatomy-layer__icon"><LayerIcon id={layer.id} /></span>
          <span className="renxt-anatomy-layer__copy">
            <strong>{layer.title}</strong>
            <small>{layer.subtitle}</small>
          </span>
          <span className="renxt-anatomy-layer__arrow" aria-hidden="true">→</span>
        </button>
      ))}
    </div>
  );
}

function PreviewState({ state }: { state: HeroState }) {
  if (state === "ideal") return null;

  if (state === "loading") {
    return (
      <div className="renxt-asset-state renxt-asset-state--loading" aria-busy="true" aria-live="polite">
        <span className="renxt-asset-state__mark" aria-hidden="true" />
        <strong>Loading the property preview</strong>
        <span>Illustrative content only. Live property data is not connected.</span>
      </div>
    );
  }

  if (state === "empty") {
    return (
      <div className="renxt-asset-state renxt-asset-state--empty" role="status">
        <strong>No live property information yet</strong>
        <span>The marketplace preview has no connected property records.</span>
        <Link href="/properties">Open the marketplace <span aria-hidden="true">↗</span></Link>
      </div>
    );
  }

  return (
    <div className="renxt-asset-state renxt-asset-state--error" role="alert">
      <strong>Property information is unavailable</strong>
      <span>The live property service is not connected in this preview.</span>
      <Link href="/how-it-works">See how Renxt works <span aria-hidden="true">↗</span></Link>
    </div>
  );
}

function PropertyCanvas({ state }: { state: HeroState }) {
  const [activeLayer, setActiveLayer] = useState<LayerId>("property");
  const selected = layers.find((layer) => layer.id === activeLayer) ?? layers[0];

  return (
    <div className="renxt-anatomy-visual">
      <div className="renxt-asset-canvas" id="renxt-anatomy-art" data-active-layer={activeLayer}>
        <div
          className="renxt-asset-canvas__photo"
          role="img"
          aria-label="Illustrative modern concrete residence framed by mature trees. This is not a Renxt property listing."
        />
        <div className="renxt-asset-canvas__backplate renxt-asset-canvas__backplate--one" aria-hidden="true" />
        <div className="renxt-asset-canvas__backplate renxt-asset-canvas__backplate--two" aria-hidden="true" />
        <LayerSelector activeLayer={activeLayer} onSelect={setActiveLayer} />
        <div className="renxt-asset-canvas__caption">
          <span className="renxt-asset-canvas__caption-mark" aria-hidden="true">↗</span>
          <span>Illustrative property visual</span>
          <span className="renxt-asset-canvas__caption-divider" aria-hidden="true">/</span>
          <span>Not a live Renxt listing</span>
        </div>
        <PreviewState state={state} />
      </div>
      <p className="renxt-anatomy-layer-detail" id="renxt-layer-detail" role="status" aria-live="polite">
        <strong>{selected.title}.</strong> {selected.description}
      </p>
    </div>
  );
}

const propertyTypes = [
  { label: "Residential", value: "Residential" },
  { label: "Hospitality", value: "Hospitality" },
  { label: "Commercial", value: "Commercial" },
];

export function HomeHero({ state, theme, viewport, reviewMode }: HeroProps) {
  const reviewValue = { state, theme, viewport };

  return (
    <>
      {reviewMode ? <ReviewControls value={reviewValue} /> : null}
      <div className="renxt-hero-theme" data-theme={theme} data-hero-variant="editorial-marketplace" data-hero-state={state}>
        <div className="renxt-hero-canvas" data-viewport={reviewMode ? viewport : "responsive"}>
          <section className="renxt-hero renxt-hero--anatomy">
            <Container>
              <div className="renxt-anatomy-layout">
                <div className="renxt-anatomy-copy">
                  <Eyebrow>Go beyond the listing</Eyebrow>
                  <h1><span>See the property.</span><span>Understand the investment.</span></h1>
                  <p className="renxt-anatomy-lead">
                    A real-estate investment marketplace where you can explore properties, understand the investment structure and review the documents that matter.
                  </p>
                  <div className="renxt-anatomy-actions">
                    <ButtonLink href="/properties">Explore properties</ButtonLink>
                    <Link className="renxt-anatomy-secondary" href="/how-it-works">
                      How it works <span aria-hidden="true">↗</span>
                    </Link>
                  </div>

                  <div className="renxt-hero-proof" aria-label="What to review">
                    <div className="renxt-hero-proof__item">
                      <span className="renxt-hero-proof__symbol" aria-hidden="true"><LayerIcon id="property" /></span>
                      <span><strong>Property information</strong><small>Asset and location</small></span>
                    </div>
                    <div className="renxt-hero-proof__item">
                      <span className="renxt-hero-proof__symbol" aria-hidden="true"><LayerIcon id="interest" /></span>
                      <span><strong>Publication review</strong><small>Before a listing goes public</small></span>
                    </div>
                    <div className="renxt-hero-proof__item">
                      <span className="renxt-hero-proof__symbol" aria-hidden="true"><LayerIcon id="documents" /></span>
                      <span><strong>Key documents</strong><small>Terms and supporting records</small></span>
                    </div>
                  </div>
                </div>

                <div className="renxt-anatomy-visual-wrap">
                  <PropertyCanvas state={state} />
                </div>
              </div>

              <div className="renxt-discovery-row">
                <form className="renxt-discovery-search" action="/properties" method="get" role="search">
                  <label className="renxt-visually-hidden" htmlFor="renxt-property-search">Search the property marketplace</label>
                  <span className="renxt-discovery-search__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.6" /><path d="m16 16 4.8 4.8" /></svg>
                  </span>
                  <input id="renxt-property-search" name="q" type="search" placeholder="Search the property marketplace" maxLength={120} />
                  <button type="submit">Search <span aria-hidden="true">→</span></button>
                </form>

                <nav className="renxt-category-nav" aria-label="Explore by property type">
                  <span className="renxt-category-nav__label">Explore by type</span>
                  <div className="renxt-category-nav__links">
                    {propertyTypes.map((type) => (
                      <Link key={type.value} href={"/properties?type=" + encodeURIComponent(type.value)} className="renxt-category-link">
                        {type.label}<span aria-hidden="true">↗</span>
                      </Link>
                    ))}
                  </div>
                </nav>
              </div>

              <div className="renxt-journey" aria-label="How to approach a property">
                <div className="renxt-journey__intro">From property to participation, in a clear flow.</div>
                <div className="renxt-journey__step">
                  <span className="renxt-journey__number">01</span>
                  <strong>Discover</strong>
                  <small>Explore properties approved for publication.</small>
                </div>
                <div className="renxt-journey__step">
                  <span className="renxt-journey__number">02</span>
                  <strong>Understand</strong>
                  <small>Review the investment structure and key details.</small>
                </div>
                <div className="renxt-journey__step">
                  <span className="renxt-journey__number">03</span>
                  <strong>Review</strong>
                  <small>Read the terms and supporting documents.</small>
                </div>
              </div>
            </Container>
          </section>
        </div>
      </div>
    </>
  );
}
