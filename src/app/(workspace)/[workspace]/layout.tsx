import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkspaceShell } from "@/components/workspace-shell";

export const metadata: Metadata = { robots: { index: false, follow: false } };

const allowedWorkspaces = ["portfolio", "owner", "admin"] as const;
type Workspace = (typeof allowedWorkspaces)[number];

export default async function WorkspaceLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ workspace: string }>;
}) {
  const { workspace } = await params;
  if (!allowedWorkspaces.includes(workspace as Workspace)) notFound();

  return (
    <WorkspaceShell workspace={workspace as Workspace}>
      {children}
    </WorkspaceShell>
  );
}