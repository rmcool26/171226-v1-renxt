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

const categories = [
  { label: "Residential", href: "/properties?type=Residential" },
  { label: "Commercial", href: "/properties?type=Commercial" },
  { label: "Hospitality", href: "/properties?type=Hospitality" },
];

function HeroIllustration() {
  return (
    <div className="investor-hero-art" role="img" aria-label="Illustrative architectural skyline, not a Renxt property listing">
      <div className="investor-hero-art__sun" />
      <svg className="investor-hero-art__drawing" viewBox="0 0 720 510" fill="none" aria-hidden="true">
        <path d="M24 430H690" stroke="#71877A" strokeWidth="1.5"/>
        <path d="M70 430V240h90v190M88 240v-45h54v45M101 195v-27h28v27M84 270h62M84 296h62M84 322h62M84 348h62M84 374h62M84 400h62" stroke="#799084" strokeWidth="2"/>
        <path d="M180 430V150h124v280M196 150V92h92v58M216 92V65h52v27M198 183h88M198 222h88M198 261h88M198 300h88M198 339h88M198 378h88M220 430V395h42v35" stroke="#496B5C" strokeWidth="2.2"/>
        <path d="M328 430V216h88v214M344 216v-34h56v34M344 250h56M344 284h56M344 318h56M344 352h56M344 386h56" stroke="#91A296" strokeWidth="2"/>
        <path d="M435 430V118h142v312M454 118V75h104v43M475 75V42h62v33M453 151h106M453 190h106M453 229h106M453 268h106M453 307h106M453 346h106M453 385h106" stroke="#315C4D" strokeWidth="2.2"/>
        <path d="M595 430V275h58v155M606 275v-30h36v30M606 306h36M606 337h36M606 368h36M606 399h36" stroke="#799084" strokeWidth="2"/>
        <path d="M24 430v-70h35v70M30 360v-17h23v17M24 382h35M24 404h35" stroke="#A6B4A8" strokeWidth="2"/>
        <path d="M180 430h124M435 430h142" stroke="#244B40" strokeWidth="4"/>
        <g fill="#D7E4D7" stroke="#496B5C" strokeWidth="1.4">
          <rect x="211" y="198" width="16" height="20"/><rect x="252" y="198" width="16" height="20"/>
          <rect x="211" y="237" width="16" height="20"/><rect x="252" y="237" width="16" height="20"/>
          <rect x="211" y="276" width="16" height="20"/><rect x="252" y="276" width="16" height="20"/>
          <rect x="211" y="315" width="16" height="20"/><rect x="252" y="315" width="16" height="20"/>
          <rect x="466" y="166" width="19" height="22"/><rect x="513" y="166" width="19" height="22"/>
          <rect x="466" y="205" width="19" height="22"/><rect x="513" y="205" width="19" height="22"/>
          <rect x="466" y="244" width="19" height="22"/><rect x="513" y="244" width="19" height="22"/>
          <rect x="466" y="283" width="19" height="22"/><rect x="513" y="283" width="19" height="22"/>
          <rect x="466" y="322" width="19" height="22"/><rect x="513" y="322" width="19" height="22"/>
        </g>
        <path d="M36 430c12-26 24-26 36 0M655 430c10-24 20-24 30 0" stroke="#78927F" strokeWidth="2"/>
        <path d="M0 454c125-15 230-10 355 0 122 10 240 10 365-2" stroke="#B8C5B8" strokeWidth="1.2"/>
      </svg>
      <div className="investor-hero-art__tag"><span /> PROPERTY · CONTRACT · DOCUMENTS</div>
      <span className="investor-hero-art__caption">Illustrative architecture / not a Renxt listing</span>
    </div>
  );
}

function ReviewNote({ state }: { state: HeroState }) {
  if (state === "ideal") return null;
  const copy = {
    loading: ["Preparing the marketplace preview", "Property information is illustrative; live inventory is not connected."],
    empty: ["No live property listings yet", "The property marketplace is a frontend preview and has no connected inventory."],
    error: ["Property information is unavailable", "The live property service is not connected in this preview."],
  }[state];
  return <div className="investor-hero-status" role={state === "error" ? "alert" : "status"}><strong>{copy[0]}</strong><span>{copy[1]}</span></div>;
}

export function HomeHero({ state, theme, viewport, reviewMode }: HeroProps) {
  return (
    <div className="renxt-hero-theme" data-theme={theme} data-hero-variant="investor-discovery-desk" data-hero-state={state}>
      <div className="renxt-hero-canvas" data-viewport={reviewMode ? viewport : "responsive"}>
        <section className="investor-hero" aria-labelledby="renxt-home-heading">
          <Container>
            <div className="investor-hero__grid">
              <div className="investor-hero__copy">
                <Eyebrow>UAE property investment</Eyebrow>
                <h1 id="renxt-home-heading">Invest in property. <em>Understand what you hold.</em></h1>
                <p className="investor-hero__lead">Explore property-linked opportunities and take time to understand the asset, the contractual interest and the documents behind it.</p>
                <div className="investor-hero__actions">
                  <Link href="/properties" className="button button--primary">Explore properties <span aria-hidden="true">↗</span></Link>
                  <Link href="/how-it-works" className="investor-hero__secondary">How Renxt works <span aria-hidden="true">↗</span></Link>
                </div>
                <div className="investor-hero__category-links" aria-label="Explore property types">
                  <span>Explore by type</span>
                  {categories.map((category) => <Link key={category.label} href={category.href}>{category.label}<span aria-hidden="true">↗</span></Link>)}
                </div>
              </div>
              <HeroIllustration />
            </div>
            <div className="investor-hero__bottom">
              <div><span>01 / THE ASSET</span><strong>What is the property?</strong></div>
              <div><span>02 / THE INTEREST</span><strong>What does the agreement provide?</strong></div>
              <div><span>03 / THE EVIDENCE</span><strong>What can you review?</strong></div>
            </div>
            <ReviewNote state={state}/>
          </Container>
        </section>
      </div>
    </div>
  );
}
