import type { Metadata } from "next";
import { Container, Notice, PageIntro, SectionTitle } from "@/components/ui";
import { TransactionLookupForm } from "@/components/preview-forms";

export const metadata: Metadata = {
  title: "Verify a Transaction",
  description: "Enter a Transaction ID to access the public record lookup preview.",
};

export default function VerifyTransactionPage() {
  return (
    <Container className="page-main">
      <PageIntro eyebrow="Public record lookup" title="Verify a transaction">
        <p>Use the Transaction ID shown on your confirmation to look up the public record and its available status.</p>
      </PageIntro>
      <section className="page-section page-section--rule">
        <div className="two-column">
          <div>
            <SectionTitle title="Enter your Transaction ID">
              <p>The public result should contain only approved transaction attributes. Private investor and account information is not part of the public lookup.</p>
            </SectionTitle>
            <div style={{ marginTop: 20 }}>
              <Notice tone="warning" title="Lookup service not connected">
                This preview cannot find, confirm or verify a transaction. No Transaction ID will be sent to a service.
              </Notice>
            </div>
          </div>
          <TransactionLookupForm />
        </div>
      </section>
    </Container>
  );
}