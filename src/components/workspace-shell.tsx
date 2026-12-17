import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { workspaceLinks } from "@/lib/site";
import { WorkspaceNavigation } from "@/components/workspace-navigation";

type Workspace = "portfolio" | "owner" | "admin";

const navigation: Record<Workspace, { label: string; href: string }[]> = {
  portfolio: [
    { label: "Overview", href: "/portfolio/overview" },
    { label: "My investments", href: "/portfolio/investments" },
    { label: "Transactions", href: "/portfolio/transactions" },
    { label: "Distributions", href: "/portfolio/distributions" },
    { label: "Documents", href: "/portfolio/documents" },
    { label: "Settings", href: "/portfolio/settings" },
  ],
  owner: [
    { label: "Dashboard", href: "/owner/dashboard" },
    { label: "My properties", href: "/owner/properties" },
    { label: "Add property", href: "/owner/properties/new" },
    { label: "Profile", href: "/owner/profile" },
    { label: "Verification", href: "/owner/verification" },
    { label: "Documents", href: "/owner/documents" },
    { label: "Activity", href: "/owner/activity" },
    { label: "Settings", href: "/owner/settings" },
  ],
  admin: [
    { label: "Dashboard", href: "/admin/dashboard" },
    { label: "Property reviews", href: "/admin/reviews/properties" },
    { label: "SPV reviews", href: "/admin/reviews/spvs" },
    { label: "Investment requests", href: "/admin/reviews/tokens" },
    { label: "Owners", href: "/admin/owners" },
    { label: "SPVs", href: "/admin/spvs" },
    { label: "Properties", href: "/admin/properties" },
    { label: "Users", href: "/admin/users" },
    { label: "Roles", href: "/admin/roles" },
    { label: "Investment records", href: "/admin/tokens" },
    { label: "Distributions", href: "/admin/distributions" },
    { label: "Settings", href: "/admin/settings" },
  ],
};

const workspaceNames: Record<Workspace, string> = {
  portfolio: "Investor workspace",
  owner: "Owner / agent workspace",
  admin: "Renxt admin workspace",
};

export function WorkspaceShell({
  workspace,
  children,
}: {
  workspace: Workspace;
  children: ReactNode;
}) {
  return (
    <>
      <div className="workspace-preview">
        <span className="workspace-preview__dot" />
        <strong>Preview workspace</strong>
        <span>Not connected to accounts, permissions or live records.</span>
      </div>
      <div className="workspace-frame">
        <aside className="workspace-sidebar">
          <Link href="/" className="workspace-sidebar__brand" aria-label="Renxt public website">
            <Image src="/brand/logo-primary.svg" width={128} height={33} alt="Renxt" />
          </Link>
          <div className="workspace-sidebar__label">Workspace</div>
          <div className="workspace-sidebar__name">{workspaceNames[workspace]}</div>
          <WorkspaceNavigation items={navigation[workspace]} />
          <div className="workspace-sidebar__bottom">
            <span className="workspace-sidebar__label">Switch preview</span>
            {workspaceLinks.map((item) => (
              <Link key={item.href} href={item.href}>{item.label} ↗</Link>
            ))}
            <Link className="workspace-back" href="/">← Public website</Link>
          </div>
        </aside>
        <div className="workspace-main">
          <header className="workspace-topbar">
            <span>{workspaceNames[workspace]}</span>
            <Link href="/">View public site ↗</Link>
          </header>
          <main id="main-content" className="workspace-content">{children}</main>
        </div>
      </div>
    </>
  );
}