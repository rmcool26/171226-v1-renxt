import Link from "next/link";
import { ButtonLink, Container, EmptyState, Notice, PageIntro } from "@/components/ui";

export const metadata = {
  title: "Explore Properties | Renxt",
  description: "Explore property opportunities and review the information available for each Renxt listing.",
};

const propertyTypes = ["Residential", "Hospitality", "Commercial"];

export default async function PropertiesPage({ searchParams }: { searchParams: Promise<{ q?: string; type?: string }> }) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 120) : "";
  const requestedType = typeof params.type === "string" ? params.type : "";
  const selectedType = propertyTypes.find((type) => type.toLowerCase() === requestedType.toLowerCase()) ?? "";

  return (
    <Container className="page-main">
      <PageIntro eyebrow="Property marketplace" title="Explore property opportunities">
        <p>Browse the public marketplace and review the asset information, contractual interest and supporting documents made available for each property.</p>
      </PageIntro>
      <section className="marketplace-toolbar" aria-label="Property search and filters">
        <form action="/properties" method="get" className="marketplace-search-form">
          <label className="field"><span>Search properties</span><input type="search" name="q" defaultValue={query} placeholder="Property name, reference or location" maxLength={120}/></label>
          <label className="field"><span>Property type</span><select name="type" defaultValue={selectedType}><option value="">All property types</option>{propertyTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select></label>
          <button className="button" type="submit">Apply search <span aria-hidden="true">→</span></button>
          {(query || selectedType) ? <Link className="marketplace-clear" href="/properties">Clear filters</Link> : null}
        </form>
        {query || selectedType ? <p className="marketplace-selection">Selected filters: {query ? <strong>“{query}”</strong> : null}{query && selectedType ? " · " : null}{selectedType ? <strong>{selectedType}</strong> : null}</p> : null}
      </section>
      <Notice title="Live property inventory is not connected">This website preview does not contain approved public property records. Search and filters show the intended marketplace controls but cannot return live results yet.</Notice>
      <section className="page-section page-section--tight">
        <EmptyState title="No live property listings are available in this preview" icon="⌂">
          Approved property opportunities will appear here when Renxt connects the public inventory feed. We will not fill the marketplace with sample properties, invented prices or unverified returns.
        </EmptyState>
      </section>
      <section className="page-section page-section--rule">
        <div className="two-column"><div><p className="eyebrow">For property owners and agents</p><h2>Have a property to submit?</h2></div><div><p>Property owners and authorised agents can put forward property information for Renxt review. Submission does not guarantee approval or publication.</p><Link className="inline-action" href="/list-your-property">Read about property submissions ↗</Link></div></div>
      </section>
    </Container>
  );
}
