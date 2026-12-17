import { Container, Notice, PageIntro } from "@/components/ui";

export default function AboutPage() {
  return (
    <Container className="page-main">
      <PageIntro eyebrow="About Renxt" title="A clearer view of each property.">
        <p>This page will explain the legal entity, team and responsibilities behind Renxt once the company information is confirmed.</p>
      </PageIntro>
      <section className="page-section page-section--rule">
        <Notice tone="warning" title="Company information awaiting client approval">
          <p>Official legal entity name, incorporation jurisdiction, registered address, team details, responsible parties and substantiated service descriptions are [CLIENT INPUT REQUIRED].</p>
          <p>No company history, regulatory status, operating metrics, customer numbers or testimonials are being invented for this preview.</p>
        </Notice>
      </section>
    </Container>
  );
}