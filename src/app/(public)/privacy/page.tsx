import type { Metadata } from "next";
import { Container, Notice, PageIntro } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy Notice", robots: { index: false, follow: false } };

export default function PrivacyPage() {
  return (
    <Container className="page-main">
      <PageIntro eyebrow="Legal information" title="Privacy notice">
        <p>The privacy notice must describe the actual personal information collected, purposes, retention, sharing, rights and contact route.</p>
      </PageIntro>
      <section className="page-section page-section--rule">
        <Notice tone="warning" title="Privacy notice awaiting client and legal review">
          The data controller, processing locations, service providers, retention schedule, legal basis, user rights and verified contact channels are [CLIENT INPUT REQUIRED]. This preview does not connect to an account service or store submitted form data.
        </Notice>
      </section>
    </Container>
  );
}