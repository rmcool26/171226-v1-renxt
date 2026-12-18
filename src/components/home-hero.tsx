"use client";

import Link from "next/link";
import { useState } from "react";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

export type HeroState = "ideal" | "loading" | "empty" | "error";
export type HeroTheme = "light" | "dark";
export type HeroViewport = "desktop" | "mobile";

type HeroProps = { state: HeroState; theme: HeroTheme; viewport: HeroViewport; reviewMode: boolean };
type LayerId = "property" | "interest" | "documents";

const layers: { id: LayerId; number: string; title: string; detail: string }[] = [
  { id: "property", number: "01", title: "The property", detail: "Asset details, location and condition." },
  { id: "interest", number: "02", title: "Investment interest", detail: "What is being offered and by whom." },
  { id: "documents", number: "03", title: "Terms & documents", detail: "Rights, costs, restrictions and records." },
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
    <svg className="renxt-anatomy-artwork" viewBox="0 0 760 620" role="img" aria-labelledby="renxt-anatomy-title renxt-anatomy-description">
      <title id="renxt-anatomy-title">A layered architectural view of a property</title>
      <desc id="renxt-anatomy-description">
        An original architectural illustration separates a building, an investment-interest layer and a document layer. It is illustrative and does not represent a live Renxt property.
      </desc>
      <defs>
        <pattern id="renxt-anatomy-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#8ca194" strokeOpacity=".24" strokeWidth="1" />
        </pattern>
      </defs>

      <path d="M36 524H714" className="renxt-anatomy-artwork__baseline" />
      <path d="M48 94H712V536H48Z" fill="url(#renxt-anatomy-grid)" opacity=".5" />
      <circle cx="458" cy="226" r="190" className="renxt-anatomy-artwork__halo" />

      <g className={"renxt-anatomy-artwork__documents" + (activeLayer === "documents" ? " is-active" : "")}>
        <path d="M164 492 413 380 696 507 444 619Z" className="renxt-anatomy-artwork__document-shadow" />
        <path d="M177 474 414 369 679 488 441 595Z" className="renxt-anatomy-artwork__document-sheet" />
        <path d="M211 480 414 389 640 490" className="renxt-anatomy-artwork__document-fold" />
        <path d="M258 482 414 413 594 494M278 496 431 428 577 493M298 510 452 442 559 491M318 524 474 456 542 488" className="renxt-anatomy-artwork__document-rule" />
        <path d="M475 420 587 470M475 438 562 477M475 456 540 485" className="renxt-anatomy-artwork__document-rule" />
        <rect x="522" y="489" width="74" height="8" rx="1" transform="rotate(25 522 489)" className="renxt-anatomy-artwork__document-stamp" />
      </g>

      <g className={"renxt-anatomy-artwork__interest" + (activeLayer === "interest" ? " is-active" : "")}>
        <path d="M193 410 430 303 674 413 435 522Z" className="renxt-anatomy-artwork__interest-shadow" />
        <path d="M199 393 430 290 666 396 435 500Z" className="renxt-anatomy-artwork__interest-plane" />
        <path d="M236 394 430 307 629 397 435 486Z" className="renxt-anatomy-artwork__interest-inner" />
        <path d="M270 393 430 321 594 395 435 468Z" className="renxt-anatomy-artwork__interest-grid" />
        <path d="M270 393 430 321V368L435 415M594 395 435 468V415" className="renxt-anatomy-artwork__interest-lines" />
        <circle cx="430" cy="321" r="6" className="renxt-anatomy-artwork__interest-point" />
      </g>

      <g className={"renxt-anatomy-artwork__property" + (activeLayer === "property" ? " is-active" : "")}>
        <path d="M221 156 444 55 654 151 430 254Z" className="renxt-anatomy-artwork__roof-shadow" />
        <path d="M221 145 444 45 654 141 430 241Z" className="renxt-anatomy-artwork__roof" />
        <path d="M221 145 430 241V421L221 326Z" className="renxt-anatomy-artwork__front" />
        <path d="M430 241 654 141V321L430 421Z" className="renxt-anatomy-artwork__side" />
        <path d="M221 204 430 299M221 265 430 360M430 299 654 199M430 360 654 260" className="renxt-anatomy-artwork__floor-lines" />
        <g className="renxt-anatomy-artwork__front-windows">
          <path d="M252 175 295 195V232L252 212ZM318 205 361 225V262L318 242ZM252 236 295 256V293L252 273ZM318 266 361 286V323L318 303Z" />
          <path d="M384 235 412 248V285L384 272Z" />
        </g>
        <g className="renxt-anatomy-artwork__side-windows">
          <path d="M462 250 505 231V268L462 287ZM530 220 573 201V238L530 257ZM462 312 505 293V330L462 349ZM530 282 573 263V300L530 319Z" />
          <path d="M594 192 629 176V212L594 228Z" />
        </g>
        <path d="M244 150 244 330M430 241V421M448 232V413" className="renxt-anatomy-artwork__structure-line" />
        <path d="M218 145 444 43 657 140" className="renxt-anatomy-artwork__roof-edge" />
        <path d="M392 225 392 405" className="renxt-anatomy-artwork__clay-detail" />
        <g className="renxt-anatomy-artwork__landscape">
          <path d="M174 325 174 282M174 300 153 286M174 309 195 292" />
          <circle cx="153" cy="278" r="18" />
          <circle cx="177" cy="264" r="23" />
          <circle cx="196" cy="282" r="17" />
          <path d="M664 326 664 283M664 298 645 284M664 309 684 290" />
          <circle cx="645" cy="278" r="16" />
          <circle cx="666" cy="263" r="22" />
          <circle cx="686" cy="282" r="16" />
        </g>
      </g>

      <g className="renxt-anatomy-artwork__callout-lines">
        <path d="M136 142H192L229 159" />
        <path d="M618 350H697" />
        <path d="M142 495H171" />
        <circle cx="229" cy="159" r="4" />
        <circle cx="618" cy="350" r="4" />
        <circle cx="171" cy="495" r="4" />
      </g>
      <path d="M80 78H132M80 78V130M677 541H729M729 489V541" className="renxt-anatomy-artwork__crop-mark" />
    </svg>
  );
}

function LayerSelector({ activeLayer, onSelect }: { activeLayer: LayerId; onSelect: (layer: LayerId) => void }) {
  return (
    <div className="renxt-anatomy-layers" role="group" aria-label="Explore the three parts of a property listing">
      {layers.map((layer) => (
        <button
          type="button"
          key={layer.id}
          className={"renxt-anatomy-layer" + (activeLayer === layer.id ? " is-active" : "")}
          aria-pressed={activeLayer === layer.id}
          aria-label={"Focus on " + layer.title + ". " + layer.detail}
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
      <div className="renxt-anatomy-state renxt-anatomy-state--empty" aria-live="polite">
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
      <div className="renxt-anatomy-visual__header">
        <span>RENXT / PROPERTY DOSSIER</span>
        <span>01 — 03</span>
      </div>
      <div className="renxt-anatomy-visual__body">
        <div className="renxt-anatomy-visual__art" data-active-layer={activeLayer}>
          <PropertyAnatomyArtwork activeLayer={activeLayer} />
        </div>
        <LayerSelector activeLayer={activeLayer} onSelect={setActiveLayer} />
      </div>
      <div className="renxt-anatomy-visual__footer">
        <span><i aria-hidden="true" /> Illustrative architectural view</span>
        <span>Not a live Renxt listing</span>
      </div>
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
                  <Eyebrow>Property investment marketplace</Eyebrow>
                  <h1>See the property.<span>Understand the investment.</span></h1>
                  <p className="renxt-anatomy-lead">
                    Explore property listings reviewed for publication by Renxt. Review the asset, understand the investment interest and examine the terms and documents before you decide.
                  </p>
                  <div className="renxt-anatomy-actions">
                    <ButtonLink href="/properties">Explore properties</ButtonLink>
                    <Link className="renxt-anatomy-secondary" href="/how-it-works">
                      How Renxt works <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                  <div className="renxt-anatomy-utility">
                    <Link href="/verify-transaction">Verify a transaction <span aria-hidden="true">↗</span></Link>
                    <span>Have a Transaction ID? Check its public record.</span>
                  </div>
                  <div className="renxt-anatomy-signature" aria-hidden="true">
                    <span>PROPERTY</span><i /><span>INVESTMENT INTEREST</span><i /><span>TERMS & DOCUMENTS</span>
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
