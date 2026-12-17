import Link from "next/link";
import type { Metadata } from "next";
import { AccountPreviewPage } from "@/components/account-preview";

export const metadata: Metadata = { title: "Create an account", robots: { index: false, follow: false } };

export default function RegisterPage() {
  return (
    <AccountPreviewPage
      title="Create an account"
      intro="Start with the account type that describes your role in the Renxt marketplace."
      mode="register"
      footer={<p className="small-copy">Already have an account? <Link className="inline-action" href="/login">Log in ↗</Link></p>}
    />
  );
}