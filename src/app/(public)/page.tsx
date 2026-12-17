import Link from "next/link";
import { ButtonLink, Container, Eyebrow, Notice, SectionTitle } from "@/components/ui";
import { TransactionLookupForm } from "@/components/preview-forms";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <Container className="hero__grid">
          <div className="hero__copy">
            <Eyebrow>Property marketplace</Eyebrow>
            <h1>Know the asset.<br />Understand the interest.</h1>
            <p className="lead">Explore property listings reviewed by Renxt. Read the information provided for each property, understand the next steps and check public transaction records by Transaction ID.</p>
            <div className="button-row">
              <ButtonLink href="/properties">Explore properties</ButtonLink>
              <ButtonLink href="/how-it-works" variant="secondary">How it works</ButtonLink>
            </div>
            <div className="hero__utility">
              <Link className="utility-link" href="/verify-transaction">Verify a transaction ↗</Link>
            </div>
          </div>

          <div className="hero-record" aria-label="Illustrative property record preview, with no live property data">
            <div className="hero-record__head">
              <div>
                <p className="hero-record__title">Property information</p>
                <p className="hero-record__sub">A clearer place to begin</p>
              </div>
              <div className="hero-record__stamp" aria-hidden="true">R</div>
            </div>
            <div className="hero-record__body">
              <div className="hero-record__placeholder">
                <span>Asset record · preview</span>
                <strong>Start with the property, not a promise.</strong>
              </div>
              <div className="hero-record__rows">
                <div className="hero-record__row"><span>Listing status</span><strong>Awaiting connected records</strong></div>
                <div className="hero-record__row"><span>Property details</span><strong>Client data required</strong></div>
                <div className="hero-record__row"><span>Supporting evidence</span><strong>Not connected</strong></div>
                <div className="hero-record__row"><span>Last updated</span><strong>Not available</strong></div>
              </div>
            </div>
            <div className="hero-record__foot"><span>Illustrative interface only</span><span>No live asset data</span></div>
          </div>
        </Container>
      </section>

      <section className="page-section page-section--rule">
        <Container className="two-column">
          <SectionTitle eyebrow="The marketplace" title="Start with the property.">
            <p>Every listing should give you a clear place to begin: the property, its location, the information available and its current status. Open a listing to review the details before deciding whether to continue.</p>
          </SectionTitle>
          <div>
            <Notice title="What appears in the marketplace">
              Only property listings approved for publication by Renxt should appear publicly. Publication approval is not, by itself, a guarantee of title, valuation, investment performance or suitability.
            </Notice>
            <div style={{ marginTop: 22 }}>
              <ButtonLink href="/properties" variant="secondary">Browse properties</ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="page-section page-section--subtle">
        <Container>
          <div className="page-section__top">
            <SectionTitle eyebrow="How it works" title="From submission to public listing.">
              <p>A visible process matters. Each property starts with a submission, moves through Renxt review and appears publicly only after approval for publication.</p>
            </SectionTitle>
            <ButtonLink href="/how-it-works" variant="text">See the full process ↗</ButtonLink>
          </div>
          <div className="card-grid">
            <article className="content-card">
              <span className="content-card__number">01 / SUBMISSION</span>
              <h3>A property is submitted</h3>
              <p>An owner or an agent submits the property information and supporting material.</p>
            </article>
            <article className="content-card">
              <span className="content-card__number">02 / REVIEW</span>
              <h3>Renxt reviews the submission</h3>
              <p>The Renxt team reviews the submission before it can be published.</p>
            </article>
            <article className="content-card">
              <span className="content-card__number">03 / PUBLICATION</span>
              <h3>An approved listing is published</h3>
              <p>Only listings approved by Renxt appear in the public marketplace.</p>
            </article>
          </div>
          <p className="small-copy" style={{ marginTop: 18 }}>Approval for publication is not, by itself, a guarantee of title, valuation, investment performance or suitability.</p>
        </Container>
      </section>

      <section className="page-section page-section--rule">
        <Container className="two-column">
          <div>
            <Eyebrow>Transaction records</Eyebrow>
            <h2>Have a Transaction ID?</h2>
            <p className="lead">Enter the Transaction ID to check the public record and its available status.</p>
            <p className="small-copy">A public record should show only the attributes approved for public display. It is not a substitute for identity, title or investment verification.</p>
          </div>
          <TransactionLookupForm />
        </Container>
      </section>

      <section className="page-section page-section--subtle">
        <Container className="cta-band">
          <div>
            <Eyebrow>For owners and agents</Eyebrow>
            <h2>Have a property to submit?</h2>
            <p>Owners and agents can submit a property for Renxt review. You can track the submission and respond if more information is requested.</p>
          </div>
          <div className="button-row">
            <ButtonLink href="/list-your-property" variant="secondary">List your property</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}