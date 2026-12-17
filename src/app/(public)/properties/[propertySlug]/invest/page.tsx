import type { Metadata } from "next";
import { Container, Notice, PageIntro, ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Review investment",
  robots: { index: false, follow: false },
};

export default async function InvestmentReviewPage({
  params,
}: {
  params: Promise<{ propertySlug: string }>;
}) {
  const { propertySlug } = await params;

  return (
    <Container className="page-main">
      <PageIntro eyebrow="Investment review · preview" title="Review this investment">
        <p>Check the property, the legal interest, the amount and the terms before you continue.</p>
      </PageIntro>
      <Notice tone="warning" title="Investment journey is not enabled">
        No investment can be placed from this preview. The legal instrument, amount/unit model, fees, taxes, eligibility, offer documents, payment method and transaction status source are not connected or approved.
      </Notice>
      <section className="page-section page-section--tight">
        <div className="form-panel">
          <p className="eyebrow">Property reference</p>
          <h3>{propertySlug}</h3>
          <div className="record-list">
            {["Legal instrument", "Unit / interest price", "Minimum amount", "Available allocation", "Applicable fees", "Holding period", "Distribution terms", "Transfer / exit conditions"].map((label) => (
              <div className="record-list__item" key={label}><strong>{label}</strong><span>[CLIENT INPUT REQUIRED]</span></div>
            ))}
          </div>
          <div style={{ marginTop: 22 }}>
            <button className="button" type="button" disabled>Continue to investment — unavailable in preview</button>
          </div>
          <p className="form-note">No amount has been selected, reserved or submitted.</p>
        </div>
      </section>
      <div className="page-section page-section--rule">
        <ButtonLink href={"/properties/" + encodeURIComponent(propertySlug)} variant="secondary">Back to property details</ButtonLink>
      </div>
    </Container>
  );
}