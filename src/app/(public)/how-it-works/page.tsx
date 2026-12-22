import Link from "next/link";
import { ButtonLink, Container, Eyebrow, Notice, PageIntro } from "@/components/ui";

const stages = [
  ["01", "Submit property information", "An owner or authorised agent provides property information and supporting material for Renxt to review."],
  ["02", "Renxt reviews the submission", "Renxt reviews the information supplied. Further information or changes may be requested before a decision is made."],
  ["03", "Approved listings are published", "Only listings approved for public publication appear in the marketplace. A submission does not guarantee acceptance."],
  ["04", "Investors review the opportunity", "Visitors inspect the property information and any approved offering terms and documents made available for that listing."],
];

export const metadata = { title: "How It Works | Renxt", description: "Understand the Renxt property submission, review, publication and investor discovery process." };

export default function HowItWorksPage() {
  return <Container className="page-main">
    <PageIntro eyebrow="How it works" title="From property submission to investor review."><p>Renxt provides a public marketplace for reviewing property opportunities. Every listing shown publicly must first pass Renxt's publication review.</p><div className="button-row page-intro__actions"><ButtonLink href="/properties">Explore properties</ButtonLink><ButtonLink href="/investment-model" variant="secondary">Understand the model</ButtonLink></div></PageIntro>
    <section className="page-section page-section--rule"><ol className="step-list">{stages.map(([number,title,body])=><li className="step-row" key={number}><span className="step-row__number">{number}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol><Notice tone="warning" title="What publication approval means">Approval means the listing may appear in the public marketplace. It is not, by itself, a guarantee of title, valuation, legal compliance, investment performance or suitability.</Notice></section>
    <section className="page-section page-section--subtle"><div className="two-column"><div><Eyebrow>For investors</Eyebrow><h2>Review the details before deciding.</h2></div><div><p>Read the property information, contractual interest, financial terms, risks and supporting evidence for each specific opportunity. The final investment process and eligibility rules are not connected in this preview.</p><Link className="inline-action" href="/trust">Understand publication review ↗</Link></div></div></section>
  </Container>;
}
