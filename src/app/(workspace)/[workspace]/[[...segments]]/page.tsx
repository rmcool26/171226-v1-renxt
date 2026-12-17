import { notFound, redirect } from "next/navigation";
import { PropertyWizard } from "@/components/preview-forms";
import {
  ButtonLink,
  Container,
  EmptyState,
  Notice,
  PageIntro,
  SectionTitle,
} from "@/components/ui";

type Workspace = "portfolio" | "owner" | "admin";

const titles: Record<string, { title: string; intro: string; emptyTitle: string; emptyBody: string }> = {
  "portfolio/overview": {
    title: "Portfolio overview",
    intro: "Review your current investment records and the latest information available for your account.",
    emptyTitle: "No investment records connected",
    emptyBody: "When an investment record is linked to your account, it will appear here. This preview does not contain personal portfolio data.",
  },
  "portfolio/investments": {
    title: "My investments",
    intro: "View the property and investment records associated with your account.",
    emptyTitle: "Investment records are not connected",
    emptyBody: "No investor records are available in this preview. Do not treat this empty state as an account balance or investment status.",
  },
  "portfolio/transactions": {
    title: "Transactions",
    intro: "Review the transaction records associated with your account.",
    emptyTitle: "Transaction history is not connected",
    emptyBody: "Private account transaction details will appear only after an authenticated service and approved data source are connected.",
  },
  "portfolio/distributions": {
    title: "Distributions",
    intro: "Review distribution records linked to your investments.",
    emptyTitle: "Distribution records are not connected",
    emptyBody: "No payment dates, amounts, expected yield or payment status are available in this preview.",
  },
  "portfolio/documents": {
    title: "My documents",
    intro: "Access documents made available for your account and investment records.",
    emptyTitle: "Documents are not connected",
    emptyBody: "No private or public documents have been supplied for this preview.",
  },
  "portfolio/settings": {
    title: "Profile and settings",
    intro: "Review the account settings areas that will be available after the account service is connected.",
    emptyTitle: "Account settings are not connected",
    emptyBody: "No personal account information is loaded or stored in this preview.",
  },
  "owner/dashboard": {
    title: "Property dashboard",
    intro: "Track your property submissions and see what needs your attention.",
    emptyTitle: "No property records connected",
    emptyBody: "Your property status and activity will appear here after the owner/agent account and listing services are connected.",
  },
  "owner/properties": {
    title: "My properties",
    intro: "View the properties you have submitted or are authorised to manage.",
    emptyTitle: "No property records connected",
    emptyBody: "No owner or agent submissions are shown in this preview.",
  },
  "owner/profile": {
    title: "Owner / agent profile",
    intro: "Review the profile information associated with the property submitter.",
    emptyTitle: "Profile service not connected",
    emptyBody: "Owner identity, company and contact fields are not collected in this preview.",
  },
  "owner/verification": {
    title: "Identity and business verification",
    intro: "Review the verification steps and records required for an owner or agent account.",
    emptyTitle: "Verification is not connected",
    emptyBody: "No identity documents, business records or verification outcomes are available here.",
  },
  "owner/documents": {
    title: "Documents",
    intro: "Review documents associated with your property submissions.",
    emptyTitle: "Document storage is not connected",
    emptyBody: "No files have been uploaded, stored, scanned or reviewed. File selection in the wizard is local to the current page only.",
  },
  "owner/activity": {
    title: "Activity",
    intro: "Review the latest events associated with your property listings.",
    emptyTitle: "No listing activity connected",
    emptyBody: "Submission events and reviewer decisions will appear here when an authoritative source is available.",
  },
  "owner/settings": {
    title: "Account settings",
    intro: "Review the settings area for the owner/agent workspace.",
    emptyTitle: "Account settings are not connected",
    emptyBody: "No user preferences or personal details are loaded or stored in this preview.",
  },
  "admin/dashboard": {
    title: "Renxt admin",
    intro: "Review the records and requests that need attention across the Renxt marketplace.",
    emptyTitle: "Admin records are not connected",
    emptyBody: "No review counts, owner records, SPVs, properties, users, investment records or distributions are loaded in this preview.",
  },
  "admin/reviews/properties": {
    title: "Property review requests",
    intro: "Review property submissions before deciding whether they can be approved for publication.",
    emptyTitle: "Property review queue is not connected",
    emptyBody: "No submissions, applicant details, evidence or reviewer assignments are available in this preview.",
  },
  "admin/reviews/tokens": {
    title: "Investment structure requests",
    intro: "Review the proposed investment or allocation information associated with a property.",
    emptyTitle: "Investment structure queue is not connected",
    emptyBody: "The final legal instrument and review terminology are not confirmed. No token or investment request records are available.",
  },
  "admin/reviews/spvs": {
    title: "SPV review requests",
    intro: "Review company or SPV information submitted in connection with a property.",
    emptyTitle: "SPV review queue is not connected",
    emptyBody: "No entity records, jurisdiction details or supporting documents have been supplied.",
  },
  "admin/owners": {
    title: "Owner management",
    intro: "View owner and authorised representative records.",
    emptyTitle: "Owner records are not connected",
    emptyBody: "No identity or contact records are included in this preview.",
  },
  "admin/spvs": {
    title: "SPV management",
    intro: "View entity records and their relationship to a property.",
    emptyTitle: "SPV records are not connected",
    emptyBody: "No legal entity names, jurisdictions or registration records are available.",
  },
  "admin/properties": {
    title: "Property management",
    intro: "View property records and their publication status.",
    emptyTitle: "Property records are not connected",
    emptyBody: "Only approved public listings should appear in the marketplace. No property records are available to review here.",
  },
  "admin/users": {
    title: "User management",
    intro: "View portal users and their assigned workspace roles.",
    emptyTitle: "User records are not connected",
    emptyBody: "No user identities, emails, account statuses or role assignments are shown.",
  },
  "admin/roles": {
    title: "Property roles and permissions",
    intro: "Review the role matrix and the distinction between viewing, editing and approving records.",
    emptyTitle: "Permission policy awaiting approval",
    emptyBody: "The final role names, permissions and reviewer authority must be confirmed by Renxt. This preview does not enforce access control.",
  },
  "admin/tokens": {
    title: "Investment records",
    intro: "View investment records and their relationship to properties and transaction references.",
    emptyTitle: "Investment records are not connected",
    emptyBody: "The legal instrument, record fields and final terminology are not confirmed. No investment or token records are shown.",
  },
  "admin/distributions": {
    title: "Distribution records",
    intro: "Review the distribution records available for each approved investment.",
    emptyTitle: "Distribution records are not connected",
    emptyBody: "No payment, amount, period, deduction or settlement records have been supplied.",
  },
  "admin/settings": {
    title: "Admin settings",
    intro: "Review settings for the Renxt operations workspace.",
    emptyTitle: "Admin configuration is not connected",
    emptyBody: "No system settings or role configuration can be changed in this preview.",
  },
};

function dashboardCards(workspace: Workspace) {
  if (workspace === "owner") {
    return ["Drafts", "Submitted", "Under review", "Changes requested", "Approved / published"];
  }
  if (workspace === "portfolio") {
    return ["Investments", "Transactions", "Distributions", "Documents"];
  }
  return ["Property reviews", "Owners", "SPVs", "User access"];
}

export default async function WorkspaceRoute({
  params,
}: {
  params: Promise<{ workspace: string; segments?: string[] }>;
}) {
  const { workspace: rawWorkspace, segments = [] } = await params;
  if (!["portfolio", "owner", "admin"].includes(rawWorkspace)) notFound();
  if (segments.length === 0) {
    if (rawWorkspace === "owner") redirect("/owner/dashboard");
    if (rawWorkspace === "admin") redirect("/admin/dashboard");
    return (
      <Container className="page-main">
        <PageIntro eyebrow="Investor portfolio" title="Your portfolio">
          <p>Sign in to view the investment, transaction, distribution and document records associated with your account.</p>
          <div className="button-row page-intro__actions">
            <ButtonLink href="/login">Log in</ButtonLink>
            <ButtonLink href="/portfolio/overview" variant="secondary">Open workspace preview</ButtonLink>
          </div>
        </PageIntro>
        <Notice tone="warning" title="Account access is not connected">
          This preview cannot authenticate an investor or display private portfolio information. The workspace preview contains no investor records or financial values.
        </Notice>
      </Container>
    );
  }
  const workspace = rawWorkspace as Workspace;
  const path = [workspace, ...segments].join("/");
  const route = titles[path];
  if (!route && !(workspace === "owner" && path === "owner/properties/new") && path !== "owner/properties" && !path.startsWith("owner/properties/") && !path.startsWith("admin/owners/") && !path.startsWith("admin/spvs/") && !path.startsWith("admin/properties/") && !path.startsWith("admin/users/") && !path.startsWith("admin/tokens/") && !path.startsWith("portfolio/investments/")) notFound();

  if (workspace === "owner" && path === "owner/properties/new") {
    return (
      <Container>
        <PageIntro eyebrow="Owner / agent portal" title="Register a property">
          <p>Complete the steps below to submit a property for Renxt review. You can review your answers before submitting.</p>
        </PageIntro>
        <PropertyWizard />
      </Container>
    );
  }

  const detail = route || {
    title: workspace === "admin" ? "Record details" : "Investment details",
    intro: "Review the information and evidence associated with this record.",
    emptyTitle: "Record detail is not connected",
    emptyBody: "No authoritative record is available for this route. The reference in the URL does not confirm that the record exists.",
  };

  const isDashboard = path === "owner/dashboard" || path === "admin/dashboard" || path === "portfolio/overview";
  const isOwnerProperties = path === "owner/properties";
  const isAdminReview = path === "admin/reviews/properties";

  return (
    <Container>
      <PageIntro
        eyebrow={workspace === "admin" ? "Renxt admin" : workspace === "owner" ? "Owner / agent portal" : "Investor portal"}
        title={detail.title}
        actions={
          workspace === "owner" && (isDashboard || isOwnerProperties)
            ? <ButtonLink href="/owner/properties/new">Add property</ButtonLink>
            : undefined
        }
      >
        <p>{detail.intro}</p>
      </PageIntro>

      {isDashboard ? (
        <section className="workspace-summary" aria-label="Summary categories">
          {dashboardCards(workspace).map((label) => (
            <div className="summary-card" key={label}>
              <span>{label}</span>
              <strong>Not connected</strong>
            </div>
          ))}
        </section>
      ) : null}

      {isAdminReview ? (
        <Notice tone="warning" title="Review actions are not enabled">
          Approve for publication, Request Changes and Reject will require a real reviewer permission, the source record, required comments and a confirmed response. No decision can be saved from this preview.
        </Notice>
      ) : null}

      {workspace === "admin" && path === "admin/roles" ? (
        <Notice tone="warning" title="Role policy awaiting client approval">
          The final permissions matrix must define which roles can view, edit, review and approve. Hiding a control in this frontend is not a substitute for server-side access enforcement.
        </Notice>
      ) : null}

      <section className="page-section page-section--tight">
        <EmptyState
          title={detail.emptyTitle}
          icon="—"
          action={
            workspace === "owner"
              ? <ButtonLink href="/owner/properties/new" variant="secondary">Preview property listing</ButtonLink>
              : workspace === "portfolio"
                ? <ButtonLink href="/properties" variant="secondary">Explore properties</ButtonLink>
                : <ButtonLink href="/how-it-works" variant="secondary">View marketplace process</ButtonLink>
          }
        >
          {detail.emptyBody}
        </EmptyState>
      </section>

      {isDashboard && workspace === "admin" ? (
        <section className="page-section page-section--rule">
          <SectionTitle title="Review workflow">
            <p>Open a review area to see its current empty state. No applicant records or reviewer actions are simulated.</p>
          </SectionTitle>
          <div className="button-row" style={{ marginTop: 20 }}>
            <ButtonLink href="/admin/reviews/properties" variant="secondary">Property reviews</ButtonLink>
            <ButtonLink href="/admin/reviews/spvs" variant="secondary">SPV reviews</ButtonLink>
            <ButtonLink href="/admin/reviews/tokens" variant="secondary">Investment requests</ButtonLink>
          </div>
        </section>
      ) : null}

      {isDashboard && workspace === "owner" ? (
        <section className="page-section page-section--rule">
          <SectionTitle title="Your properties">
            <p>Submitted properties and their review status will appear in this area when records are connected.</p>
          </SectionTitle>
          <div style={{ marginTop: 18 }}>
            <ButtonLink href="/owner/properties" variant="secondary">View my properties</ButtonLink>
          </div>
        </section>
      ) : null}
    </Container>
  );
}