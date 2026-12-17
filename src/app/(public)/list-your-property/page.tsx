import { ButtonLink, Container, Notice, PageIntro } from "@/components/ui";

export default function ListYourPropertyPage() {
  return (
    <Container className="page-main">
      <PageIntro eyebrow="For property owners and agents" title="Have a property to submit?">
        <p>Owners and agents can submit a property for Renxt review. You can track the submission and respond if more information is requested.</p>
      </PageIntro>
      <section className="page-section page-section--rule">
        <div className="card-grid">
          <article className="content-card">
            <span className="content-card__number">01 / OWNER</span>
            <h3>I own the property</h3>
            <p>Start a property submission with the information and supporting material requested for review.</p>
            <div style={{ marginTop: 22 }}><ButtonLink href="/owner/properties/new" variant="secondary">Preview the listing form</ButtonLink></div>
          </article>
          <article className="content-card">
            <span className="content-card__number">02 / AGENT</span>
            <h3>I represent the owner</h3>
            <p>Submit on behalf of an owner, subject to Renxt&apos;s final authority and association requirements.</p>
            <div style={{ marginTop: 22 }}><ButtonLink href="/owner/properties/new" variant="secondary">Preview the listing form</ButtonLink></div>
          </article>
          <article className="content-card">
            <span className="content-card__number">03 / REVIEW</span>
            <h3>What happens next</h3>
            <p>Renxt reviews the submission. It may be approved for publication, returned for changes or rejected.</p>
            <div style={{ marginTop: 22 }}><ButtonLink href="/how-it-works" variant="text">See how it works ↗</ButtonLink></div>
          </article>
        </div>
      </section>
      <section className="page-section page-section--subtle">
        <Notice tone="warning" title="Submission requirements are still being confirmed">
          The exact owner/agent verification fields, authority evidence, legal documents, upload rules and declarations require Renxt approval. This preview wizard uses provisional field examples and cannot submit a property.
        </Notice>
      </section>
    </Container>
  );
}