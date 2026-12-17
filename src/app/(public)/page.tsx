import Link from "next/link";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

const reviewPoints = [
  {
    number: "01",
    title: "The property",
    question: "What is the asset, where is it, and what is its current condition and use?",
    detail: "Look for dated property information, photographs, occupancy status and supporting records.",
  },
  {
    number: "02",
    title: "The legal interest",
    question: "Which entity holds the property, and what interest would an investor actually receive?",
    detail: "The instrument, title holder, rights and restrictions should be stated in the relevant documents.",
  },
  {
    number: "03",
    title: "The numbers",
    question: "How are costs, fees and any income figures calculated?",
    detail: "Separate historical results, current figures, assumptions and projections. Check the source and date.",
  },
  {
    number: "04",
    title: "The way out",
    question: "What are the holding, transfer and exit conditions?",
    detail: "Review restrictions, fees, timing and the possibility that a buyer may not be available.",
  },
];

const journey = [
  {
    number: "01",
    title: "A property is submitted",
    copy: "An owner or an agent provides the property details and supporting material for review.",
  },
  {
    number: "02",
    title: "Renxt reviews the submission",
    copy: "The submission goes through the Renxt review process before it can be published.",
  },
  {
    number: "03",
    title: "An approved listing is published",
    copy: "Only properties approved for publication by Renxt should appear in the public marketplace.",
  },
  {
    number: "04",
    title: "You review the available information",
    copy: "Read the property details and the terms made available for that listing before deciding what to do next.",
  },
];

function ArchitectureIllustration() {
  return (
    <svg
      className="home-architecture__drawing"
      viewBox="0 0 640 430"
      role="img"
      aria-labelledby="architecture-title architecture-description"
    >
      <title id="architecture-title">Architectural illustration</title>
      <desc id="architecture-description">
        An abstract line drawing of a residential building, used as a visual illustration rather than a property listing.
      </desc>
      <path d="M42 360H598" stroke="#244B40" strokeWidth="1.5" />
      <path d="M79 360V156L284 70L486 156V360" fill="#D9E3DA" stroke="#244B40" strokeWidth="2" />
      <path d="M79 156L284 70L486 156" fill="none" stroke="#244B40" strokeWidth="2" />
      <path d="M108 168L284 95L458 168" fill="none" stroke="#82958A" strokeWidth="1.2" />
      <rect x="108" y="183" width="352" height="177" fill="#FCFBF7" stroke="#244B40" strokeWidth="1.5" />
      <path d="M108 240H460M108 300H460" stroke="#AAB9AE" strokeWidth="1.2" />
      <path d="M196 183V360M284 183V360M372 183V360" stroke="#AAB9AE" strokeWidth="1.2" />
      <g fill="#D9E3DA" stroke="#244B40" strokeWidth="1.4">
        <rect x="127" y="199" width="47" height="27" />
        <rect x="215" y="199" width="47" height="27" />
        <rect x="303" y="199" width="47" height="27" />
        <rect x="391" y="199" width="47" height="27" />
        <rect x="127" y="258" width="47" height="27" />
        <rect x="215" y="258" width="47" height="27" />
        <rect x="303" y="258" width="47" height="27" />
        <rect x="391" y="258" width="47" height="27" />
      </g>
      <g fill="#244B40">
        <rect x="127" y="316" width="47" height="44" />
        <rect x="391" y="316" width="47" height="44" />
      </g>
      <rect x="247" y="316" width="74" height="44" fill="#82442F" />
      <path d="M284 316V360" stroke="#F5F3EC" strokeWidth="1.2" />
      <path d="M61 360V395M512 360V395" stroke="#82442F" strokeWidth="2" />
      <path d="M41 395H598" stroke="#D7DED6" strokeWidth="1.5" />
      <path d="M524 138L572 118V360H524" fill="#EEF0E9" stroke="#82958A" strokeWidth="1.2" />
      <path d="M541 166H557M541 201H557M541 236H557M541 271H557M541 306H557" stroke="#AAB9AE" strokeWidth="1.2" />
      <path d="M42 128H90M42 128V176" stroke="#82442F" strokeWidth="2" />
      <circle cx="42" cy="128" r="4" fill="#82442F" />
      <path d="M486 88H560V116" fill="none" stroke="#82442F" strokeWidth="1.2" />
    </svg>
  );
}

function DeviceMark({ type }: { type: "web" | "mobile" }) {
  if (type === "web") {
    return (
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <rect x="4" y="6" width="36" height="26" rx="2" />
        <path d="M4 12H40M17 38H27M22 32V38" />
        <circle cx="9" cy="9" r="1" />
        <circle cx="13" cy="9" r="1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true">
      <rect x="12" y="3" width="20" height="38" rx="3" />
      <path d="M19 8H25M20 35H24" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <Container className="home-hero__grid">
          <div className="home-hero__copy">
            <Eyebrow>Property marketplace</Eyebrow>
            <h1>Know the asset.<br />Understand the interest.</h1>
            <p className="home-hero__intro">
              Explore property listings reviewed for publication by Renxt. Examine the information available for each property and the terms that matter before you consider an investment.
            </p>
            <div className="button-row home-hero__actions">
              <ButtonLink href="/properties">Explore properties</ButtonLink>
              <ButtonLink href="/how-it-works" variant="secondary">How Renxt works</ButtonLink>
            </div>
            <div className="home-hero__links">
              <Link href="/verify-transaction">Check a Transaction ID <span aria-hidden="true">↗</span></Link>
              <span>Web application and mobile app</span>
            </div>
          </div>

          <div className="home-architecture">
            <div className="home-architecture__topline">
              <span>RENXT / PROPERTY REVIEW</span>
              <span>ILLUSTRATIVE VIEW</span>
            </div>
            <ArchitectureIllustration />
            <div className="home-architecture__caption">
              <div>
                <strong>Look beyond the headline.</strong>
                <span>Start with the property and the information behind it.</span>
              </div>
              <span className="home-architecture__index">01 — 04</span>
            </div>
            <div className="home-architecture__foot">
              <span>Architectural illustration</span>
              <span>Not a live property listing</span>
            </div>
          </div>
        </Container>
      </section>

      <section className="home-review page-section">
        <Container>
          <div className="home-section-heading">
            <div>
              <Eyebrow>Before you decide</Eyebrow>
              <h2>Four parts of the decision deserve a closer look.</h2>
            </div>
            <p>
              An investment page should do more than present a property photo and a headline number. These are the details to look for and understand.
            </p>
          </div>

          <div className="home-review__list">
            {reviewPoints.map((point) => (
              <article className="home-review__row" key={point.number}>
                <span className="home-review__number">{point.number}</span>
                <div className="home-review__main">
                  <h3>{point.title}</h3>
                  <p>{point.question}</p>
                </div>
                <p className="home-review__detail">{point.detail}</p>
              </article>
            ))}
          </div>
          <div className="home-review__note">
            <span className="home-review__note-mark" aria-hidden="true">i</span>
            <p>
              The legal structure, fees, income terms and exit conditions depend on the specific property and its approved documents. Review the source and date of each important figure.
            </p>
          </div>
        </Container>
      </section>

      <section className="home-marketplace page-section">
        <Container className="home-marketplace__grid">
          <div className="home-marketplace__intro">
            <Eyebrow>The Renxt marketplace</Eyebrow>
            <h2>A clear route from property submission to public listing.</h2>
            <p>
              Each property follows a review and publication process. A submitted property does not appear in the marketplace automatically.
            </p>
            <ButtonLink href="/how-it-works" variant="secondary">See the full process</ButtonLink>
          </div>
          <div className="home-journey">
            {journey.map((step) => (
              <article className="home-journey__step" key={step.number}>
                <span className="home-journey__number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </div>
              </article>
            ))}
            <p className="home-journey__caveat">
              Approval for publication is not a guarantee of title, valuation, legal compliance, investment performance or suitability.
            </p>
          </div>
        </Container>
      </section>

      <section className="home-access page-section">
        <Container>
          <div className="home-access__heading">
            <div>
              <Eyebrow>Platform access</Eyebrow>
              <h2>Use Renxt on web or mobile.</h2>
            </div>
            <p>
              Renxt is available through a web application and a mobile app. Choose the access route that works for you.
            </p>
          </div>
          <div className="home-access__options">
            <article className="home-access__option home-access__option--web">
              <div className="home-access__icon"><DeviceMark type="web" /></div>
              <div className="home-access__content">
                <span className="home-access__label">01 / WEB APPLICATION</span>
                <h3>Continue on the web.</h3>
                <p>Open the Renxt web sign-in. Account access is shown as a preview here; authentication is not connected.</p>
                <Link href="/login" className="home-access__link">View web sign-in <span aria-hidden="true">↗</span></Link>
              </div>
              <div className="home-access__visual home-access__visual--web" aria-hidden="true">
                <div className="home-access__browser">
                  <span /><span /><span />
                  <div className="home-access__browser-body">
                    <i /><i /><i />
                    <b />
                  </div>
                </div>
              </div>
            </article>
            <article className="home-access__option home-access__option--mobile">
              <div className="home-access__icon"><DeviceMark type="mobile" /></div>
              <div className="home-access__content">
                <span className="home-access__label">02 / MOBILE APP</span>
                <h3>Use the Renxt mobile app.</h3>
                <p>Get the official app download and device information from the Renxt team. Store links have not been added to this preview.</p>
                <Link href="/contact" className="home-access__link">Ask about the mobile app <span aria-hidden="true">↗</span></Link>
              </div>
              <div className="home-access__visual home-access__visual--mobile" aria-hidden="true">
                <div className="home-access__phone">
                  <span />
                  <div className="home-access__phone-mark" />
                  <i /><i /><i />
                </div>
              </div>
            </article>
          </div>
          <p className="home-access__caption">The device illustrations are decorative and do not represent screenshots of the live applications.</p>
        </Container>
      </section>

      <section className="home-record page-section">
        <Container className="home-record__inner">
          <div>
            <Eyebrow>Transaction records</Eyebrow>
            <h2>Have a Transaction ID?</h2>
            <p>Check the public information and status associated with a Transaction ID, where an authoritative record is available.</p>
          </div>
          <div className="home-record__action">
            <ButtonLink href="/verify-transaction" variant="secondary">Check a transaction</ButtonLink>
            <span>A public record does not, by itself, prove identity, title, ownership or settlement.</span>
          </div>
        </Container>
      </section>

      <section className="home-trust page-section">
        <Container className="home-trust__grid">
          <div>
            <Eyebrow>What review means</Eyebrow>
            <h2>Know what a status confirms—and what it does not.</h2>
          </div>
          <div className="home-trust__copy">
            <p>
              A listing marked as approved for publication has passed Renxt’s publication review. That status should not be read as a guarantee of title, valuation, legal compliance, future income or investment suitability.
            </p>
            <Link href="/trust" className="home-trust__link">Read how listing and transaction records work <span aria-hidden="true">↗</span></Link>
          </div>
        </Container>
      </section>

      <section className="home-owner page-section">
        <Container className="home-owner__inner">
          <div>
            <Eyebrow>For property owners and agents</Eyebrow>
            <h2>Have a property to put forward?</h2>
            <p>Start a property submission for Renxt review. Publication follows the review process; submitting a property does not guarantee that it will be listed.</p>
          </div>
          <ButtonLink href="/list-your-property" variant="secondary">Submit a property</ButtonLink>
        </Container>
      </section>
    </>
  );
}
