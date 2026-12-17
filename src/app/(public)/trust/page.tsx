import Link from "next/link";
import { ButtonLink, Container, Notice, PageIntro, SectionTitle } from "@/components/ui";

export default function TrustPage() {
  return (
    <Container className="page-main">
      <PageIntro eyebrow="Trust and transparency" title="Know what you can check.">
        <p>Review the information attached to a property listing and check the public status of a transaction using its Transaction ID.</p>
        <div className="button-row page-intro__actions">
          <ButtonLink href="/verify-transaction">Verify a transaction</ButtonLink>
          <ButtonLink href="/properties" variant="secondary">Explore properties</ButtonLink>
        </div>
      </PageIntro>

      <section className="page-section page-section--rule">
        <div className="two-column">
          <SectionTitle title="A listing has a visible review status.">
            <p>Owners and agents submit property information. Renxt reviews each submission before a listing can appear in the public marketplace.</p>
          </SectionTitle>
          <div>
            <Notice title="Approved for publication">
              This status means Renxt has approved the listing for publication. It should not be read as a guarantee of title, valuation, legal compliance, investment performance or suitability.
            </Notice>
          </div>
        </div>
      </section>

      <section className="page-section page-section--subtle">
        <Container>
          <SectionTitle eyebrow="Transaction records" title="A public record has limits.">
            <p>The Transaction ID lookup is designed to show only the information Renxt has approved for public display.</p>
          </SectionTitle>
          <div className="card-grid" style={{ marginTop: 28 }}>
            <article className="content-card"><span className="content-card__number">01 / PUBLIC</span><h3>What may be visible</h3><p>Approved transaction attributes, status, timestamp and related public property reference, where the authoritative record makes them available.</p></article>
            <article className="content-card"><span className="content-card__number">02 / PRIVATE</span><h3>What stays private</h3><p>Investor identity, contact details, KYC documents, bank information, source-of-funds details and private account or wallet data.</p></article>
            <article className="content-card"><span className="content-card__number">03 / LIMITS</span><h3>What it does not prove</h3><p>A Transaction ID does not, by itself, prove identity, legal ownership, title, suitability, payment settlement or future performance.</p></article>
          </div>
        </Container>
      </section>

      <section className="page-section page-section--rule">
        <div className="text-panel">
          <h3>Verification is not connected in this preview</h3>
          <p>No transaction source, ID format, public field whitelist or authoritative status mapping has been supplied. This site cannot verify an actual record yet.</p>
          <Link className="inline-action" href="/verify-transaction">Open Transaction ID lookup ↗</Link>
        </div>
      </section>
    </Container>
  );
}