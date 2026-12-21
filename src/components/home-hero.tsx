"use client";

import Link from "next/link";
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

const propertyTypes = [
  { label: "Residential", description: "Homes and apartments", value: "Residential" },
  { label: "Commercial", description: "Workplaces and retail", value: "Commercial" },
  { label: "Hospitality", description: "Hotels and serviced stays", value: "Hospitality" },
] as const;

function ReviewNote({ state }: { state: HeroState }) {
  if (state === "ideal") return null;
  const copy = {
    loading: ["Preparing the marketplace preview", "Property information is illustrative; live inventory is not connected."],
    empty: ["No live property listings yet", "The property marketplace is a frontend preview and has no connected inventory."],
    error: ["Property information is unavailable", "The live property service is not connected in this preview."],
  }[state];
  return <div className="renxt-discovery-status" role={state === "error" ? "alert" : "status"}><strong>{copy[0]}</strong><span>{copy[1]}</span></div>;
}

export function HomeHero({ state, theme, viewport, reviewMode }: HeroProps) {
  return (
    <div className="renxt-hero-theme" data-theme={theme} data-hero-variant="investor-discovery-desk" data-hero-state={state}>
      <div className="renxt-hero-canvas" data-viewport={reviewMode ? viewport : "responsive"}>
        <section className="renxt-discovery-hero" aria-labelledby="renxt-home-heading">
          <Container>
            <div className="renxt-discovery-hero__intro">
              <div className="renxt-discovery-hero__copy">
                <Eyebrow>UAE property investment</Eyebrow>
                <h1 id="renxt-home-heading">Explore property opportunities. <span>Understand your interest.</span></h1>
                <p className="renxt-discovery-hero__lead">
                  Discover property-linked investment opportunities and review the asset, contractual terms and documents before deciding what to do next.
                </p>
                <div className="renxt-discovery-hero__actions">
                  <Link href="/properties" className="button button--primary">Explore properties <span aria-hidden="true">→</span></Link>
                  <Link href="/how-it-works" className="renxt-discovery-hero__text-link">How Renxt works <span aria-hidden="true">↗</span></Link>
                </div>
              </div>
              <aside className="renxt-discovery-hero__principle" aria-label="Renxt investment information principle">
                <span className="renxt-discovery-hero__principle-index">RENXT / 01</span>
                <p>Know the asset.<br/>Understand the interest.</p>
                <span className="renxt-discovery-hero__principle-foot">Property · Contract · Documents</span>
              </aside>
            </div>

            <div className="renxt-marketplace-desk">
              <div className="renxt-marketplace-desk__top">
                <div>
                  <span className="renxt-marketplace-desk__eyebrow">PROPERTY DISCOVERY</span>
                  <h2>Where would you like to start?</h2>
                </div>
                <span className="renxt-marketplace-desk__market">UAE <i aria-hidden="true" /> Explore by property type</span>
              </div>

              <form className="renxt-marketplace-search" action="/properties" method="get" role="search">
                <label className="renxt-marketplace-search__field">
                  <span className="renxt-marketplace-search__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.6"/><path d="m16 16 4.8 4.8"/></svg>
                  </span>
                  <span className="renxt-marketplace-search__input">
                    <span>Search the marketplace</span>
                    <input name="q" type="search" placeholder="Try a location or property keyword" maxLength={120} aria-label="Search properties by location or keyword"/>
                  </span>
                </label>
                <button type="submit">Search properties <span aria-hidden="true">→</span></button>
              </form>

              <div className="renxt-marketplace-categories" aria-label="Browse property categories">
                {propertyTypes.map((type, index) => (
                  <Link href={"/properties?type=" + encodeURIComponent(type.value)} className="renxt-marketplace-category" key={type.value}>
                    <span className="renxt-marketplace-category__number">0{index + 1}</span>
                    <span className="renxt-marketplace-category__copy"><strong>{type.label}</strong><small>{type.description}</small></span>
                    <span className="renxt-marketplace-category__arrow" aria-hidden="true">↗</span>
                  </Link>
                ))}
              </div>
              <ReviewNote state={state}/>
              <p className="renxt-marketplace-disclaimer">Property imagery and example content are illustrative. Live listings, search results and investment services are not connected in this preview.</p>
            </div>

            <div className="renxt-discovery-hero__assurance" aria-label="Information to review">
              <div><span>01</span><strong>The property</strong><small>Asset details and location</small></div>
              <div><span>02</span><strong>Your contractual interest</strong><small>Rights and obligations in the agreement</small></div>
              <div><span>03</span><strong>The documents</strong><small>Terms, fees, risks and supporting records</small></div>
            </div>
          </Container>
        </section>
      </div>
    </div>
  );
}
