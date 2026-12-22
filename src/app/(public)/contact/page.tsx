import { Container, Notice, PageIntro } from "@/components/ui";

export const metadata = { title: "Contact Renxt", description: "Contact information for questions about Renxt property opportunities and submissions." };

export default function ContactPage() {
  return <Container className="page-main">
    <PageIntro eyebrow="Contact Renxt" title="Speak with the Renxt team."><p>For questions about property opportunities, published information or putting forward a property, use Renxt's verified public contact channel once it is published here.</p></PageIntro>
    <section className="page-section page-section--rule"><Notice tone="warning" title="Public contact details are awaiting confirmation">A monitored support email, telephone number, office address, operating hours and named response owner have not yet been approved for publication. We have therefore not added a non-working contact form or invented contact details.</Notice></section>
  </Container>;
}
