import type { Metadata } from "next";
import { Container, Notice, PageIntro, SectionTitle, ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Property detail preview",
  robots: { index: false, follow: false },
};

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ propertySlug: string }>;
}) {
  const { propertySlug } = await params;

  return (
    <Container className="page-main">
      <PageIntro eyebrow="Property record · preview" title="Property information">
        <p>This route is ready for a property detail record. The listing reference below is the URL segment only; it does not confirm that a property record exists.</p>
      </PageIntro>
      <Notice tone="warning" title="Property record not connected">
        This page cannot retrieve or verify a live listing. Property facts, legal interest, title holder, valuation, documents, price, fees and availability require approved client records.
      </Notice>
      <section className="page-section page-section--tight">
        <div className="record-list">
          <div className="record-list__item"><strong>Route reference</strong><span>{propertySlug}</span></div>
          <div className="record-list__item"><strong>Publication status</strong><span>Not available</span></div>
          <div className="record-list__item"><strong>Property details</strong><span>[CLIENT INPUT REQUIRED]</span></div>
          <div className="record-list__item"><strong>Legal and investment information</strong><span>[CLIENT INPUT REQUIRED]</span></div>
        </div>
      </section>
      <section className="page-section page-section--rule">
        <SectionTitle title="Before an investment can be reviewed">
          <p>The legal interest, registered title holder, offer terms, eligibility, fees, risks and exit conditions must be confirmed and presented with the approved property documents.</p>
        </SectionTitle>
        <div className="button-row" style={{ marginTop: 24 }}>
          <ButtonLink href={"/properties/" + encodeURIComponent(propertySlug) + "/invest"}>Preview investment review</ButtonLink>
          <ButtonLink href="/properties" variant="secondary">Back to properties</ButtonLink>
        </div>
      </section>
    </Container>
  );
}