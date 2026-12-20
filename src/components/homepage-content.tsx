import Link from "next/link";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { TransactionLookupForm } from "@/components/preview-forms";
import { PropertyDiscovery } from "@/components/property-discovery";

const reviewAreas = [
  { number: "01", title: "The property", copy: "Identity, location, current use and the condition of the asset.", icon: "property" },
  { number: "02", title: "The legal interest", copy: "Title holder, legal instrument, rights and restrictions.", icon: "legal" },
  { number: "03", title: "The numbers", copy: "Fees, costs and any income figures, with their source and date.", icon: "numbers" },
  { number: "04", title: "Documents and exit", copy: "Supporting records, holding conditions, transfer and exit terms.", icon: "documents" },
] as const;

const processSteps = [
  { number: "01", title: "Submit", copy: "An owner or agent provides property information and supporting material." },
  { number: "02", title: "Review", copy: "Renxt reviews the submission. More information or changes may be requested." },
  { number: "03", title: "Publish", copy: "Only listings approved for publication appear in the marketplace." },
  { number: "04", title: "Explore", copy: "Visitors review the property details and information made available." },
] as const;

const questions = [
  {
    question: "What does approved for publication mean?",
    answer: "It means Renxt has approved the listing to appear in the public marketplace. It is not, by itself, a guarantee of title, valuation, legal compliance, investment performance or suitability.",
  },
  {
    question: "What should I review before considering a property?",
    answer: "Review the property information, the legal interest being offered, costs and fees, risks, restrictions and supporting documents. Check the source and date of important figures, and seek independent advice where appropriate.",
  },
  {
    question: "Does a Transaction ID prove ownership?",
    answer: "No. A Transaction ID is intended to help locate an approved public transaction record. It does not, by itself, prove identity, title, legal ownership, payment settlement or investment outcome.",
  },
  {
    question: "Can an owner or agent submit a property?",
    answer: "Yes. An owner or an authorised agent can start a property submission for Renxt review. Submission does not guarantee approval or publication.",
  },
] as const;

function ReviewIcon({ type }: { type: (typeof reviewAreas)[number]["icon"] }) {
  if (type === "property") {
    return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="m3 14 13-10 13 10v14H3zM11 28V17h10v11" /></svg>;
  }
  if (type === "legal") {
    return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3 28 8v8c0 7-5 11-12 14C9 27 4 23 4 16V8zM11 16l3 3 7-8" /></svg>;
  }
  if (type === "numbers") {
    return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M23.5 5.5 8.5 26.5M10 10a4 4 0 1 0 0-.1M22 22a4 4 0 1 0 0-.1" /></svg>;
  }
  return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 3h12l7 7v19H8zM20 3v8h7M13 17h9M13 22h9" /></svg>;
}

function SectionMarker({ number }: { number: string }) {
  return <div className="home-section-marker" aria-hidden="true"><span>{number}</span><i /></div>;
}

function ArchitectureStack() {
  return (
    <div className="home-anatomy-visual" role="img" aria-label="Illustrative architectural image layered with a property plan. Not a Renxt listing.">
      <div className="home-anatomy-visual__sheet home-anatomy-visual__sheet--back" />
      <div className="home-anatomy-visual__sheet home-anatomy-visual__sheet--middle">
        <svg viewBox="0 0 320 240" aria-hidden="true">
          <path d="M35 35h250v170H35zM35 85h250M110 35v170M210 35v170M35 145h250" />
          <path d="M48 48h48v26H48zM124 98h72v36h-72zM224 48h48v26h-48zM48 158h48v34H48zM224 158h48v34h-48z" />
        </svg>
      </div>
      <div className="home-anatomy-visual__photo"><span>Illustrative property view</span></div>
      <div className="home-anatomy-visual__caption">PROPERTY / INTEREST / DOCUMENTS</div>
    </div>
  );
}

export function HomepageContent() {
  return (
    <>
      <PropertyDiscovery />

      <section className="home-understanding page-section" id="understand" aria-labelledby="home-understanding-title">
        <Container>
          <div className="home-understanding__grid">
            <div className="home-understanding__intro">
              <SectionMarker number="02" />
              <Eyebrow>Before you decide</Eyebrow>
              <h2 id="home-understanding-title">Know what you are considering.</h2>
              <p>
                Go beyond the listing. Review the key information that helps
                you understand the asset, the interest and the terms.
              </p>
              <Link className="home-text-link" href="/trust">
                Understand listing review <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <ArchitectureStack />
            <div className="home-review-list" aria-label="Four areas to review">
              {reviewAreas.map((area) => (
                <article className="home-review-item" key={area.number}>
                  <span className="home-review-item__icon"><ReviewIcon type={area.icon} /></span>
                  <div>
                    <span className="home-review-item__number">{area.number}</span>
                    <h3>{area.title}</h3>
                    <p>{area.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <p className="home-understanding__note">
            The legal structure, fees, income terms and exit conditions depend
            on each property and its approved documents. Check the source and
            date of important information.
          </p>
        </Container>
      </section>

      <section className="home-process page-section" id="how-it-works" aria-labelledby="home-process-title">
        <Container>
          <div className="home-process__heading">
            <div>
              <SectionMarker number="03" />
              <Eyebrow>The Renxt process</Eyebrow>
              <h2 id="home-process-title">How Renxt works.</h2>
            </div>
            <p>
              A simple route from property submission to publication, so
              visitors can review the information made available.
            </p>
          </div>
          <ol className="home-process__steps">
            {processSteps.map((step) => (
              <li className="home-process-step" key={step.number}>
                <span className="home-process-step__number">{step.number}</span>
                <div><h3>{step.title}</h3><p>{step.copy}</p></div>
              </li>
            ))}
          </ol>
          <div className="home-process__note">
            Publication approval is not a guarantee of title, valuation, legal
            compliance, investment performance or suitability.
            <Link href="/how-it-works">See the full process <span aria-hidden="true">↗</span></Link>
          </div>
        </Container>
      </section>

      <section className="home-transaction page-section" id="verify-transaction" aria-labelledby="home-transaction-title">
        <Container className="home-transaction__panel">
          <div className="home-transaction__intro">
            <SectionMarker number="04" />
            <Eyebrow>Transaction records</Eyebrow>
            <h2 id="home-transaction-title">Check a transaction record.</h2>
            <p>
              Have a Transaction ID? Use the public lookup preview to see how
              a record check will work.
            </p>
          </div>
          <div className="home-transaction__lookup">
            <TransactionLookupForm />
            <p className="home-transaction__disclaimer">
              The lookup service is not connected in this preview. No ID is
              sent or verified. A public record does not, by itself, prove
              identity, title, ownership or settlement.
            </p>
            <Link className="home-text-link" href="/trust">
              Read about verification and its limits <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="home-transaction__art" aria-hidden="true" />
        </Container>
      </section>

      <section className="home-pathways page-section" id="choose-your-route" aria-labelledby="home-pathways-title">
        <Container>
          <div className="home-pathways__grid">
            <div className="home-pathways__routes">
              <div className="home-pathways__heading">
                <SectionMarker number="05" />
                <Eyebrow>Choose your route</Eyebrow>
                <h2 id="home-pathways-title">Where would you like to start?</h2>
              </div>
              <div className="home-route-cards">
                <article className="home-route-card home-route-card--investor">
                  <div className="home-route-card__image" role="img" aria-label="Illustrative contemporary commercial architecture" />
                  <div className="home-route-card__body">
                    <span>For investors</span>
                    <h3>Start with the property.</h3>
                    <p>Explore published properties and review the information available for each listing.</p>
                    <ButtonLink href="/properties" variant="text">Explore properties</ButtonLink>
                  </div>
                </article>
                <article className="home-route-card home-route-card--owner">
                  <div className="home-route-card__image" role="img" aria-label="Illustrative timber and concrete residential architecture" />
                  <div className="home-route-card__body">
                    <span>For owners and agents</span>
                    <h3>Put a property forward.</h3>
                    <p>Submit property information for Renxt review. Publication follows the review process.</p>
                    <ButtonLink href="/list-your-property" variant="text">List your property</ButtonLink>
                  </div>
                </article>
              </div>
              <p className="home-pathways__note">
                A property submission does not guarantee approval or publication.
              </p>
            </div>

            <aside className="home-faq" aria-labelledby="home-faq-title">
              <div className="home-faq__heading">
                <Eyebrow>Help and information</Eyebrow>
                <h2 id="home-faq-title">Questions, answered.</h2>
              </div>
              <div className="home-faq__list">
                {questions.map((item) => (
                  <details className="home-faq__item" key={item.question}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
              <Link className="home-text-link" href="/faqs">
                View all frequently asked questions <span aria-hidden="true">↗</span>
              </Link>
            </aside>
          </div>
        </Container>
      </section>

      <section className="home-close" aria-labelledby="home-close-title">
        <Container className="home-close__inner">
          <div>
            <Eyebrow>Start here</Eyebrow>
            <h2 id="home-close-title">Start with the information.</h2>
          </div>
          <p>Explore property listings and review the details available before deciding what to do next.</p>
          <div className="home-close__actions">
            <ButtonLink href="/properties" variant="secondary">Explore properties</ButtonLink>
            <Link href="/how-it-works">How Renxt works <span aria-hidden="true">↗</span></Link>
          </div>
        </Container>
      </section>
    </>
  );
}
