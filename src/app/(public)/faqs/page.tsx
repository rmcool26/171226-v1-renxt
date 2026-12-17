import { Container, PageIntro } from "@/components/ui";

const questions = [
  ["How does a property appear in the marketplace?", "An owner or agent submits the property information. Renxt reviews the submission, and only listings approved for publication by Renxt appear in the public marketplace."],
  ["Can an agent submit a property?", "Yes. An agent may submit on behalf of an owner, subject to Renxt's permission and authority requirements. The exact evidence and verification checklist still need confirmation."],
  ["Does approval for publication mean the property title is verified?", "No. Publication approval is not, by itself, a guarantee of title, valuation, legal compliance, investment performance or suitability. Review the approved property documents and independent advice where appropriate."],
  ["Can anyone check a Transaction ID?", "The intended experience allows a visitor to enter a Transaction ID and inspect the public record attributes made available for that transaction. The lookup service and public field list are not connected in this preview."],
  ["What information is public in a transaction lookup?", "Only attributes approved for public display should appear. Investor identity, contact details, KYC documents, bank information and private account data must remain private."],
  ["Can I complete an investment from this preview?", "No. The legal instrument, product terms, eligibility, calculations, payment method and transaction source have not been connected. This preview cannot place an investment."],
  ["Are live property records available here?", "No. No approved property inventory has been connected to this preview, so it does not show example listings or invented property data."],
];

export const metadata = {
  title: "FAQs",
  description: "Answers about Renxt property submissions, publication review and public transaction records.",
};

export default function FAQsPage() {
  return (
    <Container className="page-main">
      <PageIntro eyebrow="Help and information" title="Frequently asked questions">
        <p>Answers about property submission, marketplace publication and public transaction records.</p>
      </PageIntro>
      <section className="page-section page-section--rule">
        <div className="faq-list">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <div>{answer}</div>
            </details>
          ))}
        </div>
      </section>
    </Container>
  );
}