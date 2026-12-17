import Link from "next/link";
import type { Metadata } from "next";
import { AccountPreviewPage } from "@/components/account-preview";
import { workspaceLinks } from "@/lib/site";

export const metadata: Metadata = { title: "Choose account type", robots: { index: false, follow: false } };

export default function AccountTypePage() {
  return (
    <AccountPreviewPage
      title="Choose your account type"
      intro="The account options below are preview navigation only. Selecting a workspace does not create an account, verify eligibility or grant permissions."
      footer={
        <div className="record-list">
          {workspaceLinks.map((item) => (
            <div className="record-list__item" key={item.href}>
              <strong>{item.label}</strong>
              <Link className="inline-action" href={item.href}>Open preview ↗</Link>
            </div>
          ))}
        </div>
      }
    />
  );
}