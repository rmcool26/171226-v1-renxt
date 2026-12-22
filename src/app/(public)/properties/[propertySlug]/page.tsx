import type { Metadata } from "next";
import Link from "next/link";
import { Container, Notice, PageIntro, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Property details | Renxt",
  description: "Review property information, offering terms, evidence and risks.",
  robots: { index: false, follow: false },
};

const sections = [
  ["Property overview", "Approved property facts, location, asset category, current use and licensed imagery."],
  ["The investment interest", "The contractual instrument, issuer or obligor, title holder, parties, investor rights and limitations."],
  ["Financial terms", "Unit definition and price, offering size, minimum, fees, costs and any approved income or performance measures."],
  ["Documents and evidence", "Available property reports, valuation evidence, legal documents and their source, date and version."],
  ["Risks and exit conditions", "Material risks, holding conditions, transfer restrictions and exit arrangements for this specific offer."],
] as const;

export default async function PropertyDetailPage({ params }: { params: Promise<{ propertySlug: string }> }) {
  const { propertySlug } = await params;
  return (
    <Container className="page-main">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/properties">Properties</Link><span aria-hidden="true">/</span><span>Property details</span></nav>
      <PageIntro eyebrow="Property record" title="Review the property and its offering">
        <p>This page is the public property decision view. It will show approved asset facts, the specific investment interest, financial terms, documents and risks when an authorised property record is connected.</p>
      </PageIntro>
      <Notice tone="warning" title="Property record not connected">The reference “{propertySlug}” is a URL segment only. It does not confirm that a property exists or that an offer is available. No property facts, prices, yields or availability are being inferred.</Notice>
      <section className="page-section page-section--tight">
        <div className="property-detail-preview">
          <div className="property-detail-preview__visual" aria-hidden="true"><span>RENXT / PROPERTY RECORD</span><strong>Property information<br/>awaiting connection</strong></div>
          <div className="property-detail-preview__summary"><span className="status-label">Preview only</span><h2>Property details</h2><div className="record-list"><div className="record-list__item"><strong>Public reference</strong><span>{propertySlug}</span></div><div className="record-list__item"><strong>Publication status</strong><span>Not available</span></div><div className="record-list__item"><strong>Offer status</strong><span>Not available</span></div><div className="record-list__item"><strong>Last updated</strong><span>Not available</span></div></div></div>
        </div>
      </section>
      <section className="page-section page-section--rule">
        <SectionTitle eyebrow="Investor review" title="Information this page will contain"><p>Each section will be populated only from approved property and offering records. Missing or unapproved terms will not be replaced with estimates.</p></SectionTitle>
        <div className="property-detail-sections">{sections.map(([title, copy], index) => <article key={title}><span>{String(index + 1).padStart(2,"0")}</span><div><h3>{title}</h3><p>{copy}</p></div><span className="property-detail-sections__state">Awaiting approved data</span></article>)}</div>
      </section>
      <section className="page-section page-section--subtle"><div className="cta-band"><div><h2>Start with the marketplace.</h2><p>Browse public property opportunities when approved listings become available.</p></div><Link className="button button--secondary" href="/properties">Back to properties <span aria-hidden="true">↗</span></Link></div></section>
    </Container>
  );
}
