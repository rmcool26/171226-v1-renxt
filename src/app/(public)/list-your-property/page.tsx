import Link from "next/link";
import { Container, Notice, PageIntro, SectionTitle } from "@/components/ui";

export const metadata = { title: "List Your Property | Renxt", description: "Find out how owners and authorised agents can submit property information for Renxt review." };

const requirements = ["Property identity and location", "Ownership or authority-to-submit information", "Property facts and current use or status", "Valuation information and supporting reports, if available", "Legal and encumbrance information", "Photographs and other supporting documents"];

export default function ListYourPropertyPage() {
  return <Container className="page-main">
    <PageIntro eyebrow="For owners and authorised agents" title="Submit a property for Renxt review."><p>Put forward a property and the information available about it. Renxt reviews submissions before deciding whether a listing can be published in the public marketplace.</p></PageIntro>
    <section className="page-section page-section--rule"><div className="two-column"><SectionTitle title="Information to prepare"><p>The final required and optional fields depend on the property type and Renxt's approved submission checklist.</p></SectionTitle><ul className="rule-list">{requirements.map((item)=><li key={item}>{item}</li>)}</ul></div></section>
    <section className="page-section page-section--subtle"><SectionTitle eyebrow="What happens next" title="The review process"><p>After submission, Renxt may request more information, approve the listing for publication or decline it.</p></SectionTitle><div className="step-list" style={{marginTop:28}}><div className="step-row"><span className="step-row__number">01</span><div><h3>Submit information</h3><p>Provide property facts and the supporting material requested.</p></div></div><div className="step-row"><span className="step-row__number">02</span><div><h3>Renxt review</h3><p>The team reviews the submission and may request changes or further evidence.</p></div></div><div className="step-row"><span className="step-row__number">03</span><div><h3>Publication decision</h3><p>If approved for publication, the cleared listing information may appear in the public marketplace.</p></div></div></div></section>
    <section className="page-section page-section--tight"><Notice tone="warning" title="Submission service is not connected">The property submission form, document upload, review tracking and owner/agent account are not connected in this public website preview. No submission can be made here.</Notice><p className="small-copy" style={{marginTop:16}}>The final submission checklist, authority evidence, privacy notice and operating contact are awaiting Renxt approval. Submission does not guarantee acceptance, publication, investment or funding.</p><Link className="inline-action" href="/how-it-works">Read the public review process ↗</Link></section>
  </Container>;
}
