import type { Metadata } from "next";
import { Container, Notice, PageIntro } from "@/components/ui";

export const metadata: Metadata = { title: "Terms and Conditions", robots: { index: false, follow: false } };

export default function TermsPage() {
  return (
    <Container className="page-main">
      <PageIntro eyebrow="Legal information" title="Terms and conditions">
        <p>The terms for this website and the actual Renxt service must be reviewed against the final company, product and operating model.</p>
      </PageIntro>
      <section className="page-section page-section--rule">
        <Notice tone="warning" title="Terms not approved">
          Counsel-approved terms, contracting entity, governing law, property jurisdictions and service responsibilities are [CLIENT INPUT REQUIRED]. This page is not a contract.
        </Notice>
      </section>
    </Container>
  );
}