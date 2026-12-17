import Link from "next/link";
import type { Metadata } from "next";
import { AccountPreviewPage } from "@/components/account-preview";

export const metadata: Metadata = { title: "Reset password", robots: { index: false, follow: false } };

export default function ForgotPasswordPage() {
  return (
    <AccountPreviewPage
      title="Reset your password"
      intro="Enter the email address associated with your account to review the recovery flow."
      mode="reset"
      footer={<p className="small-copy"><Link className="inline-action" href="/login">Back to log in ↗</Link></p>}
    />
  );
}