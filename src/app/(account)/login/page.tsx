import Link from "next/link";
import type { Metadata } from "next";
import { AccountPreviewPage } from "@/components/account-preview";

export const metadata: Metadata = { title: "Log in", robots: { index: false, follow: false } };

export default function LoginPage() {
  return (
    <AccountPreviewPage
      title="Log in"
      intro="Access your investor, owner or agent workspace."
      mode="login"
      footer={<p className="small-copy">New to Renxt? <Link className="inline-action" href="/register">Create an account ↗</Link><br /><Link className="inline-action" href="/forgot-password">Forgot password? ↗</Link></p>}
    />
  );
}