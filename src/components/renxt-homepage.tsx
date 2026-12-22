"use client";

import Image from "next/image";
import Link from "next/link";

const journey = [
  { number: "01", title: "Browse", copy: "Explore property listings published in the Renxt marketplace." },
  { number: "02", title: "Review", copy: "Look through the property information and supporting material provided with the listing." },
  { number: "03", title: "Understand", copy: "Read the contractual interest, costs, limitations and risks set out for the specific opportunity." },
  { number: "04", title: "Decide", copy: "Take the next step only when the available information and terms are clear to you." },
];

const reviewPoints = [
  { number: "01", title: "The property", copy: "Property identity, location, type, condition and the supporting information made available for review." },
  { number: "02", title: "The contractual interest", copy: "The instrument, parties, rights and obligations described in the documents for the specific opportunity." },
  { number: "03", title: "The terms and risks", copy: "Applicable costs, distribution terms, restrictions, exit conditions and material risks." },
];

const faqs = [
  {
    question: "What is Renxt?",
    answer: "Renxt is a property marketplace. Property owners and authorised agents can submit property information for review. Visitors can explore listings approved for publication and review the information made available for each opportunity.",
  },
  {
    question: "Does a published listing mean the property or investment is legally verified?",
    answer: "No. Renxt publication approval is a decision about whether a listing may appear in the marketplace. It is not a title guarantee, legal opinion, investment recommendation or confirmation of suitability.",
  },
  {
    question: "Does a token automatically mean I own part of a property?",
    answer: "No. A token label alone does not establish property ownership or investor rights. The legal and economic interest depends on the contractual instrument and the approved documents for the specific opportunity.",
  },
  {
    question: "Can I invest through the marketplace today?",
    answer: "There are currently no approved property opportunities published in this website. The marketplace will display an opportunity only when it has been approved for publication.",
  },
];

export function RenxtHomepage() {
  return (
    <div className="renxt-home renxt-stake-home">
      <section className="stake-hero" aria-labelledby="renxt-home-title">
        <div className="container">
          <div className="stake-hero__copy">
            <p className="stake-eyebrow"><span /> RENXT · PROPERTY MARKETPLACE</p>
            <h1 id="renxt-home-title">Know the asset.<br /><em>Understand the interest.</em></h1>
            <p className="stake-hero__lead">Explore property listings and review the information behind each opportunity — starting with the property, its contractual interest and the documents available to you.</p>
            <div className="stake-hero__actions">
              <Link href="/properties" className="stake-button">Explore properties <span aria-hidden="true">↗</span></Link>
              <Link href="/how-it-works" className="stake-text-link">How it works <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="stake-hero__visual">
            <div className="stake-hero__image-wrap">
              <Image
                src="https://images.unsplash.com/photo-1726533765305-4ed7738da1e9?auto=format&fit=crop&w=1600&q=85" unoptimized
                alt="Contemporary residential buildings along a landscaped street in Dubai"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 58vw"
                className="stake-hero__image"
              />
              <span className="stake-hero__image-caption">Illustrative architecture · Not a Renxt property listing</span>
            </div>
            <aside className="stake-hero__record" aria-label="Information to review for each opportunity">
              <div className="stake-hero__record-head">
                <span className="stake-hero__record-mark" aria-hidden="true">R</span>
                <span><small>THE RENXT APPROACH</small><strong>Look beyond the headline.</strong></span>
              </div>
              <div className="stake-hero__record-row"><span>01</span><strong>Property information</strong><b>↗</b></div>
              <div className="stake-hero__record-row"><span>02</span><strong>Contractual interest</strong><b>↗</b></div>
              <div className="stake-hero__record-row"><span>03</span><strong>Terms and supporting documents</strong><b>↗</b></div>
            </aside>
          </div>
        </div>
        <div className="container stake-hero__bottom">
          <span>PROPERTY FIRST</span><i />
          <span>TERMS IN VIEW</span><i />
          <span>INFORMED DECISIONS</span>
        </div>
      </section>

      <section className="stake-journey" aria-labelledby="stake-journey-title">
        <div className="container">
          <div className="stake-section-heading stake-section-heading--split">
            <div><p className="stake-eyebrow">HOW RENXT WORKS</p><h2 id="stake-journey-title">A clearer way to<br /><em>review an opportunity.</em></h2></div>
            <p>Each step is about understanding what is published — not assuming an investment outcome. Review the property, read the terms and decide what makes sense for you.</p>
          </div>
          <ol className="stake-journey__grid">
            {journey.map((step) => (
              <li key={step.number} className="stake-journey__step">
                <span className="stake-journey__number">{step.number}</span>
                <div><h3>{step.title}</h3><p>{step.copy}</p></div>
                <span className="stake-journey__arrow" aria-hidden="true">↗</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="stake-discovery" aria-labelledby="stake-discovery-title">
        <div className="container stake-discovery__layout">
          <div className="stake-discovery__image">
            <Image src="https://images.unsplash.com/photo-1788129114534-703903c7fef0?auto=format&fit=crop&w=1100&q=82" unoptimized alt="Contemporary residential building facade in Dubai" fill sizes="(max-width: 900px) 100vw, 50vw" />
            <span>Illustrative architecture · Not a Renxt property listing</span>
          </div>
          <div className="stake-discovery__content">
            <p className="stake-eyebrow">PROPERTY DISCOVERY</p>
            <h2 id="stake-discovery-title">Start with the<br /><em>property itself.</em></h2>
            <p>Property information should be the starting point. Review what is known about the asset before considering the contractual interest attached to an opportunity.</p>
            <div className="stake-availability">
              <span className="stake-availability__label"><i /> MARKETPLACE STATUS</span>
              <strong>No approved property opportunities are currently published.</strong>
              <p>When an opportunity is approved for publication, its available property information and supporting material will appear here.</p>
              <Link href="/properties">Visit the property marketplace <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="stake-anatomy" aria-labelledby="stake-anatomy-title">
        <div className="container">
          <div className="stake-section-heading stake-section-heading--center">
            <p className="stake-eyebrow">THE PROPERTY ANATOMY</p>
            <h2 id="stake-anatomy-title">Two things to understand.<br /><em>One informed decision.</em></h2>
            <p>The physical property and the contractual interest are related, but they are not the same thing. Review them separately.</p>
          </div>
          <div className="stake-anatomy__visual">
            <div className="stake-anatomy__photo">
              <Image src="https://images.unsplash.com/photo-1743790490997-c795ac6e1d4a?auto=format&fit=crop&w=1100&q=82" unoptimized alt="Landscaped courtyard surrounded by contemporary residential architecture" fill sizes="(max-width: 900px) 100vw, 55vw" />
              <span>Illustrative architecture</span>
            </div>
            <div className="stake-anatomy__details">
              <article className="stake-anatomy__item">
                <span>01 / THE PHYSICAL ASSET</span>
                <h3>The property</h3>
                <p>Understand the asset being presented: its identity, location, characteristics and the evidence supplied with the listing.</p>
                <Link href="/properties">Explore property information <b aria-hidden="true">↗</b></Link>
              </article>
              <article className="stake-anatomy__item">
                <span>02 / THE LEGAL INSTRUMENT</span>
                <h3>The contractual interest</h3>
                <p>Understand what the investor interest represents, who the parties are and which rights and obligations the documents describe.</p>
                <Link href="/investment-model">Understand the investment model <b aria-hidden="true">↗</b></Link>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="stake-review" aria-labelledby="stake-review-title">
        <div className="container">
          <div className="stake-section-heading stake-section-heading--split">
            <div><p className="stake-eyebrow">BEFORE YOU DECIDE</p><h2 id="stake-review-title">The details that<br /><em>deserve your attention.</em></h2></div>
            <p>Look for clear answers in the information and approved documents for each opportunity. If a detail is not available, do not assume it.</p>
          </div>
          <div className="stake-review__list">
            {reviewPoints.map((point) => (
              <article className="stake-review__row" key={point.number}>
                <span>{point.number}</span><h3>{point.title}</h3><p>{point.copy}</p>
                <span className="stake-review__arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
          <div className="stake-review__terms">
            <div><span>FINANCIAL TERMS</span><h3>Fees and distributions</h3><p>Review the applicable fees, deductions and any distribution terms stated for the specific offering. No rate or payment frequency is assumed here.</p></div>
            <div><span>EXIT CONDITIONS</span><h3>Transfer and liquidity</h3><p>Check whether transfer or exit is permitted, what restrictions apply and whether any exit route is actually available.</p></div>
            <div><span>RISK DISCLOSURE</span><h3>Risks and limitations</h3><p>Understand that property and investment values can change, and that an investment may not be suitable for every person.</p></div>
          </div>
        </div>
      </section>

      <section className="stake-trust" aria-labelledby="stake-trust-title">
        <div className="container stake-trust__layout">
          <div className="stake-trust__intro">
            <p className="stake-eyebrow">CLARITY BEFORE COMMITMENT</p>
            <h2 id="stake-trust-title">A listing decision<br /><em>is not a promise.</em></h2>
            <p>Renxt reviews submissions before they are published. That publication decision should never be confused with a title guarantee, legal opinion, investment recommendation or promise of performance.</p>
            <Link href="/trust" className="stake-trust__link">Understand review and disclosure <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="stake-trust__points">
            <div><span>01</span><p><strong>Publication status</strong>Only listings approved for public display appear in the marketplace.</p></div>
            <div><span>02</span><p><strong>Information scope</strong>Property facts and supporting material are presented with the source information available for each listing.</p></div>
            <div><span>03</span><p><strong>Investor responsibility</strong>Review the contractual documents and risk information before taking a consequential step.</p></div>
          </div>
        </div>
      </section>

      <section className="stake-faq" aria-labelledby="stake-faq-title">
        <div className="container stake-faq__layout">
          <div><p className="stake-eyebrow">QUESTIONS, ANSWERED</p><h2 id="stake-faq-title">Understand before<br /><em>you move forward.</em></h2><p>Find more detail in the public guidance and supporting pages.</p><Link href="/faqs">Visit all FAQs <span aria-hidden="true">↗</span></Link></div>
          <div className="stake-faq__list">
            {faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}
          </div>
        </div>
      </section>

      <section className="stake-owner">
        <div className="container stake-owner__inner">
          <div><p className="stake-eyebrow">FOR PROPERTY OWNERS & AUTHORISED AGENTS</p><h2>Have a property to put forward?</h2><p>Submit property information for Renxt review. Submission does not guarantee approval or publication.</p></div>
          <Link href="/list-your-property" className="stake-button stake-button--light">Property submission <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="stake-close">
        <div className="container stake-close__inner">
          <p className="stake-eyebrow">RENXT · PROPERTY MARKETPLACE</p>
          <h2>Know the asset.<br /><em>Understand the interest.</em></h2>
          <p>Start with the property information. Read the terms. Make your decision with care.</p>
          <Link href="/properties" className="stake-button">Explore properties <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </div>
  );
}
