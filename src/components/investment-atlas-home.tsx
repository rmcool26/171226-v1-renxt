"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Container, Eyebrow } from "@/components/ui";

type DossierTab = "Asset" | "Ownership" | "Terms" | "Documents";
const tabs: DossierTab[] = ["Asset", "Ownership", "Terms", "Documents"];
const propertyTypes = ["All types", "Residential", "Commercial", "Hospitality"] as const;
const locations = ["All locations", "Dubai", "Abu Dhabi", "Sharjah"] as const;

const dossierCopy: Record<DossierTab, { index: string; title: string; body: string; rows: [string, string][] }> = {
  Asset: {
    index: "01 / ASSET RECORD",
    title: "Start with the physical property.",
    body: "Review the asset identity, location, use, condition and supporting property information.",
    rows: [["Property identity", "Provided per listing"], ["Location and use", "Source-linked details"], ["Condition and valuation", "Where supplied"]],
  },
  Ownership: {
    index: "02 / OWNERSHIP RECORD",
    title: "Understand the interest being offered.",
    body: "The property record and the contractual interest are different things. Review the governing documents to understand the rights and obligations.",
    rows: [["Contracting structure", "See offering documents"], ["Investor rights", "Property-specific terms"], ["Restrictions", "Transfer and exit conditions"]],
  },
  Terms: {
    index: "03 / OFFERING TERMS",
    title: "Read the conditions, not just the headline.",
    body: "Review the minimum commitment, fees, income basis, holding conditions and exit provisions stated for the specific opportunity.",
    rows: [["Fees and charges", "See itemised schedule"], ["Income and distributions", "Subject to terms and performance"], ["Holding and exit", "See contractual restrictions"]],
  },
  Documents: {
    index: "04 / DOCUMENT INDEX",
    title: "Inspect the evidence behind the opportunity.",
    body: "Supporting documents should be available with clear titles, issue dates and relevance to the property and its contractual interest.",
    rows: [["Property records", "Availability varies"], ["Offering documents", "Availability varies"], ["Risk disclosures", "Review before deciding"]],
  },
};

function BuildingDrawing() {
  return (
    <svg className="atlas-building" viewBox="0 0 780 560" role="img" aria-label="Original architectural line drawing illustrating a property research dossier">
      <defs>
        <pattern id="atlas-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="1"/></pattern>
        <linearGradient id="atlas-wash" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e4e9df"/><stop offset="1" stopColor="#cbd8ce"/></linearGradient>
      </defs>
      <rect width="780" height="560" fill="url(#atlas-wash)"/>
      <rect width="780" height="560" fill="url(#atlas-grid)"/>
      <g fill="none" stroke="#31594c" strokeWidth="2">
        <path d="M86 444V246l80-54 80 54v198M246 444V166l112-76 112 76v278M470 444V220l90-61 90 61v224"/>
        <path d="M108 444V260l58-39 58 39v184M270 444V182l88-60 88 60v262M492 444V236l68-46 68 46v208"/>
        <path d="M86 246h160M246 166h224M470 220h180M86 318h160M246 272h224M470 300h180M86 380h160M246 356h224M470 370h180"/>
        <path d="M124 276h26v30h-26zM176 276h26v30h-26zM296 206h36v42h-36zM384 206h36v42h-36zM296 292h36v42h-36zM384 292h36v42h-36zM514 254h28v34h-28zM578 254h28v34h-28z"/>
        <path d="M144 444v-52h44v52M334 444v-64h48v64M540 444v-50h42v50"/>
        <path d="M54 444h690M72 458h650" strokeWidth="1.5"/>
      </g>
      <g fill="none" stroke="#82442f" strokeWidth="1.4">
        <path d="M358 88V44h122M650 220h70v-42M86 246H42v-36"/>
        <circle cx="358" cy="88" r="4" fill="#82442f"/><circle cx="650" cy="220" r="4" fill="#82442f"/><circle cx="86" cy="246" r="4" fill="#82442f"/>
      </g>
      <g fill="#31594c" fontFamily="Arial, sans-serif" fontSize="11" letterSpacing="2">
        <text x="488" y="43">ELEVATION / STUDY 01</text>
        <text x="54" y="194">MASSING</text>
        <text x="676" y="174">01</text>
        <text x="690" y="465">NTS</text>
      </g>
      <g stroke="#31594c" strokeWidth="1" fill="none" opacity=".8"><path d="M86 480v18m160-18v18m-160-9h160"/><path d="M246 500v18m224-18v18m-224-9h224"/><path d="M470 480v18m180-18v18m-180-9h180"/></g>
      <g fill="#31594c" fontFamily="Arial, sans-serif" fontSize="10"><text x="148" y="514" textAnchor="middle">A / RESIDENTIAL</text><text x="358" y="534" textAnchor="middle">B / MIXED USE</text><text x="560" y="514" textAnchor="middle">C / COMMERCIAL</text></g>
    </svg>
  );
}

function SectionIndex({ number, label }: { number: string; label: string }) {
  return <div className="atlas-section-index"><span>{number}</span><i /><small>{label}</small></div>;
}

export function InvestmentAtlasHome() {
  const [tab, setTab] = useState<DossierTab>("Asset");
  const [type, setType] = useState<(typeof propertyTypes)[number]>("All types");
  const [location, setLocation] = useState<(typeof locations)[number]>("All locations");
  const dossier = dossierCopy[tab];
  const filterSummary = useMemo(() => [type !== "All types" ? type : null, location !== "All locations" ? location : null].filter(Boolean).join(" · "), [type, location]);

  return (
    <>
      <section className="atlas-hero">
        <div className="atlas-hero__index"><span>RENXT</span><i /><span>UAE / 01</span></div>
        <Container className="atlas-hero__inner">
          <div className="atlas-hero__copy">
            <Eyebrow>PROPERTY INVESTMENT / UAE</Eyebrow>
            <h1>Property is the starting point. <em>Understanding is the work.</em></h1>
            <p>Explore UAE property opportunities. Examine the asset, the contractual interest and the documents before you decide whether to proceed.</p>
            <div className="atlas-hero__actions">
              <Link href="#explore" className="button button--primary">Enter the research desk <span aria-hidden="true">↘</span></Link>
              <Link href="/how-it-works" className="atlas-text-link">How the model works <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="atlas-hero__foot"><span>01 — PROPERTY</span><span>02 — CONTRACT</span><span>03 — EVIDENCE</span></div>
          </div>
          <div className="atlas-hero__art">
            <div className="atlas-hero__art-meta"><span>ARCHITECTURAL STUDY / 001</span><span>ILLUSTRATIVE</span></div>
            <BuildingDrawing />
            <div className="atlas-hero__art-caption"><span>FORM / FUNCTION / RECORD</span><span>FIG. 01</span></div>
          </div>
        </Container>
        <div className="atlas-hero__baseline"><span>KNOW THE ASSET. UNDERSTAND THE INTEREST.</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="atlas-explore" id="explore" aria-labelledby="atlas-explore-title">
        <Container>
          <div className="atlas-explore__masthead">
            <SectionIndex number="01" label="DISCOVERY" />
            <div className="atlas-explore__heading">
              <Eyebrow>THE RENXT RESEARCH DESK</Eyebrow>
              <h2 id="atlas-explore-title">Explore with the full picture in view.</h2>
              <p>Start with the property. Keep the important questions, terms and documents close as you explore.</p>
            </div>
            <div className="atlas-explore__counter"><strong>01—04</strong><span>RESEARCH LAYERS</span></div>
          </div>

          <div className="atlas-workspace">
            <aside className="atlas-filter-rail" aria-label="Property discovery filters">
              <div className="atlas-filter-rail__top"><span>REFINE SEARCH</span><span>⌕</span></div>
              <label className="atlas-filter-label" htmlFor="atlas-type">PROPERTY TYPE</label>
              <select id="atlas-type" value={type} onChange={(event) => setType(event.target.value as (typeof propertyTypes)[number])}>
                {propertyTypes.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              <label className="atlas-filter-label" htmlFor="atlas-location">LOCATION</label>
              <select id="atlas-location" value={location} onChange={(event) => setLocation(event.target.value as (typeof locations)[number])}>
                {locations.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              <div className="atlas-filter-rail__rule" />
              <div className="atlas-filter-rail__status"><span className="atlas-status-dot" /> LIVE INVENTORY</div>
              <p>Marketplace connection pending. Filters are a preview of the discovery experience.</p>
              <button type="button" className="atlas-filter-reset" onClick={() => { setType("All types"); setLocation("All locations"); }}>Reset filters <span>↺</span></button>
            </aside>

            <div className="atlas-property-stage">
              <div className="atlas-property-stage__top"><span>PROPERTY INDEX / UAE</span><span>VISUAL STUDY — NOT A LISTING</span></div>
              <div className="atlas-property-stage__visual">
                <BuildingDrawing />
                <div className="atlas-annotation atlas-annotation--one"><span>01</span><b>ASSET FORM</b><i /></div>
                <div className="atlas-annotation atlas-annotation--two"><span>02</span><b>SPATIAL RECORD</b><i /></div>
                <div className="atlas-property-stage__stamp">RENXT<br/>RESEARCH<br/>SERIES</div>
              </div>
              <div className="atlas-property-stage__bottom"><span>ARCHITECTURAL REFERENCE / NOT AN AVAILABLE PROPERTY</span><span>UAE / —</span></div>
              <div className="atlas-inventory-note"><strong>No live property inventory is connected.</strong><span>This research canvas demonstrates how property information will be organised. It does not represent an investment opportunity.</span></div>
            </div>

            <aside className="atlas-dossier" aria-label="Property research dossier">
              <div className="atlas-dossier__head"><span>THE PROPERTY DOSSIER</span><span>R / 01</span></div>
              <div className="atlas-dossier__tabs" role="tablist" aria-label="Dossier information">
                {tabs.map((item, index) => <button type="button" role="tab" aria-selected={tab === item} aria-controls="atlas-dossier-panel" id={"atlas-tab-" + item.toLowerCase()} tabIndex={tab === item ? 0 : -1} key={item} onClick={() => setTab(item)}><span>0{index + 1}</span>{item}</button>)}
              </div>
              <div className="atlas-dossier__content" id="atlas-dossier-panel" role="tabpanel" aria-labelledby={"atlas-tab-" + tab.toLowerCase()}>
                <span className="atlas-dossier__eyebrow">{dossier.index}</span>
                <h3>{dossier.title}</h3>
                <p>{dossier.body}</p>
                <dl>{dossier.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
              </div>
              <div className="atlas-dossier__foot"><span>CONTENT VARIES BY PROPERTY</span><Link href="/properties">Open marketplace ↗</Link></div>
            </aside>
          </div>
          <div className="atlas-explore__footer"><span>YOUR SELECTION <strong>{filterSummary || "All properties"}</strong></span><span>RESEARCH BEFORE COMMITMENT</span><Link href="/properties">View marketplace <b>↗</b></Link></div>
        </Container>
      </section>

      <section className="atlas-asset" id="the-asset">
        <Container className="atlas-asset__grid">
          <div className="atlas-asset__lead">
            <SectionIndex number="02" label="THE ASSET" />
            <Eyebrow>READ THE PROPERTY</Eyebrow>
            <h2>A property is more than its photograph.</h2>
            <p>Look beyond the first impression. The property dossier should bring together the details that help you assess what exists, where it is and what information supports it.</p>
            <Link className="atlas-text-link" href="/properties">Explore property information <span>↗</span></Link>
          </div>
          <div className="atlas-asset__drawing">
            <div className="atlas-asset__drawing-head"><span>PROPERTY ANATOMY / DIAGRAMMATIC</span><span>FIG. 02</span></div>
            <BuildingDrawing />
            <div className="atlas-asset__callouts"><span><b>01</b> Identity & location</span><span><b>02</b> Use & condition</span><span><b>03</b> Supporting records</span></div>
          </div>
          <div className="atlas-asset__margin"><span>THE PRINCIPLE</span><strong>Know what exists before considering what it may be worth.</strong><i>RENXT / FIELD NOTE 02</i></div>
        </Container>
      </section>

      <section className="atlas-interest" id="the-interest">
        <Container>
          <div className="atlas-interest__top"><SectionIndex number="03" label="THE INTEREST" /><div><Eyebrow>UNDERSTAND THE CONTRACT</Eyebrow><h2>The property is the asset.<br/><em>The agreement defines the interest.</em></h2></div><p>Do not assume a token is the property title. Read the governing documents to understand the contractual rights, obligations and restrictions attached to the specific offering.</p></div>
          <div className="atlas-interest__diagram">
            <div className="atlas-interest-node"><span>01 / UNDERLYING ASSET</span><strong>Property</strong><small>The physical real estate</small></div>
            <div className="atlas-interest-link"><i/><span>DEFINED BY</span><i/></div>
            <div className="atlas-interest-node atlas-interest-node--active"><span>02 / LEGAL INSTRUMENT</span><strong>Contractual interest</strong><small>Rights and obligations in the agreement</small></div>
            <div className="atlas-interest-link"><i/><span>RECORDED AS</span><i/></div>
            <div className="atlas-interest-node"><span>03 / DIGITAL RECORD</span><strong>Token / record</strong><small>Subject to the approved legal structure</small></div>
          </div>
          <div className="atlas-interest__note"><span>IMPORTANT DISTINCTION</span><p>A digital token should not be described as direct property title unless the specific legal structure and registration evidence support that statement.</p><Link href="/trust">Review the model and disclosures ↗</Link></div>
        </Container>
      </section>

      <section className="atlas-process" id="the-process">
        <Container>
          <div className="atlas-process__heading"><SectionIndex number="04" label="THE JOURNEY"/><div><Eyebrow>FROM PROPERTY TO PUBLICATION</Eyebrow><h2>Know what happens at each stage.</h2></div></div>
          <div className="atlas-process__rail">
            <article><span>01</span><i/><h3>Submission</h3><p>An owner or authorised agent provides property information and supporting material.</p></article>
            <article><span>02</span><i/><h3>Review</h3><p>Renxt reviews the submission and may request further information or changes.</p></article>
            <article><span>03</span><i/><h3>Publication</h3><p>Only listings approved for publication appear in the public marketplace.</p></article>
            <article><span>04</span><i/><h3>Investor review</h3><p>Visitors examine the property information and specific contractual documents.</p></article>
          </div>
          <p className="atlas-process__disclaimer">Approval for publication is not a guarantee of title, valuation, legal compliance, investment performance or suitability.</p>
        </Container>
      </section>

      <section className="atlas-evidence" id="evidence">
        <Container className="atlas-evidence__grid">
          <div><SectionIndex number="05" label="EVIDENCE"/><Eyebrow>ACCOUNTABILITY BY DESIGN</Eyebrow><h2>Every important statement needs a source.</h2><p>Property details, contractual terms, costs and risk information should be traceable to the relevant document, responsible party and date.</p></div>
          <div className="atlas-evidence__register">
            <div className="atlas-evidence__row atlas-evidence__row--head"><span>RECORD TYPE</span><span>WHAT TO CHECK</span><span>REFERENCE</span></div>
            <div className="atlas-evidence__row"><b>Property</b><span>Identity, location and supporting asset records</span><small>PROPERTY FILE</small></div>
            <div className="atlas-evidence__row"><b>Interest</b><span>Contracting entity, rights and restrictions</span><small>AGREEMENT</small></div>
            <div className="atlas-evidence__row"><b>Financial</b><span>Fees, costs and stated income assumptions</span><small>OFFERING TERMS</small></div>
            <div className="atlas-evidence__row"><b>Risk</b><span>Holding, transfer, liquidity and exit conditions</span><small>DISCLOSURE</small></div>
            <div className="atlas-evidence__row"><b>Transaction</b><span>What the public record confirms — and what it does not</span><small>RECORD LOOKUP</small></div>
            <Link href="/trust" className="atlas-evidence__link">Read trust and review principles ↗</Link>
          </div>
        </Container>
      </section>

      <section className="atlas-close">
        <Container className="atlas-close__inner"><div><span>RENXT / INVESTOR RESEARCH</span><h2>Explore the property.<br/><em>Read the interest.</em></h2></div><div><p>Take the time to understand the asset, the contractual terms and the documents behind each opportunity.</p><Link href="/properties" className="button button--secondary">Explore properties <span aria-hidden="true">↗</span></Link></div></Container>
      </section>
    </>
  );
}
