import Link from "next/link";
import type { Metadata } from "next";
import { AccountPreviewPage } from "@/components/account-preview";
import { Notice } from "@/components/ui";

export const metadata: Metadata = { title: "Verify account", robots: { index: false, follow: false } };

export default function VerifyAccountPage() {
  return (
    <AccountPreviewPage
      title="Verify your account"
      intro="Account verification instructions will appear here when the approved verification service is connected."
      footer={
        <>
          <Notice title="No verification message has been sent">Email and one-time-code delivery are not connected in this preview.</Notice>
          <p className="small-copy" style={{ marginTop: 18 }}><Link className="inline-action" href="/login">Back to log in ↗</Link></p>
        </>
      }
    />
  );
}