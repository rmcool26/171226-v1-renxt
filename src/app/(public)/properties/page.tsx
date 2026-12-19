import Link from "next/link";
import { ButtonLink, Container, EmptyState, Notice, PageIntro } from "@/components/ui";

export const metadata = {
  title: "Explore Properties",
  description: "Browse property listings approved for publication by Renxt.",
};

const propertyTypes = ["Residential", "Hospitality", "Commercial"];

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string }>;
}) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 120) : "";
  const requestedType = typeof params.type === "string" ? params.type : "";
  const selectedType = propertyTypes.find((type) => type.toLowerCase() === requestedType.toLowerCase()) ?? "";

  return (
    <Container className="page-main">
      <PageIntro eyebrow="Marketplace" title="Explore properties">
        <p>Browse property listings approved for publication by Renxt. Open a listing to review its location, details, supporting information and current status.</p>
      </PageIntro>

      {query || selectedType ? (
        <Notice title="Your marketplace selection">
          {query ? <span>You searched for “{query}”. </span> : null}
          {selectedType ? <span>Property type selected: <strong>{selectedType}</strong>. </span> : null}
          Live property inventory and search are not connected in this preview, so matching results cannot be displayed yet.
        </Notice>
      ) : null}

      <Notice title="Live property inventory is not connected">
        This preview does not contain approved property records. No example properties, locations, prices or investment figures are being shown as Renxt inventory.
      </Notice>

      <section className="page-section page-section--tight">
        <EmptyState title="Property listings will appear here when connected" icon="⌂" action={<ButtonLink href="/list-your-property" variant="secondary">List your property</ButtonLink>}>
          Approved and published listings will be available here once Renxt supplies the property records and publication feed. Drafts and submissions still under review do not appear in public results.
        </EmptyState>
      </section>

      <section className="page-section page-section--rule">
        <div className="two-column">
          <div>
            <p className="eyebrow">Looking to submit?</p>
            <h2>Own or represent a property?</h2>
          </div>
          <div>
            <p>Owners and agents can start a submission for Renxt review. The listing becomes public only after it is approved for publication.</p>
            <Link className="inline-action" href="/list-your-property">See how to list a property ↗</Link>
          </div>
        </div>
      </section>
    </Container>
  );
}
