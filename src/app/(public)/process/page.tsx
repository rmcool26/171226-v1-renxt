import Link from "next/link";
import { ButtonLink, Container, Notice, PageIntro, SectionTitle } from "@/components/ui";

const steps = [
  ["Property submission", "An owner or an agent submits the property details and supporting information through the listing form."],
  ["Renxt review", "The Renxt team reviews the submission. If more information is needed, the submitter can be asked to make changes."],
  ["Publication", "A listing approved by Renxt can be published in the public marketplace. Drafts and submissions still under review do not appear in public results."],
  ["Property and investment review", "Visitors can review the property information and, where an approved offer is available, examine the investment structure and terms."],
  ["Transaction record", "A transaction record can be checked using its Transaction ID. The public result shows only the attributes approved for public display."],
  ["Ongoing records", "Where the platform provides approved account records, investors can review their own investment, transaction and distribution information after signing in."],
];

export default function ProcessPage() {
  return (
    <Container className="page-main">
      <PageIntro eyebrow="Process" title="See each step before you begin.">
        <p>The Renxt marketplace brings property submission, review, publication and transaction records into one visible journey.</p>
      </PageIntro>
      <section className="page-section page-section--rule">
        <SectionTitle title="A property moves through a review process">
          <p>These are the visible stages in the current product journey. Detailed operational responsibilities and service commitments still require confirmation.</p>
        </SectionTitle>
        <div className="step-list" style={{ marginTop: 35 }}>
          {steps.map(([title, body], index) => (
            <div className="step-row" key={title}>
              <span className="step-row__number">{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{title}</h3><p>{body}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className="page-section page-section--subtle">
        <Notice tone="warning" title="Service details awaiting confirmation">
          This page does not describe title transfer, property management, rent collection, yield or distribution timing. Those activities and their responsible entities must be confirmed before they are published as Renxt services.
        </Notice>
        <div style={{ marginTop: 22 }} className="button-row">
          <ButtonLink href="/properties">Explore properties</ButtonLink>
          <ButtonLink href="/list-your-property" variant="secondary">List your property</ButtonLink>
        </div>
      </section>
    </Container>
  );
}