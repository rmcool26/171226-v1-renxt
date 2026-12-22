import Link from "next/link";
import { ButtonLink, Container, Eyebrow, Notice, SectionTitle } from "@/components/ui";
import { PropertyDiscovery } from "@/components/property-discovery";

const reviewAreas = [
  { number: "01", title: "The property", copy: "Location, asset type, key facts and the source of the information." },
  { number: "02", title: "The investment interest", copy: "The instrument, parties, rights and restrictions for the specific offer." },
  { number: "03", title: "The financial terms", copy: "Unit price, fees, costs and any performance figures with their basis and date." },
  { number: "04", title: "Documents and risks", copy: "Supporting evidence, material risks, holding conditions and exit terms." },
] as const;

const processSteps = [
  { number: "01", title: "Property submitted", copy: "An owner or authorised agent provides property information and supporting material." },
  { number: "02", title: "Renxt review", copy: "Renxt reviews the submission and may request additional information or changes." },
  { number: "03", title: "Approved for publication", copy: "Only listings approved for public publication appear in the marketplace." },
  { number: "04", title: "Investor review", copy: "Visitors inspect the property information and any approved offer details made available." },
] as const;

const investorBenefits = [
  { number: "01", title: "Property-led discovery", copy: "Start with the asset, its location and the information supplied for review." },
  { number: "02", title: "Understand the interest", copy: "See the contractual and financial information relevant to each offering." },
  { number: "03", title: "Evidence in context", copy: "Review supporting documents, sources, dates and important limitations." },
];

const questions = [
  { question: "What does approved for publication mean?", answer: "It means Renxt has approved the listing to appear in the public marketplace. It is not, by itself, a guarantee of title, valuation, legal compliance, investment performance or suitability." },
  { question: "What should I review before considering a property?", answer: "Review the property information, the legal interest being offered, costs and fees, risks, restrictions and supporting documents. Check the source and date of important figures, and seek independent advice where appropriate." },
  { question: "Does a token mean direct ownership of the property?", answer: "The legal and economic meaning of a token depends on the specific contractual structure and approved offering documents. Renxt's final instrument, parties and investor rights must be confirmed before definitive wording can be published." },
  { question: "Can I invest through this website preview?", answer: "No. Property inventory, offering terms, eligibility, payment and investment execution are not connected in this preview. It is for reviewing the public website experience only." },
];

function SectionMarker({ number }: { number: string }) {
  return <div className="home-section-marker" aria-hidden="true"><span>{number}</span><i /></div>;
}

function ArchitectureStack() {
  return (
    <div className="home-anatomy-visual" role="img" aria-label="Illustrative architectural study and property plan. Not a Renxt listing.">
      <div className="home-anatomy-visual__sheet home-anatomy-visual__sheet--back" />
      <div className="home-anatomy-visual__sheet home-anatomy-visual__sheet--middle">
        <svg viewBox="0 0 320 240" aria-hidden="true">
          <path d="M35 35h250v170H35zM35 85h250M110 35v170M210 35v170M35 145h250" />
          <path d="M48 48h48v26H48zM124 98h72v36h-72zM224 48h48v26h-48zM48 158h48v34H48zM224 158h48v34h-48z" />
        </svg>
      </div>
      <div className="home-anatomy-visual__photo"><span>Illustrative property view</span></div>
      <div className="home-anatomy-visual__caption">PROPERTY / INTEREST / EVIDENCE</div>
    </div>
  );
}

export function HomepageContent() {
  return (
    <>
      <PropertyDiscovery />

      <section className="home-value page-section" aria-labelledby="home-value-title">
        <Container>
          <div className="home-value__heading">
            <div><SectionMarker number="02" /><Eyebrow>Built around the investor's review</Eyebrow><h2 id="home-value-title">Start with the property. Understand the offer.</h2></div>
            <p>Renxt brings property information and the details of a property-linked investment opportunity into one place for review.</p>
          </div>
          <div className="home-value__list">
            {investorBenefits.map((item) => <article className="home-value__item" key={item.number}><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div></article>)}
          </div>
        </Container>
      </section>

      <section className="home-understanding page-section" id="understand" aria-labelledby="home-understanding-title">
        <Container>
          <div className="home-understanding__grid">
            <div className="home-understanding__intro">
              <SectionMarker number="03" />
              <Eyebrow>Before you decide</Eyebrow>
              <h2 id="home-understanding-title">Know what you are considering.</h2>
              <p>Review the information behind a property opportunity before deciding whether it is right for you.</p>
              <Link className="home-text-link" href="/investment-model">Understand the investment model <span aria-hidden="true">↗</span></Link>
            </div>
            <ArchitectureStack />
            <div className="home-review-list" aria-label="Four areas to review">
              {reviewAreas.map((area) => (
                <article className="home-review-item" key={area.number}>
                  <span className="home-review-item__number">{area.number}</span>
                  <div><h3>{area.title}</h3><p>{area.copy}</p></div>
                </article>
              ))}
            </div>
          </div>
          <p className="home-understanding__note">The legal structure, fees, income terms and exit conditions depend on each offering. Review the approved documents and check the source and date of important information.</p>
        </Container>
      </section>

      <section className="home-opportunities page-section" aria-labelledby="home-opportunities-title">
        <Container>
          <div className="home-opportunities__heading">
            <div><SectionMarker number="04" /><Eyebrow>Property marketplace</Eyebrow><h2 id="home-opportunities-title">Explore available opportunities.</h2></div>
            <Link className="home-text-link" href="/properties">Go to properties <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="home-opportunities__empty">
            <div className="home-opportunities__index">RENXT / MARKETPLACE</div>
            <div><h3>Property listings are being prepared.</h3><p>Approved public property records will appear here when the inventory feed is connected. We will not show sample properties or unverified investment figures as live opportunities.</p><ButtonLink href="/properties" variant="secondary">Visit the marketplace</ButtonLink></div>
          </div>
        </Container>
      </section>

      <section className="home-process page-section" id="how-it-works" aria-labelledby="home-process-title">
        <Container>
          <div className="home-process__heading">
            <div><SectionMarker number="05" /><Eyebrow>The Renxt process</Eyebrow><h2 id="home-process-title">From property review to investor discovery.</h2></div>
            <p>Understand how a property moves through submission, Renxt review and public listing.</p>
          </div>
          <ol className="home-process__steps">
            {processSteps.map((step) => <li className="home-process-step" key={step.number}><span className="home-process-step__number">{step.number}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div></li>)}
          </ol>
          <div className="home-process__note">Approval for publication is not a guarantee of title, valuation, legal compliance, investment performance or suitability.<Link href="/how-it-works">See how it works <span aria-hidden="true">↗</span></Link></div>
        </Container>
      </section>

      <section className="home-trust page-section" aria-labelledby="home-trust-title">
        <Container>
          <div className="home-trust__layout">
            <div><SectionMarker number="06" /><Eyebrow>Trust through transparency</Eyebrow><h2 id="home-trust-title">Clear information. Clear limits.</h2><p>Understand what Renxt's publication review covers, what it does not confirm and where independent evidence matters.</p><Link className="home-text-link" href="/trust">How review works <span aria-hidden="true">↗</span></Link></div>
            <div className="home-trust__points">
              <article><span>01</span><div><h3>Publication review</h3><p>Renxt reviews submitted information before approving a listing for public display.</p></div></article>
              <article><span>02</span><div><h3>Evidence and sources</h3><p>Property facts and financial measures should be supported by relevant sources and dates.</p></div></article>
              <article><span>03</span><div><h3>Know the limits</h3><p>Publication approval is not a guarantee or a substitute for your own due diligence.</p></div></article>
            </div>
          </div>
        </Container>
      </section>

      <section className="home-faq page-section" aria-labelledby="home-faq-title">
        <Container>
          <div className="home-faq__layout">
            <div><SectionMarker number="07" /><Eyebrow>Questions and answers</Eyebrow><h2 id="home-faq-title">What investors ask first.</h2><p>Read the basics about property listings, investment information and the current preview.</p><Link className="home-text-link" href="/faqs">Read all FAQs <span aria-hidden="true">↗</span></Link></div>
            <div className="home-faq__list">{questions.map((item) => <details className="home-faq__item" key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
          </div>
        </Container>
      </section>

      <section className="home-owner-strip" aria-labelledby="home-owner-title">
        <Container><div><Eyebrow>For property owners and agents</Eyebrow><h2 id="home-owner-title">Have a property to put forward?</h2><p>Submit property information for Renxt review. Submission does not guarantee approval or publication.</p></div><ButtonLink href="/list-your-property" variant="secondary">List your property</ButtonLink></Container>
      </section>

      <section className="home-close" aria-labelledby="home-close-title">
        <Container className="home-close__inner">
          <div><Eyebrow>Start exploring</Eyebrow><h2 id="home-close-title">Begin with the property details.</h2></div>
          <p>Explore the marketplace and review the information available before deciding what to do next.</p>
          <div className="home-close__actions"><ButtonLink href="/properties" variant="secondary">Explore properties</ButtonLink><Link href="/how-it-works">How Renxt works <span aria-hidden="true">↗</span></Link></div>
        </Container>
      </section>
    </>
  );
}
