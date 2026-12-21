import Link from "next/link";
import { Container } from "@/components/ui";

const benefits = [
  { number: "01", title: "Property first", body: "Start with the asset, its location and the information available about it." },
  { number: "02", title: "The interest, explained", body: "Understand the contractual arrangement and the rights it describes." },
  { number: "03", title: "Costs and conditions", body: "Review fees, restrictions, risks and the conditions attached to an offering." },
  { number: "04", title: "Records to review", body: "Find the documents and transaction information relevant to each opportunity." },
];

const propertyTypes = [
  { name: "Residential", detail: "Apartments and communities", query: "Residential", image: "atlas-type--residential" },
  { name: "Commercial", detail: "Offices, retail and business", query: "Commercial", image: "atlas-type--commercial" },
  { name: "Hospitality", detail: "Hotels and serviced stays", query: "Hospitality", image: "atlas-type--hospitality" },
];

const process = [
  { n: "01", title: "Explore", body: "Browse property information and identify opportunities you want to understand." },
  { n: "02", title: "Review", body: "Read the contractual terms, supporting documents, costs and risks." },
  { n: "03", title: "Decide", body: "Make your own informed decision based on the information provided." },
];

export function InvestmentAtlasHome() {
  return (
    <main className="renxt-reference-home">
      <section className="ref-hero" aria-labelledby="ref-hero-title">
        <div className="ref-hero__photo" role="img" aria-label="Illustrative view of Dubai skyline at sunset" />
        <div className="ref-hero__shade" />
        <div className="ref-hero__content">
          <span className="ref-kicker">UAE PROPERTY INVESTMENT</span>
          <h1 id="ref-hero-title">Property is the beginning. <em>Understanding comes first.</em></h1>
          <p>Explore property-linked investment opportunities. Take time to understand the asset, the contractual interest and the documents behind it.</p>
          <div className="ref-hero__actions">
            <Link href="/properties" className="ref-button ref-button--green">Explore properties <span aria-hidden="true">→</span></Link>
            <Link href="/how-it-works" className="ref-button ref-button--outline">How it works <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="ref-hero__proof">
            <span><b>01</b> Property information</span>
            <span><b>02</b> Contractual interest</span>
            <span><b>03</b> Supporting documents</span>
          </div>
        </div>
        <div className="ref-hero__caption"><span>RENXT / UAE</span><span>ILLUSTRATIVE CITYSCAPE</span></div>
      </section>

      <section className="ref-advantages" aria-labelledby="ref-advantages-title">
        <div className="ref-section-heading">
          <span className="ref-kicker ref-kicker--dark">THE RENXT APPROACH</span>
          <h2 id="ref-advantages-title">A more informed way to explore property investment.</h2>
          <p>Useful information should be close at hand, not buried after the decision.</p>
        </div>
        <div className="ref-benefit-grid">
          {benefits.map((item) => (
            <article className="ref-benefit" key={item.number}>
              <span className="ref-benefit__number">{item.number}</span>
              <span className="ref-benefit__mark" aria-hidden="true">{["⌂", "▤", "＋", "◇"][Number(item.number) - 1]}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ref-process" aria-labelledby="ref-process-title">
        <div className="ref-process__intro">
          <span className="ref-kicker">HOW IT WORKS</span>
          <h2 id="ref-process-title">From discovery to an informed decision.</h2>
          <p>Take each step at your own pace.</p>
        </div>
        <div className="ref-process__visual" aria-hidden="true">
          <div className="ref-process__plate ref-process__plate--back">R</div>
          <div className="ref-process__plate ref-process__plate--front"><span className="ref-process__building" /></div>
          <div className="ref-process__plate ref-process__plate--base" />
        </div>
        <ol className="ref-process__steps">
          {process.map((item) => <li key={item.n}><span>{item.n}</span><div><h3>{item.title}</h3><p>{item.body}</p></div></li>)}
        </ol>
      </section>

      <section className="ref-discovery" aria-labelledby="ref-discovery-title">
        <div className="ref-discovery__heading">
          <span className="ref-kicker ref-kicker--dark">EXPLORE OPPORTUNITIES</span>
          <h2 id="ref-discovery-title">Find a property worth understanding.</h2>
          <Link href="/properties" className="ref-inline-link">View all properties <span aria-hidden="true">→</span></Link>
        </div>
        <form className="ref-search" action="/properties" method="get" role="search">
          <label htmlFor="ref-property-search"><span aria-hidden="true">⌕</span><input id="ref-property-search" name="q" type="search" placeholder="Search by location, property or asset type" maxLength={120}/></label>
          <button type="submit">Search <span aria-hidden="true">→</span></button>
        </form>
        <div className="ref-property-types">
          {propertyTypes.map((item, index) => <Link key={item.name} href={"/properties?type=" + encodeURIComponent(item.query)} className="ref-property-type"><span className={"ref-property-type__image " + item.image} role="img" aria-label={item.name + " property imagery"} /><span className="ref-property-type__copy"><b>{item.name}</b><small>{item.detail}</small></span><span className="ref-property-type__arrow" aria-hidden="true">→</span></Link>)}
        </div>
        <p className="ref-discovery__note">Property imagery is illustrative. Live inventory and search services are not connected in this preview.</p>
      </section>

      <section className="ref-records" aria-labelledby="ref-records-title">
        <span className="ref-kicker">INFORMATION AND DOCUMENTS</span>
        <h2 id="ref-records-title">See what sits behind an opportunity.</h2>
        <p>Each offering should make its relevant information available for review.</p>
        <div className="ref-records__list">
          <span><i>01</i> Property details</span>
          <span><i>02</i> Contractual terms</span>
          <span><i>03</i> Fees and risks</span>
          <span><i>04</i> Supporting records</span>
        </div>
        <Link href="/trust" className="ref-records__link">How Renxt approaches review <span aria-hidden="true">↗</span></Link>
      </section>

      <section className="ref-feature" aria-labelledby="ref-feature-title">
        <div className="ref-feature__image" role="img" aria-label="Illustrative contemporary residential property in the UAE" />
        <div className="ref-feature__copy">
          <span className="ref-pill">PROPERTY RESEARCH</span>
          <span className="ref-kicker ref-kicker--dark">A CLOSER LOOK</span>
          <h2 id="ref-feature-title">Look beyond the photograph.</h2>
          <p>Location, property details, contractual terms and supporting documents all matter when assessing an opportunity.</p>
          <Link href="/properties" className="ref-button ref-button--green">Explore property details <span aria-hidden="true">→</span></Link>
          <small>Illustrative property photography. Not an active listing.</small>
        </div>
      </section>

      <section className="ref-portal" aria-labelledby="ref-portal-title">
        <div className="ref-portal__device" aria-hidden="true">
          <div className="ref-phone">
            <div className="ref-phone__camera" />
            <div className="ref-phone__brand">R <b>Renxt</b></div>
            <div className="ref-phone__label">INVESTOR SPACE / PREVIEW</div>
            <div className="ref-phone__screen-title">Your records,<br/>in one place.</div>
            <div className="ref-phone__row"><span>Property information</span><b>↗</b></div>
            <div className="ref-phone__row"><span>Agreements and documents</span><b>↗</b></div>
            <div className="ref-phone__row"><span>Transaction records</span><b>↗</b></div>
            <div className="ref-phone__foot">PLATFORM PREVIEW</div>
          </div>
        </div>
        <div className="ref-portal__copy">
          <span className="ref-kicker">THE INVESTOR WORKSPACE</span>
          <h2 id="ref-portal-title">Keep the important records within reach.</h2>
          <p>See how an investor workspace can bring property information, agreements and transaction records together.</p>
          <Link href="/login" className="ref-button ref-button--light">Investor log in <span aria-hidden="true">↗</span></Link>
          <small>Account services shown here are a design preview and are not connected.</small>
        </div>
      </section>
    </main>
  );
}
