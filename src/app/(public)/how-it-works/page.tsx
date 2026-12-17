import Link from "next/link";
import { ButtonLink, Container, Eyebrow, Notice, PageIntro } from "@/components/ui";

const stages = [
  ["01", "Submit the property information", "Start with an owner or agent account, complete the property submission and provide the supporting information requested in the form."],
  ["02", "Renxt reviews the submission", "The Renxt team reviews the information submitted. The listing may be approved, returned for changes or rejected."],
  ["03", "Approved listings appear publicly", "Only listings approved by Renxt are shown publicly. Visitors can open a listing to review its details and the documents made available for it."],
  ["04", "Review the investment information", "For a property with an active investment offer, review the legal interest, price, fees, risks and terms shown for that property before proceeding."],
  ["05", "Check a transaction by its ID", "Use the Transaction ID to look up the public record and see the status and information made available for that transaction."],
];

export const metadata = {
  title: "How Renxt Works",
  description: "See how owners and agents submit properties, how Renxt reviews listings and how visitors can check public transaction records.",
};

export default function HowItWorksPage() {
  return (
    <Container className="page-main">
      <PageIntro eyebrow="The process" title="A clear path from property submission to public listing.">
        <p>Owners and agents submit property information for review. Renxt reviews each submission before an approved listing appears in the marketplace.</p>
        <div className="button-row page-intro__actions">
          <ButtonLink href="/properties">Explore properties</ButtonLink>
          <ButtonLink href="/list-your-property" variant="secondary">List your property</ButtonLink>
        </div>
      </PageIntro>
      <section className="page-section page-section--rule">
        <div className="step-list">
          {stages.map(([number, title, body]) => (
            <div className="step-row" key={number}>
              <span className="step-row__number">{number}</span>
              <div><h3>{title}</h3><p>{body}</p></div>
            </div>
          ))}
        </div>
        <Notice title="What approval means" tone="warning">
          A publication approval is not a substitute for independent legal, valuation or investment advice. The exact investment structure and transaction steps depend on the approved product documents for the property.
        </Notice>
      </section>
      <section className="page-section page-section--subtle">
        <div className="cta-band">
          <div><Eyebrow>Next step</Eyebrow><h2>Review the details before you decide.</h2><p>Browse the current marketplace structure or start a property submission.</p></div>
          <div className="button-row"><ButtonLink href="/properties" variant="secondary">Explore properties</ButtonLink><ButtonLink href="/list-your-property" variant="secondary">List a property</ButtonLink></div>
        </div>
      </section>
    </Container>
  );
}