import Link from "next/link";

const reviewItems = [
  { number: "01", title: "The property", copy: "Understand the asset, its location and the property information made available for review.", href: "/properties", action: "Explore property information" },
  { number: "02", title: "The contractual interest", copy: "Read what the specific offering says the investment represents. The word “token” alone does not define investor rights.", href: "/investment-model", action: "Understand the investment model" },
  { number: "03", title: "The evidence and risks", copy: "Review supporting information, costs, limitations and risk disclosures before considering an opportunity.", href: "/trust", action: "Review the information framework" },
];

const processSteps = [
  ["01", "Property submission", "An owner or authorised agent provides property information for Renxt review."],
  ["02", "Publication review", "Renxt reviews the submitted information and may request further material."],
  ["03", "Approved publication", "Only listings approved for public display appear in the marketplace."],
  ["04", "Investor review", "Visitors inspect the property information and any approved offering terms and documents."],
];

export function RenxtHomepage() {
  return (
    <div className="renxt-home">
      <section className="renxt-home-hero" aria-labelledby="renxt-home-title">
        <div className="container renxt-home-hero__grid">
          <div className="renxt-home-hero__copy">
            <p className="renxt-home-kicker"><span /> Property investment marketplace · UAE</p>
            <h1 id="renxt-home-title">Property investment, with the details in view.</h1>
            <p className="renxt-home-hero__lead">Explore tokenized-property opportunities and review the asset, contractual interest and available information before deciding what to do next.</p>
            <div className="renxt-home-hero__actions">
              <Link href="/properties" className="renxt-home-button">Explore properties <span aria-hidden="true">↗</span></Link>
              <Link href="/how-it-works" className="renxt-home-text-link">How Renxt works <span aria-hidden="true">→</span></Link>
            </div>
            <p className="renxt-home-hero__note">This website preview is not connected to live inventory or investment services.</p>
          </div>
          <div className="renxt-home-hero__visual" role="img" aria-label="Reserved space for approved Renxt property photography">
            <div className="renxt-home-hero__visual-top"><span>RENXT / PROPERTY VIEW</span><span>01 — 03</span></div>
            <div className="renxt-home-hero__visual-center">
              <span className="renxt-home-hero__visual-index">PROPERTY</span>
              <p>Approved property photography<br />will appear here.</p>
            </div>
            <div className="renxt-home-hero__visual-bottom"><span>Illustrative layout only</span><span>No live listing shown</span></div>
          </div>
        </div>
      </section>
      <nav className="renxt-home-index" aria-label="On this page">
        <div className="container renxt-home-index__inner">
          <span className="renxt-home-index__label">Investor review</span>
          <a href="#property">01 <span>Property</span></a>
          <a href="#interest">02 <span>Interest</span></a>
          <a href="#evidence">03 <span>Evidence</span></a>
          <a href="#process">04 <span>Process</span></a>
        </div>
      </nav>
      <section className="renxt-home-property" id="property" aria-labelledby="renxt-property-title">
        <div className="container renxt-home-property__layout">
          <div className="renxt-home-property__intro">
            <p className="renxt-home-eyebrow">01 / Property discovery</p>
            <h2 id="renxt-property-title">Start with the property.</h2>
          </div>
          <div className="renxt-home-property__body">
            <p className="renxt-home-section-lead">A property opportunity should be understood through the asset itself, not only through a headline or a projected figure.</p>
            <p>Explore the public marketplace to see the information framework. Live property records are not connected in this preview, so no sample listings or invented investment figures are shown.</p>
            <Link className="renxt-home-arrow-link" href="/properties">Go to property discovery <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="container">
          <div className="renxt-home-empty">
            <div className="renxt-home-empty__mark" aria-hidden="true">01</div>
            <div>
              <p className="renxt-home-eyebrow">Marketplace status</p>
              <h3>No approved property opportunities are available in this preview.</h3>
              <p>When approved listings are connected, this space will present the property facts and offering information available for each opportunity.</p>
            </div>
            <Link href="/properties" className="renxt-home-empty__link">View marketplace <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="renxt-home-interest" id="interest" aria-labelledby="renxt-interest-title">
        <div className="container renxt-home-interest__layout">
          <div className="renxt-home-interest__intro">
            <p className="renxt-home-eyebrow">02 / Investment model</p>
            <h2 id="renxt-interest-title">Know what the interest represents.</h2>
            <p>Renxt&apos;s model is contractual. The legal and economic rights attached to a token must be understood from the approved terms for the specific offering.</p>
            <Link className="renxt-home-light-link" href="/investment-model">Read the investment model <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="renxt-home-interest__record" aria-label="Three areas to review for an offering">
            <div><span>01</span><strong>The underlying asset</strong><small>Property identity and available facts</small></div>
            <div><span>02</span><strong>The contractual interest</strong><small>Instrument, parties, rights and limitations</small></div>
            <div><span>03</span><strong>The offering documents</strong><small>Terms, costs, risks and supporting records</small></div>
            <p>Specific rights and terms are not assumed in this website preview.</p>
          </div>
        </div>
      </section>
      <section className="renxt-home-evidence" id="evidence" aria-labelledby="renxt-evidence-title">
        <div className="container">
          <div className="renxt-home-evidence__heading">
            <div>
              <p className="renxt-home-eyebrow">03 / Review before deciding</p>
              <h2 id="renxt-evidence-title">Review the facts, terms and risks.</h2>
            </div>
            <p>Every offering needs its own facts, terms and supporting evidence. Review what is available and note what remains unconfirmed.</p>
          </div>
          <div className="renxt-home-review-list">
            {reviewItems.map((item) => (
              <article className="renxt-home-review-row" key={item.number}>
                <span className="renxt-home-review-row__number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <Link href={item.href} aria-label={item.action}>{item.action} <span aria-hidden="true">↗</span></Link>
              </article>
            ))}
          </div>
          <p className="renxt-home-evidence__disclaimer">No return, income, valuation, ownership, regulatory or exit claim is made here. Refer to the approved documents for each specific offering and the applicable risk disclosures.</p>
        </div>
      </section>

      <section className="renxt-home-process" id="process" aria-labelledby="renxt-process-title">
        <div className="container renxt-home-process__layout">
          <div className="renxt-home-process__intro">
            <p className="renxt-home-eyebrow">04 / How Renxt works</p>
            <h2 id="renxt-process-title">From property submission to investor review.</h2>
            <p>Renxt&apos;s public workflow starts with property information, a review for publication and clear access to the information approved for each listing.</p>
            <Link className="renxt-home-arrow-link" href="/how-it-works">See the process <span aria-hidden="true">↗</span></Link>
          </div>
          <ol className="renxt-home-process-list">
            {processSteps.map(([number, title, copy]) => (
              <li key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{copy}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="renxt-home-owner" aria-labelledby="renxt-owner-title">
        <div className="container renxt-home-owner__inner">
          <div>
            <p className="renxt-home-eyebrow">For property owners and authorised agents</p>
            <h2 id="renxt-owner-title">Have a property to put forward?</h2>
            <p>Submit property information for Renxt review. Submission does not guarantee approval or publication.</p>
          </div>
          <Link href="/list-your-property" className="renxt-home-owner__link">Property submission <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="renxt-home-close" aria-labelledby="renxt-close-title">
        <div className="container renxt-home-close__inner">
          <p className="renxt-home-eyebrow">RENXT</p>
          <h2 id="renxt-close-title">Know the asset.<br />Understand the interest.</h2>
          <p>Begin with the property information and review the details available before considering an opportunity.</p>
          <Link href="/properties" className="renxt-home-button renxt-home-button--light">Explore properties <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </div>
  );
}
