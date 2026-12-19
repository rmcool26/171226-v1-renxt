"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Container, Eyebrow } from "@/components/ui";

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
  image: string;
  imageAlt: string;
}[] = [
  {
    id: "property",
    number: "01",
    title: "The property",
    subtitle: "Asset and location",
    image: "https://images.unsplash.com/photo-1756706718604-ef4af3970e33?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Illustrative contemporary concrete and timber residence framed by trees. Not a Renxt property listing.",
  },
  {
    id: "interest",
    number: "02",
    title: "Your interest",
    subtitle: "Investment structure",
    image: "https://images.unsplash.com/photo-1759886417241-721e04c6b5c8?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Illustrative light-filled concrete and timber atrium. Not a Renxt property listing.",
  },
  {
    id: "documents",
    number: "03",
    title: "The documents",
    subtitle: "Terms, approvals and more",
    image: "https://images.unsplash.com/photo-1781888688940-5730c3fd5baf?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "Illustrative architectural plans and project documents on a desk. Not Renxt transaction documents.",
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
        <button type="button" className="renxt-review-chrome__hide" aria-expanded={showControls}
          aria-controls="renxt-review-controls" onClick={() => setShowControls((visible) => !visible)}>
          {showControls ? "Hide controls" : "Show controls"}
        </button>
      </div>
      <div className="renxt-review-chrome__body" id="renxt-review-controls" hidden={!showControls}>
        <div className="renxt-review-group" role="group" aria-label="Preview state">
          <span className="renxt-review-group__label">01 / Interface state</span>
          <div className="renxt-review-segments">
            {stateOptions.map((item) => (
              <Link href={makeReviewHref(value, { state: item.value })} key={item.value}
                className="renxt-review-segment" aria-current={value.state === item.value ? "page" : undefined}>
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

function PropertyTypeIcon({ type }: { type: "Residential" | "Hospitality" | "Commercial" }) {
  if (type === "Residential") {
    return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m2.5 8.4 7.5-6 7.5 6v9.1h-15zM7.2 17.5v-6h5.6v6" /></svg>;
  }
  if (type === "Hospitality") {
    return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 17.5V4h14v13.5M1.5 17.5h17M6 7h2M12 7h2M6 10.5h2M12 10.5h2M8.5 17.5v-3.2h3v3.2" /></svg>;
  }
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 17.5V8l5-3.5 5 3.5v9.5M12 17.5V3h6v14.5M.8 17.5h18.4M5 10.5h.1M9 10.5h.1M5 13.5h.1M9 13.5h.1M14.5 6h1M14.5 9h1M14.5 12h1" /></svg>;
}

function LayerSelector({ activeLayer, onSelect }: { activeLayer: LayerId; onSelect: (layer: LayerId) => void }) {
  return (
    <div className="renxt-anatomy-layers" role="group" aria-label="Choose the property information slide">
      {layers.map((layer) => (
        <button type="button" key={layer.id}
          className={"renxt-anatomy-layer" + (activeLayer === layer.id ? " is-active" : "")}
          aria-pressed={activeLayer === layer.id} aria-controls="renxt-anatomy-art"
          onClick={() => onSelect(layer.id)}>
          <span className="renxt-anatomy-layer__icon"><LayerIcon id={layer.id} /></span>
          <span className="renxt-anatomy-layer__copy"><strong>{layer.title}</strong><small>{layer.subtitle}</small></span>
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
        <strong>Preparing the property preview</strong>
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

function PropertyCanvas({ state, reviewMode }: { state: HeroState; reviewMode: boolean }) {
  const [activeLayer, setActiveLayer] = useState<LayerId>("property");
  const [autoPlay, setAutoPlay] = useState(!reviewMode);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(media.matches);
    updatePreference();
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  const isAutoPlaying = autoPlay && !prefersReducedMotion;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = window.setInterval(() => {
      setActiveLayer((current) => {
        const index = layers.findIndex((layer) => layer.id === current);
        return layers[(index + 1) % layers.length].id;
      });
    }, 6800);
    return () => window.clearInterval(interval);
  }, [isAutoPlaying]);

  const selectLayer = (layer: LayerId) => {
    setActiveLayer(layer);
    setAutoPlay(false);
  };

  return (
    <div className="renxt-anatomy-visual">
      <div className="renxt-asset-canvas" id="renxt-anatomy-art"
        data-active-layer={activeLayer} data-autoplay={isAutoPlaying ? "true" : "false"}
        role="region" aria-roledescription="carousel" aria-label="Property, investment interest and document imagery"
        onFocusCapture={() => setAutoPlay(false)}>
        <svg className="renxt-asset-orbit" viewBox="0 0 640 640" aria-hidden="true" focusable="false">
          <circle cx="320" cy="320" r="298" />
          <circle className="renxt-asset-orbit__marker" cx="320" cy="22" r="4.5" />
        </svg>
        <div className="renxt-asset-canvas__backplate renxt-asset-canvas__backplate--one" aria-hidden="true" />
        <div className="renxt-asset-canvas__backplate renxt-asset-canvas__backplate--two" aria-hidden="true" />
        <div className="renxt-asset-canvas__slides" aria-label="Illustrative property imagery">
          {layers.map((layer) => (
            <div className={"renxt-asset-canvas__photo" + (activeLayer === layer.id ? " is-active" : "")}
              key={layer.id} data-slide={layer.id} role="img"
              aria-label={activeLayer === layer.id ? layer.imageAlt : undefined}
              aria-hidden={activeLayer !== layer.id}
              style={{ backgroundImage: "url(" + JSON.stringify(layer.image) + ")" }} />
          ))}
        </div>
        <div className="renxt-asset-canvas__frame-mark renxt-asset-canvas__frame-mark--top" aria-hidden="true" />
        <div className="renxt-asset-canvas__frame-mark renxt-asset-canvas__frame-mark--bottom" aria-hidden="true" />
        <LayerSelector activeLayer={activeLayer} onSelect={selectLayer} />
        <ol className="renxt-slider-index" aria-hidden="true">
          {layers.map((layer) => (
            <li key={layer.id} className={activeLayer === layer.id ? "is-active" : ""}>
              <span className="renxt-slider-index__dot" /><span>{layer.number}</span>
            </li>
          ))}
        </ol>
        <button type="button" className="renxt-slider-toggle"
          onClick={() => setAutoPlay((playing) => !playing)}
          aria-label={prefersReducedMotion ? "Automatic slide rotation is disabled by reduced motion preference" : isAutoPlaying ? "Pause automatic slide rotation" : "Play automatic slide rotation"}
          aria-pressed={isAutoPlaying} disabled={prefersReducedMotion}>
          {isAutoPlaying ? <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4.5v11M14 4.5v11" /></svg>
            : <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4.5 8 5.5-8 5.5z" /></svg>}
          <span>{prefersReducedMotion ? "Motion off" : isAutoPlaying ? "Pause" : "Play"}</span>
        </button>
        <div className="renxt-asset-canvas__caption">
          <span className="renxt-asset-canvas__caption-mark" aria-hidden="true"><LayerIcon id={activeLayer} /></span>
          <span>Illustrative visual</span><span className="renxt-asset-canvas__caption-divider" aria-hidden="true">/</span>
          <span>Not a live Renxt listing</span>
        </div>
        <PreviewState state={state} />
      </div>
    </div>
  );
}

const propertyTypes: ("Residential" | "Hospitality" | "Commercial")[] = ["Residential", "Commercial", "Hospitality"];

function JourneyIcon({ kind }: { kind: "discover" | "understand" | "review" }) {
  if (kind === "discover") {
    return <svg viewBox="0 0 46 46" aria-hidden="true"><path d="M3.5 23s7.1-12.5 19.5-12.5S42.5 23 42.5 23 35.4 35.5 23 35.5 3.5 23 3.5 23Z" /><circle cx="23" cy="23" r="7" /></svg>;
  }
  if (kind === "understand") {
    return <svg viewBox="0 0 46 46" aria-hidden="true"><path d="m23 5 19 9.5-19 9.5-19-9.5zM4 23l19 9.5L42 23M4 32l19 9.5L42 32" /></svg>;
  }
  return <svg viewBox="0 0 46 46" aria-hidden="true"><path d="M10 4h17l10 10v28H10z" /><path d="M27 4v11h10M17 23h14M17 29h14" /></svg>;
}

export function HomeHero({ state, theme, viewport, reviewMode }: HeroProps) {
  const reviewValue = { state, theme, viewport };
  return (
    <>
      {reviewMode ? <ReviewControls value={reviewValue} /> : null}
      <div className="renxt-hero-theme" data-theme={theme} data-hero-variant="editorial-marketplace" data-hero-state={state}>
        <div className="renxt-hero-canvas" data-viewport={reviewMode ? viewport : "responsive"}>
          <section className="renxt-hero renxt-hero--anatomy" aria-labelledby="renxt-home-heading">
            <Container>
              <div className="renxt-anatomy-layout">
                <div className="renxt-anatomy-copy">
                  <Eyebrow>Go beyond the listing</Eyebrow>
                  <h1 id="renxt-home-heading"><span>See the property.</span>{" "}<span>Understand the</span>{" "}<span>investment.</span></h1>
                  <p className="renxt-anatomy-lead">
                    A real-estate investment marketplace that gives you a clearer view of the asset, your interest and the documents that matter.
                  </p>
                  <div className="renxt-anatomy-actions">
                    <Link href="/properties" className="button button--primary renxt-home-primary">
                      Explore properties <span aria-hidden="true">→</span>
                    </Link>
                    <Link className="renxt-anatomy-secondary" href="/how-it-works">How it works</Link>
                  </div>
                  <div className="renxt-hero-proof" aria-label="What to review">
                    <div className="renxt-hero-proof__item">
                      <span className="renxt-hero-proof__symbol" aria-hidden="true"><LayerIcon id="property" /></span>
                      <span><strong>Publication review</strong><small>Before a listing goes public</small></span>
                    </div>
                    <div className="renxt-hero-proof__item">
                      <span className="renxt-hero-proof__symbol" aria-hidden="true"><LayerIcon id="interest" /></span>
                      <span><strong>Investment structure</strong><small>Terms depend on each opportunity</small></span>
                    </div>
                    <div className="renxt-hero-proof__item">
                      <span className="renxt-hero-proof__symbol" aria-hidden="true"><LayerIcon id="documents" /></span>
                      <span><strong>Supporting documents</strong><small>Read what the listing provides</small></span>
                    </div>
                  </div>
                </div>
                <div className="renxt-anatomy-visual-wrap"><PropertyCanvas state={state} reviewMode={reviewMode} /></div>
              </div>

              <div className="renxt-discovery-row">
                <form className="renxt-discovery-search" action="/properties" method="get" role="search">
                  <label className="renxt-visually-hidden" htmlFor="renxt-property-search">Search properties by location, type or interest</label>
                  <span className="renxt-discovery-search__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.6" /><path d="m16 16 4.8 4.8" /></svg>
                  </span>
                  <input id="renxt-property-search" name="q" type="search" placeholder="Search properties by location, type or interest" maxLength={120} />
                  <button type="submit">Search <span aria-hidden="true">→</span></button>
                </form>
                <nav className="renxt-category-nav" aria-label="Explore by property type">
                  <span className="renxt-category-nav__label">Explore by type</span>
                  <div className="renxt-category-nav__links">
                    {propertyTypes.map((type) => (
                      <Link key={type} href={"/properties?type=" + encodeURIComponent(type)} className="renxt-category-link">
                        <span className="renxt-category-link__icon"><PropertyTypeIcon type={type} /></span><span>{type}</span>
                      </Link>
                    ))}
                  </div>
                </nav>
              </div>

              <div className="renxt-journey" aria-label="How to approach a property">
                <article className="renxt-journey__step">
                  <span className="renxt-journey__icon"><JourneyIcon kind="discover" /></span>
                  <span className="renxt-journey__number">01</span><strong>Discover</strong>
                  <small>Explore properties reviewed for publication.</small>
                </article>
                <article className="renxt-journey__step">
                  <span className="renxt-journey__icon"><JourneyIcon kind="understand" /></span>
                  <span className="renxt-journey__number">02</span><strong>Understand</strong>
                  <small>See the investment structure clearly.</small>
                </article>
                <article className="renxt-journey__step">
                  <span className="renxt-journey__icon"><JourneyIcon kind="review" /></span>
                  <span className="renxt-journey__number">03</span><strong>Review</strong>
                  <small>Access key documents and information.</small>
                </article>
              </div>
            </Container>
          </section>
        </div>
      </div>
    </>
  );
}
