import { redirect } from "next/navigation";

export default async function WorkspaceRoot({
  params,
}: {
  params: Promise<{ workspace: string }>;
}) {
  const { workspace } = await params;
  if (workspace === "owner") redirect("/owner/dashboard");
  if (workspace === "admin") redirect("/admin/dashboard");
  if (workspace === "portfolio") redirect("/portfolio/overview");
  redirect("/");
}