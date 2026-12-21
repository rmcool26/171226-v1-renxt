import Link from "next/link";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { TransactionLookupForm } from "@/components/preview-forms";
import { PropertyDiscovery } from "@/components/property-discovery";

const reviewItems = [
  { number: "01", title: "The property", copy: "Understand the asset, its location, use and the information supplied with the listing.", mark: "⌂" },
  { number: "02", title: "The contractual interest", copy: "Read what the agreement says you may receive, and the conditions attached to it.", mark: "§" },
  { number: "03", title: "The documents", copy: "Review the available agreements, supporting records and their dates.", mark: "▤" },
  { number: "04", title: "Costs and fees", copy: "Look for the costs, deductions and charges that apply to the specific opportunity.", mark: "＋" },
  { number: "05", title: "Risks and restrictions", copy: "Consider the risks, eligibility rules, holding conditions and limits on exit or transfer.", mark: "↗" },
  { number: "06", title: "The transaction record", copy: "Understand what a public Transaction ID can show—and what it cannot prove.", mark: "⌕" },
] as const;

const journey = [
  { number: "01", title: "Explore", copy: "Browse property categories and open the information available for each published listing." },
  { number: "02", title: "Understand", copy: "Review the asset, contractual interest, documents, costs, risks and relevant conditions." },
  { number: "03", title: "Make an informed decision", copy: "Use the available information and independent advice to decide whether to take a next step." },
] as const;

const questions = [
  {
    question: "What does a Renxt token represent?",
    answer: "Renxt is working with a contractual-interest model. The exact rights attached to a token—including any income entitlement, obligations, restrictions and exit terms—must be set out in the relevant approved investment agreement. A token should not be assumed to represent direct registered ownership of the property.",
  },
  {
    question: "Does a token mean I directly own part of the property?",
    answer: "Not necessarily. Under the working Renxt model, the token is associated with a contractual investment interest. The relevant agreement and legal structure determine the rights; do not assume direct title or a registered ownership share.",
  },
  {
    question: "Are property listings and investment services live?",
    answer: "This website is a frontend preview. Live property inventory, investment onboarding, payment, token allocation and account services are not connected in this preview.",
  },
  {
    question: "What does Renxt approval of a listing mean?",
    answer: "It means the listing has been approved for publication by Renxt. It is not, by itself, a guarantee of title, legal compliance, valuation, investment performance or suitability.",
  },
  {
    question: "Can I check a Transaction ID?",
    answer: "The public lookup interface is shown as a preview, but it is not connected to a live transaction-record service. A Transaction ID alone does not prove identity, title, ownership or payment settlement.",
  },
] as const;

function SectionIntro({ number, eyebrow, title, copy, id, dark = false }: {
  number: string; eyebrow: string; title: string; copy: string; id?: string; dark?: boolean;
}) {
  return (
    <div className={dark ? "investor-section-intro investor-section-intro--dark" : "investor-section-intro"}>
      <div className="investor-section-intro__eyebrow"><span>{number}</span><Eyebrow>{eyebrow}</Eyebrow></div>
      <h2 id={id}>{title}</h2>
      <p>{copy}</p>
    </div>
  );
}

function ContractMap() {
  return (
    <div className="contract-map" role="group" aria-label="Illustrative relationship between a property, a contractual agreement and a digital token">
      <div className="contract-map__property">
        <span className="contract-map__icon">⌂</span>
        <span className="contract-map__label">THE ASSET</span>
        <strong>Property</strong>
        <small>Underlying real estate</small>
      </div>
      <div className="contract-map__connector"><span>described by</span><i /></div>
      <div className="contract-map__agreement">
        <span className="contract-map__icon">§</span>
        <span className="contract-map__label">THE AGREEMENT</span>
        <strong>Contractual terms</strong>
        <small>Defines the investor&apos;s rights and obligations</small>
      </div>
      <div className="contract-map__connector"><span>recorded as</span><i /></div>
      <div className="contract-map__token">
        <span className="contract-map__icon">◈</span>
        <span className="contract-map__label">THE DIGITAL RECORD</span>
        <strong>Token</strong>
        <small>Associated with the contractual interest</small>
      </div>
      <p className="contract-map__note">Conceptual illustration only. The agreement and applicable legal structure—not the token in isolation—determine the rights.</p>
    </div>
  );
}

export function HomepageContent() {
  return (
    <>
      <section className="investor-advantage page-section" aria-labelledby="investor-advantage-title">
        <Container>
          <div className="investor-advantage__heading">
            <SectionIntro number="01" id="investor-advantage-title" eyebrow="A clearer way to explore" title="Your property research, with the important details in view." copy="A property opportunity is more than a photograph or a headline. Know what to look for before you make a decision."/>
            <div className="investor-advantage__aside"><span className="investor-advantage__aside-mark">R.</span><p>Know the asset.<br/>Understand the interest.</p><small>THE RENXT APPROACH</small></div>
          </div>
          <div className="investor-review-grid" id="understand">
            {reviewItems.map((item) => (
              <article className="investor-review-card" key={item.number}>
                <div className="investor-review-card__top"><span>{item.number}</span><i aria-hidden="true">{item.mark}</i></div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <PropertyDiscovery />

      <section className="investor-structure page-section" aria-labelledby="investor-structure-title">
        <Container>
          <div className="investor-structure__layout">
            <div className="investor-structure__copy">
              <SectionIntro number="03" id="investor-structure-title" eyebrow="Understand the interest" title="A property is the asset. The agreement defines the interest." copy="Renxt&apos;s working model is contractual. Before considering an opportunity, understand the relationship between the underlying property, the agreement and the digital token."/>
              <Link className="investor-inline-link" href="/risk-disclosure">Review investment risks <span aria-hidden="true">↗</span></Link>
            </div>
            <ContractMap />
          </div>
        </Container>
      </section>

      <section className="investor-journey page-section" id="how-it-works" aria-labelledby="investor-journey-title">
        <Container>
          <div className="investor-journey__heading">
            <SectionIntro number="04" id="investor-journey-title" eyebrow="The investor journey" title="Explore first. Understand before you decide." copy="A considered process starts with the property information and the terms attached to the specific opportunity."/>
          </div>
          <ol className="investor-journey__steps">
            {journey.map((step) => (
              <li className="investor-journey-step" key={step.number}>
                <span className="investor-journey-step__number">{step.number}</span>
                <div className="investor-journey-step__line" aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
          <div className="investor-journey__foot"><span>Review the documents and consider independent advice before making an investment decision.</span><Link href="/how-it-works">See how Renxt works <span aria-hidden="true">↗</span></Link></div>
        </Container>
      </section>

      <section className="investor-record page-section" id="verify-transaction" aria-labelledby="investor-record-title">
        <Container>
          <div className="investor-record__panel">
            <div className="investor-record__copy">
              <Eyebrow>Transaction records</Eyebrow>
              <h2 id="investor-record-title">Have a Transaction ID?</h2>
              <p>Use the public lookup interface to find the transaction record associated with an ID.</p>
              <span className="investor-record__note">Preview only · Live record lookup is not connected</span>
            </div>
            <div className="investor-record__form"><TransactionLookupForm/><p>A public record does not, by itself, prove identity, title, ownership or payment settlement.</p></div>
            <div className="investor-record__watermark" aria-hidden="true">R.</div>
          </div>
        </Container>
      </section>

      <section className="investor-faq page-section" aria-labelledby="investor-faq-title">
        <Container>
          <div className="investor-faq__layout">
            <div className="investor-faq__intro">
              <Eyebrow>Questions before you explore</Eyebrow>
              <h2 id="investor-faq-title">Good decisions start with clear answers.</h2>
              <p>Read the key points about property listings, contractual interests and the limits of this preview.</p>
              <Link className="investor-inline-link" href="/faqs">Visit all FAQs <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="investor-faq__list">
              {questions.map((item) => (
                <details className="investor-faq-item" key={item.question}>
                  <summary>{item.question}<span aria-hidden="true">+</span></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="investor-closing">
        <Container className="investor-closing__inner">
          <div><Eyebrow>Start with the asset</Eyebrow><h2>Explore property.<br/><em>Read the interest.</em></h2></div>
          <div className="investor-closing__action"><p>Take a closer look at the information available before deciding what comes next.</p><ButtonLink href="/properties">Explore properties</ButtonLink></div>
        </Container>
      </section>
      <section className="investor-owner-note" aria-label="For property owners and agents"><Container><span>Are you a property owner or agent?</span><Link href="/list-your-property">Find out how to submit a property <span aria-hidden="true">↗</span></Link></Container></section>
    </>
  );
}
