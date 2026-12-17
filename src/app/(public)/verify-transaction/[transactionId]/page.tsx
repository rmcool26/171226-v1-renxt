import type { Metadata } from "next";
import { Container, Notice, PageIntro, ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Transaction record preview",
  robots: { index: false, follow: false },
};

export default async function TransactionResultPage({
  params,
}: {
  params: Promise<{ transactionId: string }>;
}) {
  const { transactionId } = await params;

  return (
    <Container className="page-main">
      <PageIntro eyebrow="Transaction record · preview" title="Transaction status unavailable">
        <p>Reference supplied in the URL: <strong>{transactionId}</strong></p>
      </PageIntro>
      <Notice tone="warning" title="No transaction lookup was performed">
        The transaction source and approved public field list are not connected. This page does not confirm that the ID exists, that a payment settled or that a transaction was completed.
      </Notice>
      <section className="page-section page-section--tight">
        <div className="form-panel">
          <p className="eyebrow">Public record attributes</p>
          <div className="record-list">
            <div className="record-list__item"><strong>Transaction ID</strong><span>{transactionId}</span></div>
            <div className="record-list__item"><strong>Public status</strong><span>Not available</span></div>
            <div className="record-list__item"><strong>Transaction date</strong><span>Not available</span></div>
            <div className="record-list__item"><strong>Related property</strong><span>Not available</span></div>
          </div>
          <p className="form-note">No investor identity, contact, KYC, bank or private account data is displayed.</p>
        </div>
      </section>
      <ButtonLink href="/verify-transaction" variant="secondary">Try another Transaction ID</ButtonLink>
    </Container>
  );
}