import { Container, Notice, PageIntro } from "@/components/ui";

export default function ContactPage() {
  return (
    <Container className="page-main">
      <PageIntro eyebrow="Contact" title="How can we help?">
        <p>Verified Renxt contact channels will be listed here once supplied and approved.</p>
      </PageIntro>
      <section className="page-section page-section--rule">
        <Notice title="Contact details not supplied">
          Public email address, telephone number, business address, support hours and complaints/grievance channel are [CLIENT INPUT REQUIRED]. No placeholder contact details have been published.
        </Notice>
      </section>
    </Container>
  );
}