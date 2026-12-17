import type { Metadata } from "next";
import { Container, Notice, PageIntro } from "@/components/ui";

export const metadata: Metadata = { title: "Risk Disclosure", robots: { index: false, follow: false } };

export default function RiskDisclosurePage() {
  return (
    <Container className="page-main">
      <PageIntro eyebrow="Legal information" title="Risk disclosure">
        <p>The final risk disclosure must reflect Renxt&apos;s actual product, legal instrument and applicable jurisdictions.</p>
      </PageIntro>
      <section className="page-section page-section--rule">
        <Notice tone="warning" title="Counsel-approved document required">
          No approved risk disclosure has been supplied. This page is intentionally gated and must not be treated as investment advice, a contractual disclosure or a complete statement of risk.
        </Notice>
      </section>
    </Container>
  );
}