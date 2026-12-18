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
  detail: string;
}[] = [
  { id: "property", number: "01", title: "The property", detail: "Asset & location" },
  { id: "interest", number: "02", title: "Your interest", detail: "Investment structure" },
  { id: "documents", number: "03", title: "The documents", detail: "Terms, approvals & more" },
];

function makeReviewHref(
  current: { state: HeroState; theme: HeroTheme; viewport: HeroViewport },
  changes: Partial<{ state: HeroState; theme: HeroTheme; viewport: HeroViewport }>,
) {
  const next = { ...current, ...changes };
  return "/?__review=1&__variant=anatomy&__state=" + next.state + "&__theme=" + next.theme + "&__viewport=" + next.viewport;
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
          <strong>Property Anatomy</strong>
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

function PropertyAnatomyArtwork({ activeLayer }: { activeLayer: LayerId }) {
  return (
    <svg
      className="renxt-anatomy-artwork"
      viewBox="0 0 700 560"
      role="img"
      aria-labelledby="renxt-anatomy-title renxt-anatomy-description"
      focusable="false"
    >
      <title id="renxt-anatomy-title">Exploded architectural view of a property</title>
      <desc id="renxt-anatomy-description">
        An illustrative isometric property model with a landscaped rooftop, a multi-level building, a translucent investment layer and an architectural plan sheet. It is not a live Renxt listing.
      </desc>
      <defs>
        <linearGradient id="anatomy-roof" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fdfcf7" />
          <stop offset=".58" stopColor="#e5ebe3" />
          <stop offset="1" stopColor="#cbd8ce" />
        </linearGradient>
        <linearGradient id="anatomy-front" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6f4ed" />
          <stop offset="1" stopColor="#dce3da" />
        </linearGradient>
        <linearGradient id="anatomy-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b9c9be" />
          <stop offset="1" stopColor="#829b8c" />
        </linearGradient>
        <linearGradient id="anatomy-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dce9df" stopOpacity=".74" />
          <stop offset=".52" stopColor="#a9c2b1" stopOpacity=".55" />
          <stop offset="1" stopColor="#72917e" stopOpacity=".36" />
        </linearGradient>
        <linearGradient id="anatomy-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#617d6d" />
          <stop offset="1" stopColor="#253e33" />
        </linearGradient>
        <pattern id="anatomy-plan-grid" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M18 0H0V18" fill="none" stroke="#9cae9f" strokeOpacity=".28" strokeWidth=".8" />
        </pattern>
        <filter id="anatomy-shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="10" />
          <feOffset dy="11" />
          <feComponentTransfer><feFuncA type="linear" slope=".17" /></feComponentTransfer>
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="anatomy-soft-shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="5" />
          <feOffset dy="5" />
          <feComponentTransfer><feFuncA type="linear" slope=".14" /></feComponentTransfer>
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <ellipse cx="360" cy="494" rx="262" ry="34" fill="#6e8877" opacity=".11" />

      <g className={"renxt-anatomy-layer-art renxt-anatomy-layer-art--documents" + (activeLayer === "documents" ? " is-active" : "")}>
        <path d="M62 405 346 272 646 410 357 548Z" fill="#9baf9e" opacity=".24" filter="url(#anatomy-soft-shadow)" />
        <path d="M75 390 347 263 630 392 356 522Z" fill="#fcfbf7" stroke="#a9b9aa" strokeWidth="1.6" />
        <path d="M75 390 356 522V536L75 404Z" fill="#dce4db" stroke="#adbbaf" strokeWidth="1.2" />
        <path d="M356 522 630 392V406L356 536Z" fill="#cad8cd" stroke="#a2b2a5" strokeWidth="1.2" />
        <path d="M75 390 347 263 630 392 356 522Z" fill="url(#anatomy-plan-grid)" opacity=".9" />
        <g fill="none" stroke="#6d8a78" strokeWidth="1.5" opacity=".78">
          <path d="M128 387 348 284 577 388 357 491Z" />
          <path d="M159 388 348 300 547 390 357 480Z" />
          <path d="M188 389 348 315 518 391 357 467Z" />
          <path d="M218 391 348 331 488 393 357 458Z" />
          <path d="M256 391 348 349 453 394 357 440Z" />
          <path d="M128 387 128 413 357 518M577 388 577 417 357 518M188 389 188 421 357 518" />
        </g>
        <g fill="none" stroke="#82442f" strokeWidth="1.5" opacity=".72">
          <path d="M267 367 347 329 423 364 344 402Z" />
          <path d="M267 367V393L344 429V402" />
          <path d="M423 364V389L344 429" />
        </g>
        <g fill="none" stroke="#91a596" strokeWidth="1.2">
          <path d="M289 422 345 448 402 421" />
          <path d="M315 434 345 448 375 434" />
        </g>
      </g>

      <g className={"renxt-anatomy-layer-art renxt-anatomy-layer-art--interest" + (activeLayer === "interest" ? " is-active" : "")}>
        <path d="M82 326 348 201 627 327 357 455Z" fill="#7d9987" opacity=".24" filter="url(#anatomy-soft-shadow)" />
        <path d="M82 311 348 187 627 312 357 439Z" fill="url(#anatomy-glass)" stroke="#72917e" strokeWidth="1.7" />
        <path d="M82 311 357 439V454L82 326Z" fill="#b5c9bb" fillOpacity=".58" stroke="#789482" strokeWidth="1.2" />
        <path d="M357 439 627 312V327L357 454Z" fill="#8da797" fillOpacity=".48" stroke="#718e7d" strokeWidth="1.2" />
        <path d="M122 311 348 205 585 312 357 419Z" fill="none" stroke="#eef3eb" strokeWidth="2" strokeOpacity=".75" />
        <g fill="none" stroke="#789582" strokeWidth="1.1" strokeOpacity=".72">
          <path d="M160 311 358 402 555 310" />
          <path d="M200 292 358 365 515 292" />
          <path d="M240 274 358 329 475 275" />
          <path d="M287 252 358 285 430 252" />
          <path d="M160 311 160 326 357 417M555 310 555 325 357 417" />
        </g>
        <path d="M82 311 348 187 627 312" fill="none" stroke="#f9fcf7" strokeWidth="2.2" />
      </g>

      <g className={"renxt-anatomy-layer-art renxt-anatomy-layer-art--property" + (activeLayer === "property" ? " is-active" : "")}>
        <g filter="url(#anatomy-shadow)">
          <path d="M163 167 364 72 570 168 365 266Z" fill="url(#anatomy-roof)" stroke="#718a7a" strokeWidth="1.8" />
          <path d="M163 167 365 266V430L163 333Z" fill="url(#anatomy-front)" stroke="#647e6d" strokeWidth="1.8" />
          <path d="M365 266 570 168V330L365 430Z" fill="url(#anatomy-side)" stroke="#526f5d" strokeWidth="1.8" />
        </g>

        <path d="M163 223 365 321M163 278 365 376M365 321 570 223M365 376 570 278" fill="none" stroke="#a7b8aa" strokeWidth="1.8" />
        <path d="M163 167 365 266V430M365 266 570 168V330" fill="none" stroke="#506f5e" strokeWidth="1.7" />

        <g fill="url(#anatomy-window)" stroke="#3f5e4c" strokeWidth="1.4">
          <path d="M189 190 224 207V247L189 230Z" />
          <path d="M244 217 280 234V274L244 257Z" />
          <path d="M300 244 336 261V301L300 284Z" />
          <path d="M189 249 224 266V306L189 289Z" />
          <path d="M244 276 280 293V333L244 316Z" />
          <path d="M300 303 336 320V360L300 343Z" />
          <path d="M189 308 224 325V365L189 348Z" />
          <path d="M244 335 280 352V392L244 375Z" />
          <path d="M300 362 336 379V419L300 402Z" />
        </g>
        <g fill="#f1ddc3" fillOpacity=".64" stroke="#6c8876" strokeWidth="1.2">
          <path d="M390 264 424 248V286L390 302Z" />
          <path d="M448 236 483 220V258L448 274Z" />
          <path d="M504 209 539 193V231L504 247Z" />
          <path d="M390 322 424 306V344L390 360Z" />
          <path d="M448 294 483 278V316L448 332Z" />
          <path d="M504 267 539 251V289L504 305Z" />
        </g>
        <g fill="none" stroke="#f8f7ef" strokeWidth="2" strokeOpacity=".85">
          <path d="M187 185 337 257M187 244 337 316M187 303 337 375" />
          <path d="M390 260 540 188M390 318 540 246" />
        </g>

        <path d="M338 253 365 266V430L338 417Z" fill="#8b563b" opacity=".9" />
        <path d="M344 263V418M351 267V422M358 270V426" stroke="#e1b58d" strokeWidth="2" opacity=".8" />
        <path d="M162 167 365 266 570 168" fill="none" stroke="#fdfcf7" strokeWidth="3" />

        <g fill="#c4d4c5" stroke="#829b87" strokeWidth="1.1">
          <path d="M177 160 210 144 245 160 211 177Z" />
          <path d="M277 113 308 98 338 112 307 128Z" />
          <path d="M413 111 445 96 477 111 445 127Z" />
          <path d="M467 156 497 142 529 156 497 172Z" />
        </g>

        <g className="renxt-anatomy-trees" fill="#9bb59d" stroke="#668673" strokeWidth="1.2">
          <path d="M141 302 141 245M141 263 122 250M141 278 160 260" fill="none" />
          <circle cx="121" cy="242" r="17" /><circle cx="141" cy="226" r="22" /><circle cx="160" cy="244" r="16" />
          <path d="M581 323 581 267M581 286 562 272M581 300 601 280" fill="none" />
          <circle cx="562" cy="266" r="16" /><circle cx="582" cy="247" r="21" /><circle cx="602" cy="266" r="15" />
        </g>
      </g>

      <g className="renxt-anatomy-roof-garden" filter="url(#anatomy-soft-shadow)">
        <path d="M181 104 365 17 546 102 362 190Z" fill="#d9e6da" fillOpacity=".55" stroke="#779481" strokeWidth="1.8" />
        <path d="M181 104 362 190V202L181 116Z" fill="#b8cdbd" fillOpacity=".56" stroke="#779481" strokeWidth="1.2" />
        <path d="M362 190 546 102V114L362 202Z" fill="#8eaa98" fillOpacity=".48" stroke="#779481" strokeWidth="1.2" />
        <path d="M213 105 364 34 515 104 363 176Z" fill="#b9d0be" fillOpacity=".6" />
        <path d="M242 102 365 45 488 102 365 160Z" fill="#e6efe5" fillOpacity=".52" />
        <g fill="#789a80" stroke="#597762" strokeWidth="1.2">
          <circle cx="263" cy="91" r="14" /><circle cx="278" cy="84" r="17" /><circle cx="291" cy="95" r="12" />
          <circle cx="419" cy="87" r="15" /><circle cx="437" cy="79" r="18" /><circle cx="452" cy="91" r="12" />
          <circle cx="360" cy="58" r="12" /><circle cx="373" cy="50" r="15" /><circle cx="387" cy="60" r="10" />
        </g>
        <g fill="#8fae93">
          <rect x="260" y="100" width="48" height="9" rx="2" transform="rotate(-25 260 100)" />
          <rect x="406" y="96" width="51" height="9" rx="2" transform="rotate(-25 406 96)" />
        </g>
        <g fill="none" stroke="#678673" strokeWidth="2">
          <path d="M277 77V43M277 57 262 46M277 65 292 50M435 72V39M435 52 421 43M435 60 450 45" />
        </g>
      </g>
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
    <div className="renxt-anatomy-layers" role="group" aria-label="Explore the three parts of a property listing">
      {layers.map((layer) => (
        <button
          type="button"
          key={layer.id}
          className={"renxt-anatomy-layer" + (activeLayer === layer.id ? " is-active" : "")}
          aria-pressed={activeLayer === layer.id}
          aria-controls="renxt-anatomy-art"
          onClick={() => onSelect(layer.id)}
        >
          <span className="renxt-anatomy-layer__number">{layer.number}</span>
          <span className="renxt-anatomy-layer__copy">
            <strong>{layer.title}</strong>
            <small>{layer.detail}</small>
          </span>
          <span className="renxt-anatomy-layer__arrow" aria-hidden="true">↗</span>
        </button>
      ))}
    </div>
  );
}

function PropertyAnatomyVisual({ state }: { state: HeroState }) {
  const [activeLayer, setActiveLayer] = useState<LayerId>("property");

  if (state === "loading") {
    return (
      <div className="renxt-anatomy-state renxt-anatomy-state--loading" aria-busy="true" aria-live="polite">
        <span className="renxt-anatomy-state__eyebrow">PROPERTY OVERVIEW / PREVIEW</span>
        <div className="renxt-anatomy-state__skeleton renxt-anatomy-state__skeleton--image" />
        <div className="renxt-anatomy-state__skeleton renxt-anatomy-state__skeleton--line" />
        <div className="renxt-anatomy-state__skeleton renxt-anatomy-state__skeleton--line short" />
        <p>Preparing the property overview…</p>
      </div>
    );
  }

  if (state === "empty") {
    return (
      <div className="renxt-anatomy-state renxt-anatomy-state--empty" role="status">
        <span className="renxt-anatomy-state__eyebrow">PROPERTY OVERVIEW / PREVIEW</span>
        <div className="renxt-anatomy-state__mark" aria-hidden="true">—</div>
        <h2>No live property information yet</h2>
        <p>Property inventory is not connected in this preview. You can still explore how the Renxt marketplace works.</p>
        <Link href="/properties" className="renxt-anatomy-state__link">Explore the marketplace <span aria-hidden="true">↗</span></Link>
      </div>
    );
  }

  if (state === "error") {
    return (
      <div className="renxt-anatomy-state renxt-anatomy-state--error" role="alert">
        <span className="renxt-anatomy-state__eyebrow">PROPERTY OVERVIEW / PREVIEW</span>
        <div className="renxt-anatomy-state__mark" aria-hidden="true">!</div>
        <h2>Property information is unavailable</h2>
        <p>The property overview could not be displayed. The marketplace process is still available to review.</p>
        <Link href="/how-it-works" className="renxt-anatomy-state__link">See how Renxt works <span aria-hidden="true">↗</span></Link>
      </div>
    );
  }

  return (
    <div className="renxt-anatomy-visual">
      <div className="renxt-anatomy-stage">
        <div className="renxt-anatomy-illustration" id="renxt-anatomy-art" data-active-layer={activeLayer}>
          <PropertyAnatomyArtwork activeLayer={activeLayer} />
          <span className="renxt-anatomy-hotspot renxt-anatomy-hotspot--property" aria-hidden="true" />
          <span className="renxt-anatomy-hotspot renxt-anatomy-hotspot--interest" aria-hidden="true" />
          <span className="renxt-anatomy-hotspot renxt-anatomy-hotspot--documents" aria-hidden="true" />
        </div>
        <LayerSelector activeLayer={activeLayer} onSelect={setActiveLayer} />
      </div>
      <p className="renxt-anatomy-caption">Illustrative property model · actual details vary by listing.</p>
    </div>
  );
}

export function HomeHero({ state, theme, viewport, reviewMode }: HeroProps) {
  const reviewValue = { state, theme, viewport };

  return (
    <>
      {reviewMode ? <ReviewControls value={reviewValue} /> : null}
      <div className="renxt-hero-theme" data-theme={theme} data-hero-variant="anatomy" data-hero-state={state}>
        <div className="renxt-hero-canvas" data-viewport={reviewMode ? viewport : "responsive"}>
          <section className="renxt-hero renxt-hero--anatomy">
            <Container>
              <div className="renxt-anatomy-layout">
                <div className="renxt-anatomy-copy">
                  <Eyebrow>Go beyond the listing</Eyebrow>
                  <h1>See the property.<span>Understand the investment.</span></h1>
                  <p className="renxt-anatomy-lead">
                    A structured view of the asset, your investment interest and the key documents — all in one place.
                  </p>
                  <div className="renxt-anatomy-actions">
                    <ButtonLink href="/properties">Explore properties</ButtonLink>
                    <Link className="renxt-anatomy-secondary" href="/how-it-works">
                      <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" /><path d="M8 6.7 13 10l-5 3.3Z" /></svg>
                      How it works
                    </Link>
                  </div>
                </div>
                <div className="renxt-anatomy-visual-wrap">
                  <PropertyAnatomyVisual state={state} />
                </div>
              </div>
            </Container>
          </section>
        </div>
      </div>
    </>
  );
}
